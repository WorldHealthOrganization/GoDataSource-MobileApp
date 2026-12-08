/**
 * Cascade-deletion logic for Cases, Events, Contacts and Contacts of contacts, mirroring the web app's behaviour:
 * - Deleting any person soft-deletes all of its own relationships (web CascadeDelete mixin on case/event/contact/contact-of-contact).
 * - Deleting a Case/Contact/Contact of contact also soft-deletes its own Follow-ups and Lab results (Events have none).
 * - Deleting a Case/Event cascades to a Contact only if that Contact has no other Case/Event relationship.
 * - Deleting a Contact cascades to a Contact of contact only if it has no other Contact relationship.
 * - Deletion never cascades upward (Contact -> Case/Event, Contact of contact -> Contact).
 *
 * Mirrors api/server/mixins/cascadeDelete.js and Case/Event/Contact.getIsolatedContacts on the web app.
 * Like the web, every cascaded record is tagged with `deletedByParent` = id of the record whose deletion caused it.
 */
import get from 'lodash/get';
import {updateRequiredFields} from '../utils/functions';
import {store} from '../App';
import {executeQuery, insertOrUpdate} from '../queries/sqlTools/helperMethods';
import translations from '../utils/translations';
import {getRelationshipsForPerson, getContactById, updateContact} from './contacts';
import {updateContactOfContact} from './contactsOfContacts';
import {updateFollowUpAndContact} from './followUps';
import {updateLabResultAndContact} from './labResults';

// Sets deleted/deletedAt/deletedBy and bumps updatedAt/updatedBy, so the record is picked up by the next sync
function markDeleted(record, deletedByParent) {
    let userId = get(store.getState(), 'user._id', null);
    let updated = updateRequiredFields(get(record, 'outbreakId', null), userId, Object.assign({}, record), 'delete');
    if (deletedByParent) {
        updated.deletedByParent = deletedByParent;
    }
    return updated;
}

// Runs the jobs one after another, so each isolation check sees the deletions made by the previous ones
function runSequentially(items, job) {
    return items.reduce((promise, item) => promise.then(() => job(item)), Promise.resolve());
}

// The other participant of a relationship, as {id, type}
function getOtherParticipant(relationship, personId) {
    let other = (get(relationship, 'persons', []) || []).find((person) => person && person.id !== personId);
    if (other) {
        return {id: other.id, type: other.type};
    }
    return get(relationship, 'sourceId', null) === personId ?
        {id: get(relationship, 'targetId', null), type: get(relationship, 'targetType', null)} :
        {id: get(relationship, 'sourceId', null), type: get(relationship, 'sourceType', null)};
}

function getRecordsForPersonId(tableName, personId, outbreakId) {
    let query = {
        type: 'select',
        table: tableName,
        fields: [
            {
                table: tableName,
                name: 'json',
                alias: 'recordData'
            }
        ],
        condition: {
            'personId': personId,
            'outbreakId': outbreakId,
            'deleted': 0
        }
    };

    return executeQuery(query)
        .then((rows) => Promise.resolve(rows.map((e) => e.recordData)));
}

// Web CascadeDelete mixin: soft-delete the person's own relationships (and optionally follow-ups / lab results)
function deleteOwnedRecordsForPerson(personId, outbreakId, includeFollowUpsAndLabResults) {
    return getRelationshipsForPerson(outbreakId, personId)
        .then((relationships) => Promise.all(relationships.map((relationship) =>
            insertOrUpdate('common', 'relationship', [markDeleted(relationship, personId)], false))))
        .then(() => {
            if (!includeFollowUpsAndLabResults) {
                return Promise.resolve();
            }
            return Promise.all([
                getRecordsForPersonId('followUp', personId, outbreakId),
                getRecordsForPersonId('labResult', personId, outbreakId)
            ])
                .then(([followUps, labResults]) => Promise.all([
                    ...followUps.map((followUp) => updateFollowUpAndContact(markDeleted(followUp, personId))),
                    ...labResults.map((labResult) => updateLabResultAndContact(markDeleted(labResult, personId)))
                ]));
        });
}

