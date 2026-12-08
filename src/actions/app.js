/**
 * Created by florinpopa on 14/06/2018.
 */
import {
    ACTION_TYPE_ADD_FILTER_FOR_SCREEN,
    ACTION_TYPE_REMOVE_FILTER_FOR_SCREEN,
    ACTION_TYPE_ROOT_CHANGE,
    ACTION_TYPE_SAVE_ACTIVE_DATABASE,
    ACTION_TYPE_SAVE_AVAILABLE_LANGUAGES,
    ACTION_TYPE_SAVE_HUB_CONFIGURATION,
    ACTION_TYPE_SAVE_SCREEN_SIZE,
    ACTION_TYPE_CHANGES_EXIST,
    ACTION_TYPE_SAVE_SELECTED_SCREEN,
    ACTION_TYPE_SAVE_TRANSLATION,
    ACTION_TYPE_SET_LOADER_STATE,
    ACTION_TYPE_SET_LOGIN_STATE,
    ACTION_TYPE_SET_SYNC_STATE, ACTION_TYPE_SET_TIMEZONE
} from '../utils/enums';
import config from '../utils/config';
import {Dimensions, Platform} from 'react-native';
import {getAvailableLanguagesRequest, getTranslationRequest} from '../queries/translation';
import {getDatabaseSnapshotRequestNew, postDatabaseSnapshotRequest} from '../requests/sync';
import {getInternetCredentials, resetInternetCredentials, setInternetCredentials} from 'react-native-keychain';
import {
    createDate,
    createZipFileAtPath,
    deleteFile,
    generateId,
    getDataFromDatabaseFromFile,
    getDataFromDatabaseFromFileSql,
    processFilePouch,
    processFilesSql,
    readDir,
    setNumberOfFilesProcessed,
    unzipFile
} from '../utils/functions';
import RNFetchBlobFS from 'react-native-blob-util/fs';

import {createDatabase, DATABASE_VERSION, destroyHubDatabase, getDatabase} from '../queries/database';
import AsyncStorage from '@react-native-async-storage/async-storage';
import {getUserById} from './user';
import {getUserByIdRequest} from '../queries/user';
import get from 'lodash/get';
import lodashIntersection from 'lodash/intersection';
import {getSyncEncryptPassword} from '../utils/encryption';
import errorTypes from "../utils/errorTypes";
import constants from '../utils/constants';
import {checkArrayAndLength} from "../utils/typeCheckingFunctions";
import sqlConstants from '../queries/sqlTools/constants';
import {initTables} from '../queries/sqlTools/helperMethods';
import {initIndexes} from "../queries/sqlTools/helperMethods";
import DeviceInfo from "react-native-device-info";

// Add here only the actions, not also the requests that are executed. For that purpose is the requests directory
export function changeAppRoot(root) {
    return {
        type: ACTION_TYPE_ROOT_CHANGE,
        root: root
    };
}

export function saveScreenSize(screenSize) {
    return {
        type: ACTION_TYPE_SAVE_SCREEN_SIZE,
        screenSize: screenSize
    };
}

export function saveChangesExist(changesExist) {
    return {
        type: ACTION_TYPE_CHANGES_EXIST,
        changesExist: changesExist
    }
}

export function saveSelectedScreen(selectedScreen) {
    return {
        type: ACTION_TYPE_SAVE_SELECTED_SCREEN,
        selectedScreen: selectedScreen
    };
}

export function saveTranslation(translation) {
    return {
        type: ACTION_TYPE_SAVE_TRANSLATION,
        translation: translation
    }
}

export function saveActiveDatabase(activeDatabase) {
    return {
        type: ACTION_TYPE_SAVE_ACTIVE_DATABASE,
        activeDatabase: activeDatabase
    }
}

export function saveAvailableLanguages(availableLanguages) {
    return {
        type: ACTION_TYPE_SAVE_AVAILABLE_LANGUAGES,
        availableLanguages: availableLanguages
    }
}

export function saveHubConfiguration(hubConfig) {
    return {
        type: ACTION_TYPE_SAVE_HUB_CONFIGURATION,
        hubConfiguration: hubConfig
    }
}

export function setSyncState(syncState) {
    return {
        type: ACTION_TYPE_SET_SYNC_STATE,
        syncState: syncState
    }
}

export function setTimezone(timezoneState) {
    return {
        type: ACTION_TYPE_SET_TIMEZONE,
        // timezoneState: 'Europe/Bucharest'
        timezoneState: timezoneState
    }
}

export function setLoginState(loginState) {
    return {
        type: ACTION_TYPE_SET_LOGIN_STATE,
        loginState: loginState
    }
}

export function setLoaderState(loaderState) {
    return {
        type: ACTION_TYPE_SET_LOADER_STATE,
        loaderState: loaderState
    }
}

export function addFilterForScreen(screenName, filter) {
    return {
        type: ACTION_TYPE_ADD_FILTER_FOR_SCREEN,
        payload: {screenName: screenName, filters: filter}
    }
}

export function removeFilterForScreen(screenName) {
    return {
        type: ACTION_TYPE_REMOVE_FILTER_FOR_SCREEN,
        payload: {screenName: screenName}
    }
}

export function getTranslations(language, outbreakId) {
    return new Promise((resolve, reject) => {
        getTranslationRequest(language, outbreakId, (error, response) => {
            if (error) {
                console.log("*** getTranslations error: ", error);
                reject(errorTypes.ERROR_OUTBREAK);
            }
            if (response) {
                console.log("### here should have the translations: ");
                resolve({translations: response});
            }
        })
    })
}

export function getTranslationsAsync(language, outbreakId) {
    return async function (dispatch) {
    // return new Promise((resolve, reject) => {
        getTranslationRequest(language, outbreakId, (error, response) => {
            if (error) {
                console.log("*** getTranslations error: ", error);
            }
            if (response) {
                console.log("### here should have the translations: ");
                dispatch(saveTranslation(response));
            }
        })
    // })
    }
};

export function getAvailableLanguages(dispatch) {
    // return async function (dispatch) {
    return new Promise((resolve, reject) => {
        getAvailableLanguagesRequest((error, response) => {
            if (error) {
                console.log("*** getAvailableLanguages error: ", error);
                reject(errorTypes.ERROR_OUTBREAK);
            }
            if (response) {
                // console.log("### here should have available languages: ", response.map((e) => {return {id: extractIdFromPouchId(e._id, 'language'), name: e.name}}));
                // dispatch(saveAvailableLanguages(response.map((e) => {return {value: e._id.substr('language.json_'.length), label: e.name}})));
                // resolve('Done available languages');
                resolve(response);
            }
        })
    })
    // }
}

