// Team-based data visibility for the list screens (the outbreak's Geographic Restrictions).
//
// When the outbreak applies geographic restrictions and the user isn't exempt, the record's team decides first and its
// area only when it has no team:
//
//   Area (residence location)        | Record's team (followUpTeamId) | Shown
//   in my teams' locations           | one of my teams                | yes
//   in my teams' locations           | another team                   | no
//   in my teams' locations           | no team                        | yes
//   not in my teams' locations       | one of my teams                | yes
//   not in my teams' locations       | another team / no team         | no
//   no area (no address / location) | one of my teams                | yes
//   no area (no address / location) | another team / no team         | no
//
// "My teams' locations" are the locations of the user's teams and every location below them.
// This applies to cases, contacts and contacts of contacts; the lab results and follow-ups of the cases / contacts the
// user can see are shown with them. Events have no team: they are shown when they occurred in the user's teams'
// locations, or when they are linked to a case / contact the user can see.
// The hub already scopes the downloaded data the same way. This also keeps out of the lists the records that are on the
// device only as context (e.g. the source case of a visible contact) or that were created on the device.
import get from 'lodash/get';
import {getDescendantLocationIds} from './functions';
import translations from './translations';

// Returns null when the user's data is not restricted, otherwise {locationIds, teamIds}:
// - locationIds: the user's teams' locations and all their sub-locations (empty when the teams have no locations)
// - teamIds: the user's teams
// `teams` are the logged in user's teams (redux `teams`), `locationsList` the flat list of all locations.
export function getDataVisibilityScope({outbreak, user, teams, locationsList}) {
    if (!get(outbreak, 'applyGeographicRestrictions', false) || get(user, 'disregardGeographicRestrictions', false)) {
        return null;
    }

    const userTeams = Array.isArray(teams) ? teams.filter((team) => team && team.deleted !== true) : [];
    const teamIds = [...new Set(userTeams.map((team) => team.teamId).filter(Boolean))];
    // A user without teams has nothing to be restricted by: not restricted, as on the web (the hub doesn't create sync
    // packages for users without teams anyway)
    if (teamIds.length === 0) {
        return null;
    }

    // Teams without locations still restrict the data, to the records assigned to them
    const teamLocationIds = [...new Set(userTeams.reduce((acc, team) => acc.concat(get(team, 'locationIds', null) || []), []))];
    return {
        locationIds: teamLocationIds.length > 0 ? getDescendantLocationIds(locationsList, teamLocationIds) : [],
        teamIds
    };
}

// json-sql condition "<field> in (<values>)" with the values written into the SQL instead of bound as parameters: a
// team's sub-locations can be thousands of ids, more than the number of parameters SQLite accepts in one statement.
// Quotes are escaped, and braces are written with char() so json-sql doesn't read them as expression placeholders.
export function sqlInCondition(field, values) {
    const literals = (Array.isArray(values) ? values : [])
        .filter((value) => value !== null && value !== undefined)
        .map((value) => `'${String(value).replace(/'/g, "''")}'`
            .replace(/\{/g, "' || char(123) || '")
            .replace(/\}/g, "' || char(125) || '"));
    return {$expression: `${field} in (${literals.join(', ')})`};
}

// json-sql condition that never matches (an "in" list with nothing to match)
const NOTHING = {$expression: '0'};

// Rows whose location (usual place of residence for cases / contacts, address for events) is in the scope
function locationCondition(alias, scope) {
    return scope.locationIds.length > 0 ? sqlInCondition(`${alias}.locationId`, scope.locationIds) : NOTHING;
}

// json-sql condition matching the cases / contacts / contacts of contacts (person table rows aliased `alias`) visible
// in `scope`; null when nothing has to be filtered:
// - assigned to one of the user's teams, wherever they reside or if they have no address;
// - not assigned to any team, and residing in the user's teams' locations.
export function getPersonVisibilityCondition(alias, scope) {
    if (!scope) {
        return null;
    }

    const teamField = `json_extract(${alias}.json, '$.followUpTeamId')`;
    return {
        '$or': [
            scope.teamIds.length > 0 ? sqlInCondition(teamField, scope.teamIds) : NOTHING,
            {
                '$and': [
                    {$expression: `coalesce(${teamField}, '') = ''`},
                    locationCondition(alias, scope)
                ]
            }
        ]
    };
}

// json-sql condition matching the events (person table rows aliased `alias`) visible in `scope`; null when nothing has to
// be filtered. Events have no team: events that occurred in the scope's locations, plus events linked by a relationship to
// a visible case / contact (wherever they occurred, or with no location).
export function getEventVisibilityCondition(alias, scope) {
    if (!scope) {
        return null;
    }

    const linkedEventIds = (eventIdField, personIdField) => ({
        type: 'select',
        table: 'relationship',
        alias: 'VisibilityRelation',
        fields: [{table: 'VisibilityRelation', name: eventIdField}],
        join: [
            {
                type: 'inner',
                table: 'person',
                alias: 'VisibilityPerson',
                on: {[`VisibilityRelation.${personIdField}`]: 'VisibilityPerson._id'}
            }
        ],
        condition: {
            '$and': [
                {'VisibilityRelation.deleted': 0},
                {'VisibilityPerson.deleted': 0},
                {'VisibilityPerson.type': {'$in': [translations.personTypes.cases, translations.personTypes.contacts]}},
                getPersonVisibilityCondition('VisibilityPerson', scope)
            ]
        }
    });

    return {
        '$or': [
            locationCondition(alias, scope),
            {[`${alias}._id`]: {'$in': linkedEventIds('sourceId', 'targetId')}},
            {[`${alias}._id`]: {'$in': linkedEventIds('targetId', 'sourceId')}}
        ]
    };
}