/**
 * Returns the ids of the persons of `dependentType` linked to `personId` that have no other active relationship
 * with a person of one of `exposureTypes`, ignoring `personId` itself.
 * Mirrors Case/Event.getIsolatedContacts (Contact dependents) and Contact.getIsolatedContacts (Contact of contact dependents).
 */
function getIsolatedDependentIds(personId, outbreakId, dependentType, exposureTypes) {
    return getRelationshipsForPerson(outbreakId, personId)
        .then((relationships) => {
            let dependentIds = [...new Set(relationships
                .map((relationship) => getOtherParticipant(relationship, personId))
                .filter((other) => other.id && other.type === dependentType)
                .map((other) => other.id))];

            return Promise.all(dependentIds.map((dependentId) =>
                getRelationshipsForPerson(outbreakId, dependentId)
                    .then((dependentRelationships) => {
                        let otherExposures = dependentRelationships
                            .map((relationship) => getOtherParticipant(relationship, dependentId))
                            .filter((other) => other.id !== personId && exposureTypes.includes(other.type));
                        return otherExposures.length === 0 ? dependentId : null;
                    })));
        })
        .then((ids) => Promise.resolve(ids.filter((id) => id)));
}

function getIsolatedContactIds(parentId, outbreakId) {
    return getIsolatedDependentIds(parentId, outbreakId, translations.personTypes.contacts,
        [translations.personTypes.cases, translations.personTypes.events]);
}

function getIsolatedContactOfContactIds(contactId, outbreakId) {
    return getIsolatedDependentIds(contactId, outbreakId, translations.personTypes.contactsOfContacts,
        [translations.personTypes.contacts]);
}

/**
 * Removes everything a Contact of contact owns. Call alongside the soft delete of the Contact of contact itself.
 */
export function deleteDependentsForContactOfContact(contactOfContactId, outbreakId) {
    return deleteOwnedRecordsForPerson(contactOfContactId, outbreakId, true);
}

/**
 * Removes everything a Contact owns: isolated Contacts of contacts (with their own records), then the Contact's
 * relationships, Follow-ups and Lab results. Call alongside the soft delete of the Contact itself.
 * Never touches the Contact's parent Case/Event records.
 */
export function deleteDependentsForContact(contactId, outbreakId) {
    return getIsolatedContactOfContactIds(contactId, outbreakId)
        .then((contactOfContactIds) => runSequentially(contactOfContactIds, (contactOfContactId) =>
            getContactById(outbreakId, contactOfContactId)
                .then((contactOfContact) => contactOfContact ?
                    updateContactOfContact(markDeleted(contactOfContact, contactId)) :
                    Promise.resolve())
                .then(() => deleteDependentsForContactOfContact(contactOfContactId, outbreakId))))
        .then(() => deleteOwnedRecordsForPerson(contactId, outbreakId, true));
}

/**
 * Dry-run: which of a Case/Event's related Contacts would be cascade-deleted (isolated).
 * Used both to populate the confirmation-dialog count and, on confirm, to drive the actual deletion.
 */
export function getCascadeDeletePreviewForParent(parentId, outbreakId, parentType) {
    return getIsolatedContactIds(parentId, outbreakId)
        .then((contactIds) => Promise.all(contactIds.map((contactId) => getContactById(outbreakId, contactId))))
        .then((contacts) => Promise.resolve({
            parentType,
            isolatedContacts: contacts.filter((contact) => contact)
        }));
}

/**
 * Executes the cascade delete for a Case/Event, given the preview computed by getCascadeDeletePreviewForParent.
 * Call alongside the soft delete of the Case/Event itself.
 */
export function executeCascadeDeleteForParent(parentId, outbreakId, preview) {
    let {isolatedContacts, parentType} = preview;

    return runSequentially(isolatedContacts, (contact) =>
        updateContact(markDeleted(contact, parentId))
            .then(() => deleteDependentsForContact(get(contact, '_id', null), outbreakId)))
        .then(() => deleteOwnedRecordsForPerson(parentId, outbreakId, parentType !== translations.personTypes.events));
}