export function storeHubConfigurationNew(hubConfiguration) {
    return async function (dispatch) {
        // let hubConfig = JSON.parse(hubConfiguration.clientId);
        console.log('Hub credentials: ', hubConfiguration);

        Promise.resolve()
            .then(() => RNFetchBlobFS.unlink(`${constants.DATABASE_LOCATIONS}`))
            .catch((errorDelete) => {
                console.log('error delete who_databases: ', errorDelete);
                return Promise.resolve();
            })
            .then(() => setInternetCredentials(hubConfiguration.url, hubConfiguration.clientId, hubConfiguration.clientSecret))
            .then(() => AsyncStorage.getItem(hubConfiguration.url))
            .then((lastSyncDate) => getDatabaseSnapshotRequestNew(hubConfiguration, lastSyncDate, dispatch))
            .then((databasePath) => {
                dispatch(processFilesForSyncNew(null, databasePath, hubConfiguration, true, true, true, null));
            })
            .catch((error) => {
                console.log('Error while doing stuff: ', error);
                dispatch(processFilesForSyncNew(error, null, hubConfiguration, true, true, true, null));
            })
    }
}

async function processFilesForSyncNew(error, response, hubConfiguration, isFirstTime, syncSuccessful, forceBulk, dispatch, languagePacks) {
    return async function (dispatch) {
        let hubConfig = JSON.parse(hubConfiguration.clientId);
        if (error && !error.isAPIError) {
            if (error === 'No data to export') {
                dispatch(setSyncState({id: 'downloadDatabase', name: 'Download Database', status: error, addLanguagePacks: checkArrayAndLength(languagePacks)}));
            } else {
                dispatch(setSyncState({id: 'downloadDatabase', name: 'Download Database', status: 'Error', error: JSON.stringify(get(error, 'message', error)), addLanguagePacks: checkArrayAndLength(languagePacks)}));
                // dispatch(addError({type: 'Error downloading database', message: error}));
            }
        }
        if (response) {
            dispatch(setSyncState({id: 'downloadDatabase', name: 'Download Database', status: 'Success', addLanguagePacks: checkArrayAndLength(languagePacks)}));
            dispatch(setSyncState({id: 'unzipFile', name: "Unzipping database", status: 'In progress', addLanguagePacks: checkArrayAndLength(languagePacks)}));

            let responseUnzipPath = null;

            // Resolves true only when every file was imported and the database was stored as active
            // (callers that need to wait for the import, e.g. rescopeActiveHubToUser, rely on this)
            return Promise.resolve()
                .then(() => dispatch(unzipFile(response, constants.DATABASE_LOCATIONS, null, hubConfiguration)))
                .then((unzipPath) => {
                    responseUnzipPath = unzipPath;
                    dispatch(setSyncState({id: 'unzipFile', name: "Unzipping database", status: 'Success', addLanguagePacks: checkArrayAndLength(languagePacks)}));
                    dispatch(setSyncState({id: 'sync', name: 'Syncing', status: 'In progress', addLanguagePacks: checkArrayAndLength(languagePacks)}));
                    setNumberOfFilesProcessed(0);

                    let databaseCreatePromise = createDatabase(hubConfiguration.url, hubConfiguration.clientSecret, true);
                    let readDirPromise = readDir(responseUnzipPath);

                    return Promise.all([databaseCreatePromise, readDirPromise])
                })
                .then(async (resultDatabaseCreationAndReadDir) => {
                    let promises = [];
                    let promiseResponses = [];
                    let database = resultDatabaseCreationAndReadDir[0];
                    let files = resultDatabaseCreationAndReadDir[1];

                    if (languagePacks) {
                        files = files.filter((e) => e.includes('languageToken'));
                    }

                    if (database && checkArrayAndLength(files)) {
                        // files = sortFiles(files);
                        let pouchFiles = files.filter((e) => {return !sqlConstants.databaseTables.includes(e.split('.')[0])});
                        pouchFiles = sortFiles(pouchFiles);
                        let sqlFiles = files.filter((e) => {return sqlConstants.databaseTables.includes(e.split('.')[0])});
                        sqlFiles = sortFilesForSql(sqlFiles);

                        // Do the pouch processing first
                        if (checkArrayAndLength(pouchFiles)) {
                            for(let i=0; i<pouchFiles.length; i++) {
                                try {
                                    // console.log('Memory size of database: ', memorySizeOf(database));
                                    let startTimeForProcessingOneFile = new Date().getTime();
                                    let auxData = await processFilePouch(`${constants.DATABASE_LOCATIONS}/${pouchFiles[i]}`, pouchFiles[i], files.length, dispatch, isFirstTime, forceBulk, hubConfig.encryptedData, hubConfig, languagePacks);
                                    if (auxData) {
                                        // console.log('auxData: ', auxData);
                                        console.log(`Time for processing file: ${pouchFiles[i]}: ${new Date().getTime() - startTimeForProcessingOneFile}`);
                                        promiseResponses.push(auxData);
                                    } else {
                                        console.log('There was an error at processing file 1: ', pouchFiles[i]);
                                        dispatch(setSyncState({id: 'sync', status: 'Error', error: `There was an error at processing file: ${pouchFiles[i]}`, addLanguagePacks: checkArrayAndLength(languagePacks)}));
                                        break;
                                    }
                                } catch (errorProcessFile) {
                                    console.log('There was an error at processing file 2: ', pouchFiles[i], errorProcessFile);
                                    dispatch(setSyncState({id: 'sync', status: 'Error', error: `There was an error at processing file: ${pouchFiles[i]}: ${JSON.stringify(errorProcessFile)}`, addLanguagePacks: checkArrayAndLength(languagePacks)}));
                                    break;
                                }
                            }
                        }

                        // Create tables first
                        try {
                            let initTablesResults = await initTables();
                        } catch(errorInitTables) {
                            console.log('An error occurred while creating tables: ', errorInitTables);
                        }

                        // Do the sql processing
                        if (checkArrayAndLength(sqlFiles)) {
                            for(let i=0; i<sqlFiles.length; i++) {
                                try {
                                    let startTimeForProcessingOneFile = new Date().getTime();
                                    let auxData = await processFilesSql(`${constants.DATABASE_LOCATIONS}/${sqlFiles[i]}`, sqlFiles[i].split('.')[0], files.length, dispatch, hubConfig.encryptedData, hubConfig, languagePacks);
                                    if (auxData) {
                                        console.log('auxData: ', auxData);
                                        console.log(`Time for processing file: ${sqlFiles[i]}: ${new Date().getTime() - startTimeForProcessingOneFile}`);
                                        promiseResponses.push(auxData);
                                    } else {
                                        console.log('There was an error at processing file 3: ', sqlFiles[i]);
                                        dispatch(setSyncState({id: 'sync', status: 'Error', error: `There was an error at processing file: ${sqlFiles[i]}`, addLanguagePacks: checkArrayAndLength(languagePacks)}));
                                        break;
                                    }
                                } catch(errorProcessingFilesForSql) {
                                    console.log('There was an error at processing file 4: ', sqlFiles[i], errorProcessingFilesForSql);
                                    dispatch(setSyncState({id: 'sync', status: 'Error', error: `There was an error at processing file: ${sqlFiles[i]}: ${JSON.stringify(errorProcessingFilesForSql)}`, addLanguagePacks: checkArrayAndLength(languagePacks)}));
                                    break;
                                }
                            }
                        }

                        // Add indexes
                        // Create tables first
                        try {
                            let createIndexesResults = await initIndexes();
                        } catch(errorInitTables) {
                            console.log('An error occurred while creating tables: ', errorInitTables);
                        }

                        if (promiseResponses.length === files.length) {
                            return saveActiveDatabaseAndCleanup(syncSuccessful, hubConfiguration, hubConfig, files.length === promiseResponses.length, languagePacks)
                                .then(() => {
                                    console.log('Responses promises: ', promiseResponses);
                                    files = null;
                                    database = null;
                                    dispatch(setSyncState({id: 'sync', status: 'Success', addLanguagePacks: checkArrayAndLength(languagePacks)}));
                                    if (!isFirstTime) {
                                        dispatch(setSyncState({id: 'getDataFromServer', status: 'Success', addLanguagePacks: checkArrayAndLength(languagePacks)}));
                                    }
                                    return true;
                                })
                                .catch((errorSaveActiveDatabaseAndCleanup) => {
                                    console.log('error saveActiveDatabaseAndCleanup: ', errorSaveActiveDatabaseAndCleanup);
                                    files = null;
                                    database = null;
                                    dispatch(setSyncState({
                                        id: 'sync',
                                        status: 'Error',
                                        error: `Error at storing database name: \n${JSON.stringify(errorSaveActiveDatabaseAndCleanup)}`,
                                        addLanguagePacks: checkArrayAndLength(languagePacks)
                                    }));
                                    if (!isFirstTime) {
                                        dispatch(setSyncState({id: 'getDataFromServer', status: 'Error', addLanguagePacks: checkArrayAndLength(languagePacks)}));
                                    }
                                    return false;
                                })
                        } else {
                            console.log("The error: ", promiseResponses.length, files.length, sqlFiles.length);
                            dispatch(setSyncState({id: 'sync', status: 'Error', error: 'Error while processing files', addLanguagePacks: checkArrayAndLength(languagePacks)}));
                            return false;
                        }
                    }
                    return false;
                })
        }
    }
}

function sortFiles (files) {
    files = files.sort((a, b) => {
        if (a.split('.')[0] < b.split('.')[0]) {
            return -1;
        }
        if (a.split('.')[0] > b.split('.')[0]) {
            return 1;
        }
        return 0;
    });

    files = files.sort((a, b) => {
        if (a.split('.')[0] === b.split('.')[0] && parseInt(a.split('.')[1]) < parseInt(b.split('.')[1])) {
            return -1;
        }
        if (a.split('.')[0] === b.split('.')[0] && parseInt(a.split('.')[1]) > parseInt(b.split('.')[1])) {
            return 1;
        }
        return 0;
    });

    return files;
}

function sortFilesForSql (files) {
    let sortedArrayOfFiles = [];
    if (checkArrayAndLength(files)) {
        for (let i = 0; i < sqlConstants.databaseTables.length; i++) {
            sortedArrayOfFiles = sortedArrayOfFiles.concat(sortFiles(files.filter((e) => e.includes(sqlConstants.databaseTables[i]))));
        }
    }
    return sortedArrayOfFiles;
}

function saveActiveDatabaseAndCleanup(syncSuccessful, hubConfiguration, hubConfig, processedAllFiles, languagePacks) {
    return Promise.resolve()
        .then(deleteFile(constants.DATABASE_LOCATIONS, true))
        .then(() => {
            if (!syncSuccessful && !processedAllFiles) {
                return Promise.reject('Sync unsuccessful');
            } else {
                let pairArray = [];
                pairArray.push(['activeDatabase', hubConfiguration.url]);
                pairArray.push(['databaseVersioningToken', `${hubConfiguration.url}${DeviceInfo.getVersion()}${DATABASE_VERSION}`]);
                if (!checkArrayAndLength(languagePacks)) {
                    pairArray.push([hubConfiguration.url, new Date().toISOString()]);
                }

                let storeMultipleDataPromise = AsyncStorage.multiSet(pairArray);
                // let storeActiveDatabasePromise = AsyncStorage.setItem('activeDatabase', hubConfiguration.url);
                // let storeLastSyncDateForHubPromise = AsyncStorage.setItem(hubConfiguration.url, createDate(null, null, true));
                let getAllOtherDatabases = AsyncStorage.getItem('databases');

                return Promise.all([storeMultipleDataPromise, getAllOtherDatabases]);
            }
        })
        .then(([storeMultipleDataArray, databases]) => {
            if (databases) {
                databases = JSON.parse(databases);
            }
            if (checkArrayAndLength(databases)) {
                if (databases.find((e) => e.id === hubConfiguration.url)) {
                    return Promise.resolve();
                }
                databases.push({id: hubConfiguration.url, name: hubConfig.name});
            } else {
                // Databases is either null or empty array
                databases = [{id: hubConfiguration.url, name: hubConfig.name}]
            }
            return AsyncStorage.setItem('databases', JSON.stringify(databases));
        })
        .catch((errorStoreData) => Promise.reject(errorStoreData));
}

// Returns {hubId, internetCredentials, hubConfig} for the active hub, or null if there is none
export async function getActiveHubConfiguration() {
    const hubId = await AsyncStorage.getItem('activeDatabase');
    if (!hubId) {
        return null;
    }
    const internetCredentials = await getInternetCredentials(hubId);
    if (!internetCredentials || !internetCredentials.username) {
        return null;
    }
    return {hubId, internetCredentials, hubConfig: JSON.parse(internetCredentials.username)};
}

// The data downloaded from the hub is scoped server-side to the hub's configured userEmail (that user's team
// locations, team follow-ups and allowed outbreaks). True when the hub is scoped to a user other than `user`.
// A hub configured without a userEmail is not user-scoped at all, so there is nothing to switch.
export function isHubScopedToAnotherUser(hubConfig, user) {
    const normalize = (email) => (typeof email === 'string' ? email.trim().toLowerCase() : '');
    const hubEmail = normalize(get(hubConfig, 'userEmail'));
    const userEmail = normalize(get(user, 'email'));
    return !!hubEmail && !!userEmail && hubEmail !== userEmail;
}

// True when the stored logged-in user can be read and the hub's data is scoped to a different user
async function isLoggedUserOutsideHubScope(loggedUserId, hubConfig) {
    try {
        const user = await new Promise((resolve, reject) => {
            getUserByIdRequest(loggedUserId, (error, result) => (error ? reject(error) : resolve(result)));
        });
        return isHubScopedToAnotherUser(hubConfig, user);
    } catch (errorGetUser) {
        // Leave it to the regular auto-login flow, which already handles a missing user
        return false;
    }
}

// Uploads records changed locally since the last sync (same data the manual sync sends).
// Rejects if anything could not be uploaded, so callers can stop before discarding the local database.
async function uploadLocalChanges(hubId, internetCredentials) {
    const lastSyncDate = await AsyncStorage.getItem(hubId);
    const credentials = JSON.parse(internetCredentials.username);
    const password = credentials.encryptedData ? getSyncEncryptPassword(null, credentials) : null;
    await deleteFile(constants.FILES_LOCATIONS, true);

    let hasChanges = false;
    for (const collectionName of config.changingMongoCollections) {
        const database = await getDatabase(collectionName);
        const status = await getDataFromDatabaseFromFile(database, collectionName, lastSyncDate, password);
        hasChanges = hasChanges || status !== 'No data to send';
    }
    for (const table of config.changingSQLiteCollections) {
        const status = await getDataFromDatabaseFromFileSql(table, lastSyncDate, password);
        hasChanges = hasChanges || status !== 'No data to send';
    }
    if (!hasChanges) {
        return;
    }

    const zipPath = await createZipFileAtPath(constants.FILES_LOCATIONS, `${RNFetchBlobFS.dirs.DocumentDir}/${hubId.replace(/\/|\.|\:/g, '')}.zip`);
    const result = await postDatabaseSnapshotRequest(internetCredentials, zipPath);
    if (typeof result !== 'string' || !result.includes('Finished')) {
        throw new Error(`Could not upload local changes: ${JSON.stringify(get(result, 'message', result))}`);
    }
}

// Re-scopes the active hub to another user so their restrictions apply, without the user having to add a new hub.
// Mirrors that workaround: uploads pending local changes, downloads a full snapshot for `userEmail` into a fresh
// local database under a new hub id, and only once the import succeeded swaps it in and deletes the old one.
// If anything fails before the swap, the previous hub and its data are left exactly as they were and this rejects.
// `onProgress(message)` receives short status messages for the UI.
export async function rescopeActiveHubToUser(userEmail, dispatch, onProgress = () => {}) {
    const activeHub = await getActiveHubConfiguration();
    if (!activeHub) {
        throw new Error('No active hub configured');
    }
    const {hubId: oldHubId, internetCredentials: oldCredentials, hubConfig: oldHubConfig} = activeHub;

    onProgress('Uploading local changes...');
    await uploadLocalChanges(oldHubId, oldCredentials);

    const newHubId = generateId().replace(/\/|\.|\:|\-/g, '');
    const newHubPassword = generateId().replace(/\/|\.|\:|\-/g, '');
    const newHubCredentials = {
        url: newHubId,
        clientId: JSON.stringify(Object.assign({}, oldHubConfig, {userEmail})),
        clientSecret: newHubPassword
    };
    const previousVersioningToken = await AsyncStorage.getItem('databaseVersioningToken');

    try {
        await deleteFile(constants.DATABASE_LOCATIONS, true);
        await setInternetCredentials(newHubCredentials.url, newHubCredentials.clientId, newHubCredentials.clientSecret);
        onProgress(`Downloading data for ${userEmail}...`);
        const databasePath = await getDatabaseSnapshotRequestNew(newHubCredentials, null, dispatch, null, true);
        onProgress('Processing downloaded data...');
        // processFilesForSyncNew switches the app's database to the new hub and, on success, stores it as active
        const imported = await dispatch(processFilesForSyncNew(null, databasePath, newHubCredentials, true, true, true, null));
        if (imported !== true) {
            throw new Error('Error while processing the downloaded data');
        }
    } catch (errorRescope) {
        // Point the app back at the previous hub and discard whatever was created for the new one
        await createDatabase(oldHubId, oldCredentials.password, true).catch(() => {});
        await AsyncStorage.setItem('activeDatabase', oldHubId).catch(() => {});
        await (previousVersioningToken
            ? AsyncStorage.setItem('databaseVersioningToken', previousVersioningToken)
            : AsyncStorage.removeItem('databaseVersioningToken')).catch(() => {});
        await updateStoredHubsList((hubs) => hubs.filter((e) => e.id !== newHubId)).catch(() => {});
        await AsyncStorage.removeItem(newHubId).catch(() => {});
        await resetInternetCredentials(newHubId).catch(() => {});
        await deleteFile(constants.DATABASE_LOCATIONS, true);
        await deleteFile(`${RNFetchBlobFS.dirs.DocumentDir}/database.zip`, true);
        // Not awaited: cleanup only, and it must not be able to hold up reporting the error
        destroyHubDatabase(newHubId, newHubPassword).catch(() => {});
        throw errorRescope;
    }

    // The new hub is now the active one (saveActiveDatabaseAndCleanup stored it and appended it to the hubs list):
    // put it in the old hub's place in that list and retire the old hub
    await updateStoredHubsList((hubs) => hubs
        .filter((e) => e.id !== newHubId)
        .map((e) => (e.id === oldHubId ? Object.assign({}, e, {id: newHubId}) : e))
    ).catch((e) => console.log('Error updating hubs list: ', e));
    await AsyncStorage.removeItem(oldHubId).catch(() => {});
    await resetInternetCredentials(oldHubId).catch(() => {});
    dispatch(saveActiveDatabase(newHubId));
    // Not awaited: the old data is no longer used, and deleting it must not be able to hold up the login
    destroyHubDatabase(oldHubId, oldCredentials.password).catch(() => {});
}

// Rewrites the stored hubs list ([{id, name}], shown on the hub configuration screen)
async function updateStoredHubsList(transform) {
    const databases = JSON.parse(await AsyncStorage.getItem('databases')) || [];
    return AsyncStorage.setItem('databases', JSON.stringify(transform(databases)));
}

export function verifyChangesExist() {
   return async function (dispatch, getState) {
       let internetCredentialsGlobal = null;
       let lastSyncDateGlobal = null;
       let skipZip = true;
       // Get activeDatabase
       Promise.resolve()
           .then(() => AsyncStorage.getItem('activeDatabase'))
           .then((activeDatabase) => {
               let lastSyncDatePromise = AsyncStorage.getItem(activeDatabase);
               let internetCredentialsPromise = getInternetCredentials(activeDatabase);
               let cleanupPromise = Promise.resolve();

               return Promise.all([lastSyncDatePromise, internetCredentialsPromise, Promise.resolve(activeDatabase), cleanupPromise])
           })
           .then(async ([lastSyncDate, internetCredentials, activeDatabase, cleanUpResult]) =>   {
               internetCredentialsGlobal = internetCredentials;
               lastSyncDateGlobal = lastSyncDate;
               let statusArray = [];
               let credentials = JSON.parse(internetCredentials.username);
               let password = credentials.encryptedData ? getSyncEncryptPassword(null, credentials) : null;
               for (let i=0; i<config.changingMongoCollections.length; i++) {
                   try {
                       let database = await getDatabase(config.changingMongoCollections[i]);
                       let status = await getDataFromDatabaseFromFile(database, config.changingMongoCollections[i], lastSyncDate, password);

                       statusArray.push(status);
                   } catch (errorGetDatabaseFromFile) {
                       console.log('ErrorGetDatabaseFromFile: ', errorGetDatabaseFromFile);
                       dispatch(saveChangesExist({
                           id: 'changesExist',
                           status: 'Error',
                           error: JSON.stringify(errorGetDatabaseFromFile)
                       }));
                       break;
                   }
               }
               for (let i=0; i<config.changingSQLiteCollections.length; i++) {
                   try {
                       let status = await getDataFromDatabaseFromFileSql(config.changingSQLiteCollections[i], lastSyncDate, password);

                       statusArray.push(status);
                   } catch(errorGetSQLite) {
                       console.log('ErrorGetDatabaseFromFile: ', errorGetSQLite);
                       dispatch(saveChangesExist({
                           id: 'changesExist',
                           status: 'Error',
                           error: JSON.stringify(errorGetSQLite)
                       }));
                       break;
                   }
               }

               if (statusArray.length === (config.changingMongoCollections.length + config.changingSQLiteCollections.length)) {
                   // Check if the status array is full of "No data to send" statuses
                   // let skipZip = true;

                   for (let i = 0; i < statusArray.length; i++) {
                       if (statusArray[i] !== 'No data to send') {
                           skipZip = false;
                       }
                   }


                   if (skipZip) {
                       dispatch(saveChangesExist({id: 'changesExist', status: 'No data'}));
                   } else {
                       dispatch(saveChangesExist({id: 'changesExist', status: 'Data'}));
                   }

                   return Promise.resolve();
               }
           })
           .catch((errorSendDatabase) => {
               dispatch(saveChangesExist({id: 'changesExist', status: 'Error', error: errorSendDatabase}));
           })
   }
}

export function sendDatabaseToServer () {
    return async function (dispatch, getState) {
        dispatch(setSyncState({id: 'getData', status: 'In progress'}));
        let internetCredentialsGlobal = null;
        let lastSyncDateGlobal = null;
        let skipZip = true;
        let noDateFilter = false;
        // Get activeDatabase
        Promise.resolve()
            .then(() => AsyncStorage.getItem('activeDatabase'))
            .then((activeDatabase) => {
                let dbVersionTokenPromise =  AsyncStorage.getItem('databaseVersioningToken');
                let lastSyncDatePromise = AsyncStorage.getItem(activeDatabase);
                let internetCredentialsPromise = getInternetCredentials(activeDatabase);
                let cleanupPromise = deleteFile(constants.FILES_LOCATIONS, true);

                return Promise.all([dbVersionTokenPromise, lastSyncDatePromise, internetCredentialsPromise, Promise.resolve(activeDatabase), cleanupPromise])
            })
            .then(async ([dbVersionToken, lastSyncDate, internetCredentials, activeDatabase, cleanUpResult]) => {
                if(dbVersionToken !== `${activeDatabase}${DeviceInfo.getVersion()}${DATABASE_VERSION}`){
                    noDateFilter = true;
                    AsyncStorage.setItem('databaseVersioningToken', `${activeDatabase}${DeviceInfo.getVersion()}${DATABASE_VERSION}`)
                }

                internetCredentialsGlobal = internetCredentials;
                lastSyncDateGlobal = lastSyncDate;
                let statusArray = [];
                let credentials = JSON.parse(internetCredentials.username);
                let password = credentials.encryptedData ? getSyncEncryptPassword(null, credentials) : null;
                for (let i=0; i<config.changingMongoCollections.length; i++) {
                    try {
                        let database = await getDatabase(config.changingMongoCollections[i]);
                        let status = await getDataFromDatabaseFromFile(database, config.changingMongoCollections[i], lastSyncDate, password);

                        statusArray.push(status);
                    } catch (errorGetDatabaseFromFile) {
                        console.log('ErrorGetDatabaseFromFile: ', errorGetDatabaseFromFile);
                        noDateFilter = true;
                        dispatch(setSyncState({
                            id: 'createFile',
                            status: 'Error',
                            error: JSON.stringify(errorGetDatabaseFromFile)
                        }));
                        break;
                    }
                }

                for (let i=0; i<config.changingSQLiteCollections.length; i++) {
                    try {
                        let status = await getDataFromDatabaseFromFileSql(config.changingSQLiteCollections[i], lastSyncDate, password);

                        statusArray.push(status);
                    } catch(errorGetSQLite) {
                        console.log('ErrorGetDatabaseFromFile: ', errorGetSQLite);
                        noDateFilter = true;
                        dispatch(setSyncState({
                            id: 'createFile',
                            status: 'Error',
                            error: JSON.stringify(errorGetSQLite)
                        }));
                        break;
                    }
                }

                if (statusArray.length === (config.changingMongoCollections.length + config.changingSQLiteCollections.length)) {
                    // Check if the status array is full of "No data to send" statuses
                    // let skipZip = true;

                    for (let i = 0; i < statusArray.length; i++) {
                        if (statusArray[i] !== 'No data to send') {
                            skipZip = false;
                        }
                    }

                    let promise = skipZip ? Promise.resolve() : createZipFileAtPath(`${RNFetchBlobFS.dirs.DocumentDir}/who_files`, `${RNFetchBlobFS.dirs.DocumentDir}/${activeDatabase.replace(/\/|\.|\:/g, '')}.zip`)

                    if (skipZip) {
                        dispatch(setSyncState({id: 'getData', status: 'No data to send'}));
                        dispatch(setSyncState({id: 'createFile', status: 'Skip'}));
                        dispatch(setSyncState({id: 'sendData', status: 'Skip'}));
                    } else {
                        dispatch(setSyncState({id: 'getData', status: 'Success'}));
                        dispatch(setSyncState({id: 'createFile', status: 'In progress'}));
                    }

                    return promise;
                }
            })
            .then((zipPath) => {
                let promise = zipPath ? postDatabaseSnapshotRequest(internetCredentialsGlobal, zipPath) : Promise.resolve();
                if(zipPath) {
                    dispatch(setSyncState({id: 'createFile', status: 'Success'}));
                    dispatch(setSyncState({id: 'sendData', status: 'In progress'}));
                }

                return promise;
            })
            .then((resultPostDatabase) => {
                if (resultPostDatabase && !resultPostDatabase.includes('Finished')) {
                    dispatch(setSyncState({id: 'sendData', status: 'Error', error: JSON.stringify(get(resultPostDatabase, 'message', resultPostDatabase))}));
                    noDateFilter = true;
                } else if (!skipZip) {
                    dispatch(setSyncState({id: 'sendData', status: 'Success'}));
                }
                return getDatabaseSnapshotRequestNew(
                    {
                        url: internetCredentialsGlobal.server ? internetCredentialsGlobal.server : internetCredentialsGlobal.service,
                        clientId: internetCredentialsGlobal.username,
                        clientSecret: internetCredentialsGlobal.password
                    },
                    noDateFilter ? null : lastSyncDateGlobal,
                    dispatch,null, noDateFilter)
                    .then((databasePath) => {
                        dispatch(processFilesForSyncNew(null, databasePath, {
                            url: Platform.OS === 'ios' ? internetCredentialsGlobal.server : internetCredentialsGlobal.service,
                            clientId: internetCredentialsGlobal.username,
                            clientSecret: internetCredentialsGlobal.password
                        }, null, true, false, null));
                    })
                    .catch((errorGetDatabase) => {
                        if (errorGetDatabase === 'No data to export') {
                            dispatch(setSyncState({id: 'getDataFromServer', status: 'No data to export'}));
                        } else {
                            dispatch(setSyncState({id: 'getDataFromServer', status: 'Error', error: JSON.stringify(get(errorGetDatabase, 'message', errorGetDatabase))}));
                        }
                    })
            })
            .catch((errorSendDatabase) => {
                dispatch(setSyncState({id: 'sendData', status: 'Error', error: JSON.stringify(get(errorSendDatabase, 'message', errorSendDatabase))}));
            })
    }
}

export function addLanguagePacks(languagePacks) {
    return async function(dispatch) {
        if (checkArrayAndLength(languagePacks)) {
            dispatch(setSyncState('addLanguagePacks'));

            let internetCredentials = null;
            Promise.resolve()
                .then(() => AsyncStorage.getItem('activeDatabase'))
                .then(getInternetCredentials)
                .then((credentials) => {
                    internetCredentials = {
                        url: credentials.server ? credentials.server : credentials.service,
                        clientId: credentials.username,
                        clientSecret: credentials.password
                    };
                    return getDatabaseSnapshotRequestNew(internetCredentials, null, dispatch, languagePacks)
                })
                .then((databasePath) => {
                    dispatch(processFilesForSyncNew(null, databasePath, internetCredentials, true, true, true, null, languagePacks));

                    let fullCredentials = JSON.parse(internetCredentials.clientId);
                    if (!checkArrayAndLength(lodashIntersection(fullCredentials.language, languagePacks))) {
                        fullCredentials.language = fullCredentials.language.concat(languagePacks);
                        setInternetCredentials(
                            internetCredentials.url,
                            JSON.stringify(fullCredentials),
                            internetCredentials.clientSecret
                        )
                    }
                })
                .catch((error) => {
                    dispatch(processFilesForSyncNew(error, null, internetCredentials, true, true, true, null, languagePacks));
                })
        }
    }
}

// We will store the last sync date inside the key/value store of react native
// This way, we will only get the data that was changed from the last sync
// We will also use this method to store the logged user's id, in order to keep him logged in
export function storeData (key, value, callback) {
    AsyncStorage.setItem(key, value, (error) => {
        if (error) {
            console.log('~~~~Error while storing data: ', error);
            callback(error)
        } else {
            console.log("~~~~Success at storing data");
            callback(null, 'Success')
        }
    });
}

export function appInitialized(nativeEventEmitter) {
    return async function (dispatch, getState) {
        // Get Screen Dimensions and store them to the redux store in order to use them throughout the app
        let width = Dimensions.get("window").width;
        let height = Dimensions.get('window').height;

        let screenSize = {width, height};

        dispatch(saveScreenSize(screenSize));
        // dispatch(saveSelectedScreen(0));

        try {
            let loggedUser = await AsyncStorage.getItem('loggedUser');
            // console.log('Logged user: ', loggedUser);
            if (loggedUser !== null) {
                try {
                    let activeDatabase = await AsyncStorage.getItem('activeDatabase');
                    // console.log('Active database: ', activeDatabase);
                    if (activeDatabase !== null) {
                        dispatch(saveActiveDatabase(activeDatabase));
                        try {
                            let databaseCredentials = await getInternetCredentials(activeDatabase);

                            if (databaseCredentials) {
                                // console.log('Database credentials: ', databaseCredentials);
                                let server = Platform.OS === 'ios' ? databaseCredentials.server : databaseCredentials.service;

                                const hubConfig = JSON.parse(databaseCredentials.username);
                                let timezone = await AsyncStorage.getItem(`timezone-${hubConfig.url}`);
                                if (timezone) {
                                    dispatch(setTimezone(timezone));
                                }
                                try {
                                    let database = await createDatabase(server.replace(/\/|\.|\:/g, ''), databaseCredentials.password, false);
                                    if (database && await isLoggedUserOutsideHubScope(loggedUser, hubConfig)) {
                                        // The hub's data was synced for someone else (e.g. a session from before the hub was
                                        // re-scoped on login): log in again so the hub is re-synced with this user's restrictions
                                        await AsyncStorage.setItem('loggedUser', '');
                                        dispatch(changeAppRoot('login'));
                                        if (nativeEventEmitter) {
                                            dispatch(middlewareFunction(nativeEventEmitter));
                                        }
                                    } else if (database) {
                                        dispatch(getUserById(loggedUser, false));
                                    } else {
                                        console.log('Database does not exist');
                                        dispatch(changeAppRoot('config'));
                                        if (nativeEventEmitter) {
                                            console.log('NativeEventEmitter: ', typeof nativeEventEmitter, nativeEventEmitter);
                                            // console.log("Typeof nativeEventEmitter: ", typeof nativeEventEmitter.appLoaded);
                                            if (typeof nativeEventEmitter.appLoaded === 'function') {
                                                dispatch(middlewareFunction(nativeEventEmitter));
                                            }
                                        }
                                    }
                                } catch (errorCreateDatabase) {
                                    console.log('errorCreateDatabase: ', errorCreateDatabase);
                                    dispatch(changeAppRoot('config'));
                                    if (nativeEventEmitter) {
                                        console.log('NativeEventEmitter: ', typeof nativeEventEmitter, nativeEventEmitter);
                                        // console.log("Typeof nativeEventEmitter: ", typeof nativeEventEmitter.appLoaded);
                                        dispatch(middlewareFunction(nativeEventEmitter));
                                    }
                                }

                            } else {
                                console.log("Don't have database credentials, but have active database and logged user. Proceed to config screen");
                                dispatch(changeAppRoot('config'));
                                if (nativeEventEmitter) {
                                    console.log('NativeEventEmitter: ', typeof nativeEventEmitter, nativeEventEmitter);
                                    // console.log("Typeof nativeEventEmitter: ", typeof nativeEventEmitter.appLoaded);
                                    dispatch(middlewareFunction(nativeEventEmitter));
                                }
                            }
                        } catch (errorGetDatabaseCredentials) {
                            console.log("Don't have database credentials, but have active database and logged user and error. Proceed to config screen: ", errorGetDatabaseCredentials);
                            dispatch(changeAppRoot('config'));
                            if (nativeEventEmitter) {
                                console.log('NativeEventEmitter: ', typeof nativeEventEmitter, nativeEventEmitter);
                                // console.log("Typeof nativeEventEmitter: ", typeof nativeEventEmitter.appLoaded);
                                dispatch(middlewareFunction(nativeEventEmitter));
                            }
                        }
                    } else {
                        console.log("Don't have an active database but we have a logged user. Proceed to config screen");
                        dispatch(changeAppRoot('config'));
                        if (nativeEventEmitter) {
                            console.log('NativeEventEmitter: ', typeof nativeEventEmitter, nativeEventEmitter);
                            // console.log("Typeof nativeEventEmitter: ", typeof nativeEventEmitter.appLoaded);
                            dispatch(middlewareFunction(nativeEventEmitter));
                        }
                    }
                } catch (errorGetActiveDatabase) {
                    console.log("We have an error at getting the active database, but we have logged user. Proceed to config screen: ", errorGetActiveDatabase)
                    dispatch(changeAppRoot('config'));
                    if (nativeEventEmitter) {
                        console.log('NativeEventEmitter: ', typeof nativeEventEmitter, nativeEventEmitter);
                        // console.log("Typeof nativeEventEmitter: ", typeof nativeEventEmitter.appLoaded);
                        dispatch(middlewareFunction(nativeEventEmitter));
                    }
                }
            } else {
                console.log("Don't have a logged user. Time to check if there is an active database and if there is, move to the login screen");
                try {
                    let activeDatabase = await AsyncStorage.getItem('activeDatabase');
                    // console.log('Active database: ', activeDatabase);
                    if (activeDatabase !== null) {
                        dispatch(saveActiveDatabase(activeDatabase));
                        // If there is an active database get its credentials and proceeed to the login screen
                        try {
                            let databaseCredentials = await getInternetCredentials(activeDatabase);
                            // console.log('Database credentials: ', databaseCredentials);
                            if (databaseCredentials) {
                                let server = Platform.OS === 'ios' ? databaseCredentials.server : databaseCredentials.service;
                                try {
                                    let database = await createDatabase(server.replace(/\/|\.|\:/g, ''), databaseCredentials.password, false);
                                    if (database) {
                                        console.log("Login 2")
                                        dispatch(changeAppRoot('login'));
                                        console.log('NativeEventEmitter: ', typeof nativeEventEmitter, nativeEventEmitter);
                                        console.log("Typeof nativeEventEmitter: ", typeof nativeEventEmitter.appLoaded);
                                        if (nativeEventEmitter) {
                                            dispatch(middlewareFunction(nativeEventEmitter));
                                        }
                                    } else {
                                        console.log('Database does not exist');
                                        dispatch(changeAppRoot('config'));
                                        console.log('NativeEventEmitter: ', typeof nativeEventEmitter, nativeEventEmitter);
                                        console.log("Typeof nativeEventEmitter: ", typeof nativeEventEmitter.appLoaded);
                                        if (nativeEventEmitter) {
                                            dispatch(middlewareFunction(nativeEventEmitter));
                                        }
                                    }
                                } catch (errorCreateDatabase) {
                                    console.log('errorCreateDatabase: ', errorCreateDatabase);
                                    dispatch(changeAppRoot('config'));
                                    console.log('NativeEventEmitter: ', typeof nativeEventEmitter, nativeEventEmitter);
                                    console.log("Typeof nativeEventEmitter: ", typeof nativeEventEmitter.appLoaded);
                                    if (nativeEventEmitter) {
                                        dispatch(middlewareFunction(nativeEventEmitter));
                                    }
                                }
                            } else {
                                console.log("We don't have logged user, we have active database, but we don't have credentials. Proceed to config screen");
                                dispatch(changeAppRoot('config'));
                                console.log('NativeEventEmitter: ', typeof nativeEventEmitter, nativeEventEmitter);
                                console.log("Typeof nativeEventEmitter: ", typeof nativeEventEmitter.appLoaded);
                                if (nativeEventEmitter) {
                                    dispatch(middlewareFunction(nativeEventEmitter));
                                }
                            }
                        } catch (errorDatabaseCredentials) {
                            console.log("We don't have logged user, we have active database, but we have error when getting its credentials. Proceed to config screen", errorDatabaseCredentials);
                            dispatch(changeAppRoot('config'));
                            console.log('NativeEventEmitter: ', typeof nativeEventEmitter, nativeEventEmitter);
                            console.log("Typeof nativeEventEmitter: ", typeof nativeEventEmitter.appLoaded);
                            if (nativeEventEmitter) {
                                dispatch(middlewareFunction(nativeEventEmitter));
                            }
                        }
                    } else {
                        console.log("We don't have an active database, and we don't have logged user. Proceed to config screen1");
                        dispatch(changeAppRoot('config'));
                        console.log('NativeEventEmitter: ', typeof nativeEventEmitter, nativeEventEmitter);
                        console.log("Typeof nativeEventEmitter: ", typeof nativeEventEmitter.appLoaded);
                        if (nativeEventEmitter) {
                            dispatch(middlewareFunction(nativeEventEmitter));
                        }
                    }
                } catch (errorActiveDatabase) {
                    console.log("We don't have a logged user and we have an error at getting active database. Proceed to config screen ", errorActiveDatabase);
                    dispatch(changeAppRoot('config'));
                    console.log('NativeEventEmitter: ', typeof nativeEventEmitter, nativeEventEmitter);
                    console.log("Typeof nativeEventEmitter: ", typeof nativeEventEmitter.appLoaded);
                    if (nativeEventEmitter) {
                        dispatch(middlewareFunction(nativeEventEmitter));
                    }
                }
            }
        } catch (errorGetLoggedUser) {
            console.log("We have an error at getting logged user. We try to see if there is an active database: ");
            try {
                let activeDatabase = await AsyncStorage.getItem('activeDatabase');
                // console.log('Active database: ', activeDatabase);
                if (activeDatabase !== null) {
                    dispatch(saveActiveDatabase(activeDatabase));
                    // If there is an active database get its credentials and proceeed to the login screen
                    try {
                        let databaseCredentials = await getInternetCredentials(activeDatabase);
                        // console.log('Database credentials: ', databaseCredentials);
                        if (databaseCredentials) {
                            let server = Platform.OS === 'ios' ? databaseCredentials.server : databaseCredentials.service;
                            try {
                                let database = await createDatabase(server.replace(/\/|\.|\:/g, ''), databaseCredentials.password, false);
                                if (database) {
                                    console.log("Login")
                                    dispatch(changeAppRoot('login'));
                                    console.log('NativeEventEmitter: ', typeof nativeEventEmitter, nativeEventEmitter);
                                    console.log("Typeof nativeEventEmitter: ", typeof nativeEventEmitter.appLoaded);
                                    if (nativeEventEmitter) {
                                        dispatch(middlewareFunction(nativeEventEmitter));
                                    }
                                } else {
                                    console.log('Database does not exist');
                                    dispatch(changeAppRoot('config'));
                                    console.log('NativeEventEmitter: ', typeof nativeEventEmitter, nativeEventEmitter);
                                    console.log("Typeof nativeEventEmitter: ", typeof nativeEventEmitter.appLoaded);
                                    if (nativeEventEmitter) {
                                        dispatch(middlewareFunction(nativeEventEmitter));
                                    }
                                }
                            } catch (errorCreateDatabase) {
                                console.log('errorCreateDatabase: ', errorCreateDatabase);
                                dispatch(changeAppRoot('config'));
                                console.log('NativeEventEmitter: ', typeof nativeEventEmitter, nativeEventEmitter);
                                console.log("Typeof nativeEventEmitter: ", typeof nativeEventEmitter.appLoaded);
                                if (nativeEventEmitter) {
                                    dispatch(middlewareFunction(nativeEventEmitter));
                                }
                            }
                        } else {
                            console.log("We don't have logged user, we have active database, but we don't have credentials. Proceed to config screen");
                            dispatch(changeAppRoot('config'));
                            console.log('NativeEventEmitter: ', typeof nativeEventEmitter, nativeEventEmitter);
                            console.log("Typeof nativeEventEmitter: ", typeof nativeEventEmitter.appLoaded);
                            if (nativeEventEmitter) {
                                dispatch(middlewareFunction(nativeEventEmitter));
                            }
                        }
                    } catch (errorDatabaseCredentials) {
                        console.log("We don't have logged user, we have active database, but we have error when getting its credentials. Proceed to config screen", errorDatabaseCredentials);
                        dispatch(changeAppRoot('config'));
                        console.log('NativeEventEmitter: ', typeof nativeEventEmitter, nativeEventEmitter);
                        console.log("Typeof nativeEventEmitter: ", typeof nativeEventEmitter.appLoaded);
                        if (nativeEventEmitter) {
                            dispatch(middlewareFunction(nativeEventEmitter));
                        }
                    }
                } else {
                    console.log("We don't have an active database, and we don't have logged user. Proceed to config screen2");
                    dispatch(changeAppRoot('config'));
                    console.log('NativeEventEmitter: ', typeof nativeEventEmitter, nativeEventEmitter);
                    console.log("Typeof nativeEventEmitter: ", typeof nativeEventEmitter.appLoaded);
                    if (nativeEventEmitter) {
                        dispatch(middlewareFunction(nativeEventEmitter));
                    }
                }
            } catch (errorActiveDatabase) {
                console.log("We don't have a logged user and we have an error at getting active database. Proceed to config screen ", errorActiveDatabase);
                dispatch(changeAppRoot('config'));
                console.log('NativeEventEmitter: ', typeof nativeEventEmitter, nativeEventEmitter);
                console.log("Typeof nativeEventEmitter: ", typeof nativeEventEmitter.appLoaded);
                if (nativeEventEmitter) {
                    dispatch(middlewareFunction(nativeEventEmitter));
                }
            }
        }
    }
}

export function middlewareFunction(nativeEventEmitter) {
    return async function (dispatch) {
        if (nativeEventEmitter && typeof nativeEventEmitter.appLoaded === 'function') {
            dispatch(() => {nativeEventEmitter.appLoaded()});
        }
    }
}