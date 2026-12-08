export default {

    'LNG_LAYOUT_MENU_ITEM_LAB_RESULTS_LABEL': "Lab Results",
    //labResultsScreen
    'LNG_PAGE_LIST_LAB_RESULTS_TITLE': "Lab Results",
    'LNG_LAB_RESULTS_NO_RESULTS_FOUND_LABEL': "There are no lab results to be displayed",
    'LNG_LAB_RESULT_FIELD_LABEL_LAB_NAME': "Lab name",
    'LNG_LAB_RESULT_FIELD_LABEL_DATE_OF_RESULT': "Date of the result",
    'LNG_LAB_RESULT_FIELD_LABEL_STATUS': "Status",
    'LNG_LAB_RESULT_FIELD_LABEL_RESULT': "Result",
    'LNG_LAB_RESULT_FIELD_LABEL_DATE_SAMPLE_TAKEN': "Sample taken",

    'LNG_RELATIONSHIP_FIELD_LABEL_RELATION': 'Context of exposure',

    //labResultSingleScreen
    'LNG_LAB_RESULT_FIELD_LABEL_SAMPLE_LAB_ID': "Sample lab ID",
    'LNG_LAB_RESULT_FIELD_LABEL_DATE_SAMPLE_DELIVERED': "Sample delivered to lab",
    'LNG_LAB_RESULT_FIELD_LABEL_NOTES': "Notes",
    'LNG_LAB_RESULT_FIELD_LABEL_SEQUENCE': 'Variant / Strain',
    'LNG_LAB_RESULT_FIELD_LABEL_SEQUENCE_HAS_SEQUENCE': "Has variant / strain?",
    'LNG_LAB_RESULT_FIELD_LABEL_SEQUENCE_NO_SEQUENCE_REASON': "Reason",
    'LNG_LAB_RESULT_FIELD_LABEL_SEQUENCE_DATE_SAMPLE_SENT': "Date sample sent for determining variant / strain",
    'LNG_LAB_RESULT_FIELD_LABEL_SEQUENCE_LAB': "Laboratory",
    'LNG_LAB_RESULT_FIELD_LABEL_SEQUENCE_DATE_RESULT': "Variant / Strain result date",
    'LNG_LAB_RESULT_FIELD_LABEL_SEQUENCE_RESULT': "Variant / Strain result",
    'LNG_LAB_RESULT_FIELD_LABEL_DATE_TESTING': "Sample tested",
    'LNG_LAB_RESULT_FIELD_LABEL_SAMPLE_TYPE': "Sample type",
    'LNG_LAB_RESULT_FIELD_LABEL_TEST_TYPE': "Test type",
    'LNG_LAB_RESULT_FIELD_LABEL_TESTED_FOR': "Tested for",
    'LNG_LAB_RESULT_FIELD_LABEL_QUANTITATIVE_RESULT': "Quantitative result",
    'LNG_PAGE_LIST_ENTITY_LAB_RESULTS_ACTION_MODIFY_LAB_RESULT': "Modify lab result",
    'LNG_MENU_ITEM_VIEW_LAB_RESULTS': "View lab results",
    'LNG_DIALOG_CONFIRM_DELETE_LAB_RESULT': "Are you sure you want to delete this lab result?",
    'LNG_PAGE_LIST_ENTITY_LAB_RESULTS_ACTION_DELETE_LAB_RESULT': "Delete lab result",
    'LNG_PAGE_CREATE_LAB_RESULT_ACTION_CREATE_LAB_RESULT_BUTTON': "Create lab result",
    'LNG_DIALOG_CONFIRM_DELETE_ITEM': 'Are you sure you want to delete this item?',

    // cascade-deletion confirmation (mirrors web app wording, HTML stripped for native Alert)
    'LNG_DIALOG_CONFIRM_DELETE_CASE': "Deleting Case '{{name}}' will also delete any related records (e.g. follow-ups, laboratory results, relationships). Click Ok to continue",
    'LNG_DIALOG_CONFIRM_DELETE_CASE_WITH_EXPOSED_CONTACTS': "Case '{{name}}' has {{numberOfContacts}} exposed contacts that will be deleted. Any related records (e.g. follow-ups, laboratory results, relationships) will be deleted too. Click Ok to continue",
    'LNG_DIALOG_CONFIRM_DELETE_EVENT': "Deleting Event '{{name}}' will also delete any related records (e.g. relationships). Click Ok to continue",
    'LNG_DIALOG_CONFIRM_DELETE_EVENT_WITH_EXPOSED_CONTACTS': "Event '{{name}}' has {{numberOfContacts}} exposed contacts that will be deleted. Any related records (e.g. contacts of contacts, follow-ups, laboratory results, relationships) will be deleted too. Click Ok to continue",
    'LNG_DIALOG_CONFIRM_DELETE_CONTACT': "Deleting Contact '{{name}}' will also delete any related records (e.g. follow-ups, laboratory results, relationships). Click Ok to continue",

    //labResultsFilter
    'LNG_LAB_RESULT_FIELD_LABEL_ENTITY_TYPE': "Person type",

    //eventsFilter
    //TODO: Add to the API
    'LNG_EVENT_FILTER_SCREEN_TITLE': 'Events filters',


    //navigationDrawer
    'LNG_NAVIGATION_DRAWER_ACTIVE_OUTBREAK': 'Active outbreak',
    'LNG_NAVIGATION_DRAWER_FOLLOW_UPS': 'Follow-ups',
    'LNG_NAVIGATION_DRAWER_CONTACTS': 'Contacts',
    'LNG_NAVIGATION_DRAWER_CASES': 'Cases',
    'LNG_NAVIGATION_DRAWER_SYNC_HUB_MANUAL': 'Sync HUB manually',
    'LNG_NAVIGATION_DRAWER_CHANGE_HUB_CONFIG': 'Change HUB configuration',
    'LNG_NAVIGATION_DRAWER_USERS': 'Users',
    'LNG_NAVIGATION_DRAWER_LANGUAGES': 'Languages',
    'LNG_NAVIGATION_DRAWER_LOGOUT': 'Logout',
    'LNG_LAYOUT_MENU_ITEM_HELP_LABEL': 'Help & support',

    'LNG_NAVIGATION_DRAWER_ADD_LANGUAGE_PACKS': 'Add languagePacks',
    'LNG_MOBILE_NAVIGATION_DRAWER_COMMUNITY_LINK': 'Community',


    //addFollowUpScreen
    'LNG_ADD_FOLLOW_UP_MODAL_TITLE': 'Add follow-up',
    'LNG_ADD_FOLLOW_UP_MODAL_FOLLOW_UPS_DATE': 'Follow-up date',
    'LNG_ADD_FOLLOW_UP_MODAL_SEARCH_CONTACT': 'Search Contact',


    //casesFilter
    'LNG_CASE_FILTER_SCREEN_TITLE': 'Cases filters',
    'LNG_FILTER_SCREEN_FILTER_TAB': 'Filters',
    'LNG_FILTER_SCREEN_SORT_TAB': 'Sort',

    'LNG_FILTER_SCREEN_GENDER_LABEL': 'Gender',
    'LNG_FILTER_SCREEN_AGE_RANGE_LABEL': 'Age range',
    'LNG_FILTER_SCREEN_AREA_LABEL': 'Area',
    'LNG_FILTER_SCREEN_CHOOSE_LOCATIONS_MESSAGE': 'Choose one or more locations',
    'LNG_FILTER_SCREEN_CLASSIFICATION_LABEL': 'Classification',
    'LNG_FILTER_SCREEN_CHOOSE_CLASSIFICATIONS_MESSAGE': 'Choose one or more classifications',


    //followUpFilter
    'LNG_FOLLOW_UPS_FILTER_SCREEN_TITLE': 'Follow-ups filters',
    'LNG_CONTACTS_FILTER_SCREEN_TITLE': 'Contacts filters',


    //helpFilter
    'LNG_SIDE_FILTERS_TITLE': 'Filters',
    'LNG_SIDE_FILTERS_SECTION_SORT_TITLE': 'Sort',
    'LNG_HELP_ITEMS_FILTER_SCREEN_TITLE': 'Help filters',
    'LNG_HELP_ITEMS_FILTER_CATEGORY_LABEL': 'Category',
    'LNG_HELP_ITEMS_FILTER_CATEGORY_MESSAGE_LABEL': 'Choose one or more categories',


    //helpScreen
    'LNG_HELP_ITEMS_LIST_TITLE': 'Help',
    'LNG_HELP_ITEMS_VIEW_ACTION_LABEL': 'View',
    'LNG_HELP_ITEMS_SINGLE_SCREEN_VIEW_TITLE_LABEL': 'View Help Item',
    'LNG_HELP_ITEMS_EMPTY_LIST_MESSAGE': 'There are not help items to display',
    'LNG_HELP_ITEMS_ITEMS_FOR_MESSAGE': 'items for',

    'LNG_HELP_ITEMS_ADD_MESSAGE': 'Add',
    'LNG_HELP_ITEMS_EDIT_MESSAGE': 'Edit',
    'LNG_HELP_ITEMS_VIEW_MESSAGE': 'View',

    'LNG_HELP_ITEMS_FIELD_LABEL_TITLE': 'Title',
    'LNG_HELP_ITEMS_FIELD_LABEL_CATEGORY': 'Category',
    'LNG_HELP_ITEMS_FIELD_LABEL_DESCRIPTION': 'Description',
    'LNG_HELP_ITEMS_FIELD_LABEL_COMMENT': 'Comment',
    'LNG_HELP_ITEMS_FIELD_LABEL_PAGE': 'Page',


    //sortTab
    'LNG_SORT_SCREEN_ADD_SORT_RULE_MESSAGE': 'Add sort rule',
    'LNG_SORT_SCREEN_ADD_SORT_CARD_LABEL_TITLE': 'Sort by',
    'LNG_SORT_SCREEN_CRITERIA_LABEL': 'Sort Criteria',
    'LNG_SORT_SCREEN_ORDER_LABEL': 'Sort Order',

    'LNG_CONTACT_FIELD_LABEL_FIRST_NAME': 'First Name',
    'LNG_CONTACT_FIELD_LABEL_LAST_NAME': 'Last Name',
    'LNG_SORT_CRITERIA_CREATED_AT': 'Date Created',
    'LNG_SORT_CRITERIA_UPDATED_AT': 'Date Updated',
    'LNG_SORT_CRITERIA_VISUAL_ID': 'ID',
    'LNG_SIDE_FILTERS_SORT_BY_ASC_PLACEHOLDER': 'Ascending',
    'LNG_SIDE_FILTERS_SORT_BY_DESC_PLACEHOLDER': 'Descending',


    //caseSingleScreen
    'LNG_CASE_SINGLE_SCREEN_TITLE': 'Cases',
    'LNG_CASE_SINGLE_SCREEN_PERSONAL_TAB': 'Personal',
    'LNG_CASE_SINGLE_SCREEN_ADDRESS_TAB': 'Address',
    'LNG_CASE_SINGLE_SCREEN_EPIDEMIOLOGY_TAB': 'Epidemiology',
    'LNG_CASE_SINGLE_SCREEN_INVESTIGATION_TAB': 'Investigation',

    'LNG_CASE_SINGLE_SCREEN_ADD_NEW_CASE_TITLE_LABEL': 'Add case',
    'LNG_CASE_SINGLE_SCREEN_DELETE_CASE_ACTION': 'Delete case',

    'LNG_DATE_RANGE_ADD_NEW_DATE_MESSAGE': 'Add date range',
    'LNG_DATE_RANGE_ADD_ANOTHER_DATE_MESSAGE': 'Add another date range',
    'LNG_ISOLATION_ADD_NEW_ISOLATION_MESSAGE': 'Add isolation date range',
    'LNG_ISOLATION_ADD_ANOTHER_ISOLATION_MESSAGE': 'Add another isolation date range',
    'LNG_DOCUMENT_ADD_NEW_DOCUMENT_MESSAGE': 'Add document',
    'LNG_DOCUMENT_ADD_ANOTHER_DOCUMENT_MESSAGE': 'Add another document',
    'LNG_PAGE_LIST_CONTACTS_OF_CONTACTS_ACTION_DELETE_CONTACT_OF_CONTACT': 'Delete contact of contact',

    'LNG_PAGE_LIST_CASES_ACTION_DELETE_CASE': 'Delete case',

    'LNG_CASE_FIELD_LABEL_FIRST_NAME': 'First name',
    'LNG_CASE_FIELD_LABEL_MIDDLE_NAME': 'Middle name',
    'LNG_CASE_FIELD_LABEL_LAST_NAME': 'Last name',
    'LNG_CASE_FIELD_LABEL_GENDER': 'Gender',
    'LNG_CASE_FIELD_LABEL_PHONE_NUMBER': 'Phone number',
    'LNG_CASE_FIELD_LABEL_OCCUPATION': 'Occupation',
    'LNG_CASE_FIELD_LABEL_DOB': 'Date of birth',
    'LNG_CASE_FIELD_LABEL_AGE': 'Age',
    'LNG_CASE_FIELD_LABEL_RISK_LEVEL': 'Risk level',
    'LNG_CASE_FIELD_LABEL_DATE_OF_REPORTING': 'Date of reporting',
    'LNG_CASE_FIELD_LABEL_IS_DATE_OF_REPORTING_APPROXIMATE': 'Date of reporting approximate',
    'LNG_CASE_FIELD_LABEL_TRANSFER_REFUSED': 'Refused transfer to treatment unit',
    'LNG_CASE_FIELD_LABEL_RISK_REASON': 'Risk reason',
    'LNG_CASE_FIELD_LABEL_CASE_ID': 'Case ID',
    'LNG_MOBILE_CASE_FIELD_LABEL_PREGNANCY_STATUS': 'Pregnancy status',

    'LNG_PAGE_MODIFY_EVENT_TAB_DETAILS_TITLE': 'Details',
    'LNG_PAGE_MODIFY_EVENT_TAB_ADDRESS_TITLE': 'Address',

    'LNG_PAGE_LIST_EVENTS_ACTION_DELETE_EVENT': 'Delete event',
    //TODO: Add translations to API
    'LNG_EVENT_SINGLE_SCREEN_ADD_NEW_EVENT_TITLE_LABEL': 'Add event',
    'LNG_CASE_LIST_SCREEN_NO_EVENTS': 'There are no events to display',

    'LNG_CASE_FIELD_LABEL_DOCUMENT_TYPE': 'Document Type',
    'LNG_CASE_FIELD_LABEL_DOCUMENT_NUMBER': 'Document number',
    'LNG_PAGE_LIST_EVENTS_TITLE': 'Events',
    'LNG_LOCATION_FIELD_LABEL_NAME': 'Name',
    'LNG_EVENT_FIELD_LABEL_NAME': 'Name',
    'LNG_EVENT_FIELD_LABEL_DATE' : 'Date',
    'LNG_EVENT_FIELD_LABEL_DATE_OF_REPORTING': 'Date of reporting',
    'LNG_EVENT_FIELD_LABEL_DATE_OF_REPORTING_APPROXIMATE': 'Date of reporting approximate',
    'LNG_EVENT_FIELD_LABEL_DESCRIPTION': 'Description',
    'LNG_EVENT_FIELD_LABEL_RESPONSIBLE_USER_ID': 'Assigned User',
    'LNG_EVENT_FIELD_LABEL_EVENT_ID': 'Event ID',

    'LNG_CASE_FIELD_LABEL_CLASSIFICATION': 'Classification',
    'LNG_CASE_FIELD_LABEL_DATE_OF_ONSET': 'Date of onset',
    'LNG_CASE_FIELD_LABEL_IS_DATE_OF_ONSET_APPROXIMATE': 'Date of onset approximate',
    'LNG_CASE_FIELD_LABEL_DATE_BECOME_CASE': 'Date of becoming case',
    'LNG_CASE_FIELD_LABEL_DATE_OF_INFECTION': 'Date of infection',
    'LNG_CASE_FIELD_LABEL_OUTCOME': 'Outcome',
    'LNG_CASE_FIELD_LABEL_DATE_OF_OUTCOME': 'Date of outcome',
    'LNG_CASE_FIELD_LABEL_DECEASED': 'Deceased',
    'LNG_CASE_FIELD_LABEL_SAFETY_BURIAL': 'Was Burial Safety Performed?',
    'LNG_CASE_FIELD_LABEL_DATE_OF_DECEASE': 'Date of decease',
    'LNG_CASE_FIELD_LABEL_PLACE_OF_BURIAL': 'Place of burial',
    'LNG_CASE_FIELD_LABEL_BURIAL_PLACE_NAME': 'Burial Place Name',
    'LNG_CASE_FIELD_LABEL_DATE_RANGE_CENTER_NAME': 'Center name',

    'LNG_CONTACT_FIELD_LABEL_DAY_OF_FOLLOWUP': 'Day of follow-up',

    'LNG_DATE_FIELD_LABEL_FROM': 'From',
    'LNG_DATE_FIELD_LABEL_TO': 'To',
    'LNG_DATE_FIELD_LABEL_HOSPITAL_NAME': 'Hospital Name',
    'LNG_DATE_FIELD_LABEL_CENTER_NAME': 'Center Name',
    'LNG_DATE_FIELD_LABEL_LOCATION': 'Location',
    'LNG_DATE_FIELD_LABEL_COMMENTS': 'Comments',


    //contactSingleScreen
    'LNG_CONTACT_SINGLE_SCREEN_TITLE': 'Contacts',
    'LNG_CONTACT_SINGLE_SCREEN_PERSONAL_TAB': 'Personal',
    'LNG_CONTACT_SINGLE_SCREEN_ADDRESS_TAB': 'Address',
    'LNG_CONTACT_SINGLE_SCREEN_EXPOSURE_TAB': 'Exposures',
    'LNG_CONTACT_SINGLE_SCREEN_CALENDAR_TAB': 'Calendar',

    'LNG_CONTACT_SINGLE_SCREEN_ADD_NEW_CONTACT_TITLE_LABEL': 'Add contact',
    'LNG_CONTACT_SINGLE_SCREEN_DECEASED_CONTACT_ACTION': 'Deceased',
    'LNG_CONTACT_SINGLE_SCREEN_DELETE_CONTACT_ACTION': 'Delete contact',

    'LNG_ADDRESS_ADD_NEW_ADDRESS_MESSAGE': 'Add address',
    'LNG_ADDRESS_ADD_ANOTHER_ADDRESS_MESSAGE': 'Add another address',
    'LNG_EXPOSURE_ADD_NEW_EXPOSURE_MESSAGE': 'Add exposure',

    'LNG_CONTACT_FIELD_LABEL_MIDDLE_NAME': 'Middle name',
    'LNG_CONTACT_FIELD_LABEL_GENDER': 'Gender',
    'LNG_CONTACT_FIELD_LABEL_PHONE_NUMBER': 'Phone number',
    'LNG_CONTACT_FIELD_LABEL_OCCUPATION': 'Occupation',
    'LNG_CONTACT_FIELD_LABEL_DATE_OF_REPORTING': 'Date of reporting',
    'LNG_CONTACT_FIELD_LABEL_IS_DATE_OF_REPORTING_APPROXIMATE': 'Date of reporting approximate',
    'LNG_CONTACT_FIELD_LABEL_RISK_LEVEL': 'Risk level',
    'LNG_CONTACT_FIELD_LABEL_RISK_REASON': 'Reason',
    'LNG_CONTACT_FIELD_LABEL_CONTACT_ID': 'Contact ID',

    'LNG_CONTACT_FIELD_LABEL_FOLLOW_UP_TEAM_ID': 'Follow-up assigned team',
    'LNG_CONTACT_FIELD_LABEL_FOLLOW_UP_STATUS': 'Follow-up final status',

    // case fields (fallbacks until the tokens are downloaded by a full sync)
    'LNG_CASE_FIELD_LABEL_RESPONSIBLE_USER_ID': 'Assigned user',
    'LNG_CASE_FIELD_LABEL_INVESTIGATION_STATUS': 'Case investigation status',
    'LNG_CASE_FIELD_LABEL_DATE_INVESTIGATION_COMPLETED': 'Date of investigation completed',
    'LNG_CASE_FIELD_LABEL_FOLLOW_UP_TEAM_ID': 'Follow-up assigned team',

    'LNG_API_ERROR_CODE_INVALID_VISUAL_ID_MASK': 'Invalid ID (accepted: {{mask}})',

    'LNG_ENTITY_FIELD_LABEL_VACCINE': 'Vaccine',
    'LNG_ENTITY_FIELD_LABEL_VACCINE_STATUS': 'Vaccine status',
    'LNG_CONTACT_FIELD_LABEL_PREGNANCY_STATUS': 'Pregnancy status',


    //exposureScreen
    'LNG_RELATIONSHIP_SCREEN_EDIT_EXPOSURE_TITLE': 'Edit exposure',
    'LNG_RELATIONSHIP_SCREEN_ADD_EXPOSURE_TITLE': 'Add exposure',

    'LNG_RELATIONSHIP_LABEL_CHOOSE_CASE_OR_EVENT': 'Person',
    'LNG_RELATIONSHIP_LABEL_DATE_OF_LAST_CONTACT': 'Date of last contact',
    'LNG_RELATIONSHIP_FIELD_LABEL_DATE_OF_FIRST_CONTACT': 'Date of first contact',
    'LNG_RELATIONSHIP_LABEL_IS_CONTACT_DATE_ESTIMATED': 'Is contact date estimated?',
    'LNG_RELATIONSHIP_LABEL_CERTAINTY_LEVEL': 'Certainty level',
    'LNG_RELATIONSHIP_LABEL_EXPOSURE_TYPE': 'Exposure type',
    'LNG_RELATIONSHIP_LABEL_EXPOSURE_FREQUENCY': 'Exposure frequency',
    'LNG_RELATIONSHIP_LABEL_EXPOSURE_DURATION': 'Exposure duration',
    'LNG_RELATIONSHIP_LABEL_RELATION': 'Relation',
    'LNG_RELATIONSHIP_LABEL_RELATIONSHIPS': 'Relationships',
    'LNG_RELATIONSHIP_LABEL_CLUSTER': 'Cluster',
    'LNG_RELATIONSHIP_LABEL_COMMENT': 'Comment',


    //followUpsSingleScreen
    'LNG_FOLLOW_UPS_SINGLE_SCREEN_TITLE': 'Follow-ups',
    'LNG_FOLLOW_UPS_SINGLE_SCREEN_DETAILS_TAB': 'Details',
    'LNG_FOLLOW_UPS_SINGLE_SCREEN_QUESTIONNAIRE_TAB': 'Questionnaire',

    'LNG_FOLLOW_UPS_SINGLE_SCREEN_ACTION_MISSING': 'Missing',
    'LNG_FOLLOW_UPS_SINGLE_SCREEN_ACTION_DELETE': 'Delete follow-up',
    'LNG_FOLLOW_UPS_SINGLE_SCREEN_ACTION_DECEASE': 'Deceased',

    'LNG_FOLLOW_UPS_SINGLE_SCREEN_ACTION_EDIT_CONTACT': 'Edit contact',

    'LNG_PAGE_LIST_CONTACTS_ACTION_VIEW_CONTACT': 'View contact',

    'LNG_DIALOG_ALERT_MESSAGE_ARE_YOU_SURE_YOU_WANT_TO_DELETE_THIS_FOLLOW_UP': 'Are you sure you want to delete this follow-up?',

    'LNG_FOLLOW_UP_FIELD_LABEL_DATE': 'Date',
    'LNG_FOLLOW_UP_FIELD_LABEL_STATUS_ID': 'Status',
    'LNG_FOLLOW_UP_FIELD_LABEL_TARGETED': 'Targeted',
    'LNG_FOLLOW_UP_FIELD_LABEL_TEAM': 'Team',


    //casesScreen
    'LNG_CASE_LIST_SCREEN_TITLE': 'Cases',
    'LNG_CASE_LIST_SCREEN_VIEW_BUTTON': 'View',
    'LNG_CASE_LIST_SCREEN_ADD_CONTACT_BUTTON': 'Add contact',
    'LNG_CASE_LIST_SCREEN_NO_CASES': 'There are no cases to display',
    'LNG_CASE_LIST_SCREEN_SEE_CONTACTS': 'Contacts',

    //usersScreen
    'LNG_USER_LIST_SCREEN_TITLE': 'Users',
    'LNG_USER_LIST_SCREEN_PHONE_BUTTON': 'Call',
    'LNG_USER_LIST_SCREEN_NO_USERS': 'There are no users to display',
    'LNG_USER_FIELD_LABEL_PRIMARY_TELEPHONE': 'Primary telephone',
    'LNG_USER_FIELD_LABEL_INSTITUTION_NAME': 'Institution name',

    //contactsScreen
    'LNG_CONTACT_LIST_SCREEN_TITLE': 'Contacts',
    'LNG_CONTACT_LIST_SCREEN_ADD_FOLLOW_UP_BUTTON': 'Add follow-up',
    'LNG_CONTACT_LIST_SCREEN_EDIT_BUTTON': 'Edit',
    'LNG_CONTACT_LIST_SCREEN_NO_CONTACTS': 'There are no contacts to display',


    //followUpsScreen
    'LNG_FOLLOW_UPS_LIST_SCREEN_TITLE': 'Follow-ups',
    'LNG_FOLLOW_UPS_LIST_SCREEN_NO_FOLLOW_UPS_MESSAGE': 'There are no follow-ups to display',
    'LNG_FOLLOW_UPS_LIST_SCREEN_ADD_EXPOSURE_BUTTON': 'Add exposure',

    'LNG_PAGE_LIST_USAGE_LOCATIONS_TYPE_LABEL_FOLLOW_UP': 'Follow-up',
    'LNG_PAGE_LIST_DUPLICATE_RECORDS_LABEL_MISSING': 'Missing',
    'LNG_MESSAGE_EXPOSED_TO_LIST_ITEM': 'Exposed to',

    //not used
    'Generate for current day': 'Generate for current day',
    'Generate for 1 day': 'Generate for 1 day',


    //missedFollowUpListItemLabels
    'Missed': 'Missed',
    'Last follow-up': 'Last follow-up',
    'Next follow-up': 'Next follow-up',

    // followUpAgenda
    'LNG_FOLLOW_UP_AGENDA_FOLLOW_UP': 'Follow-up',
    'LNG_FOLLOW_UP_AGENDA_FOLLOW_UP_STATUS': 'Status',
    'LNG_FOLLOW_UP_AGENDA_FOLLOW_UP_QUESTIONNAIRE': 'Questionnaire',
    'LNG_FOLLOW_UP_AGENDA_FOLLOW_UP_ADDRESS': 'Address',

    'LNG_PAGE_LIST_CONTACTS_ACTION_ADD_CONTACT_OF_CONTACT': 'Add contact of contact',

    //followUpsScreenStatusFilterValues
    'LNG_FOLLOW_UPS_DROP_DOWN_FILTER_STATUS_LABEL_ALL': 'All',
    'LNG_REFERENCE_DATA_CONTACT_DAILY_FOLLOW_UP_STATUS_TYPE_NOT_PERFORMED': 'Not Performed',
    'LNG_REFERENCE_DATA_CONTACT_DAILY_FOLLOW_UP_STATUS_TYPE_NOT_ATTEMPTED': 'Not Attempted',
    'LNG_REFERENCE_DATA_CONTACT_DAILY_FOLLOW_UP_STATUS_TYPE_MISSED': 'Missed',

    'LNG_DIAL_NUMBER_DESCRIPTION': 'Are you sure you want to dial this number?',

    'LNG_LAB_RESULTS_FILTER_TITLE': 'Lab results filters',

    //alertMessages
    // alert general
    'LNG_DIALOG_CONFIRM_BUTTON_OK': 'Ok',
    'LNG_DIALOG_CONFIRM_BUTTON_YES': 'Yes',
    'LNG_DIALOG_CONFIRM_BUTTON_CANCEL': 'Cancel',
    'LNG_DIALOG_ALERT_TITLE_LABEL': 'Alert',
    'LNG_DIALOG_VALIDATION_ERROR_TITLE_LABEL': 'Validation error',
    'LNG_DIALOG_WARNING_TITLE_LABEL': 'Warning',
    'LNG_DIALOG_SAVE_ANYWAY_LABEL': 'Save anyway',

    //not used with translation
    'Invalid credentials': 'Invalid credentials',
    'Invalid email address': 'Invalid email address',
    'Please make sure you have entered a valid email address': 'Please make sure you have entered a valid email address',
    'No person exists with this information': 'No person exists with this information',
    'QR code is not valid': 'QR code is not valid',
    'LNG_ALERT_MESSAGE_CHECK_FOR_DUPLICATES_REQUST_FAIL': 'Something went wrong with the database request',

    // cases
    'LNG_DIALOG_ALERT_MESSAGE_ARE_YOU_SURE_YOU_WANT_TO_DELETE_THIS_CASE': 'Are you sure you want to delete this case?',
    'LNG_DIALOG_ALERT_MESSAGE_ARE_YOU_SURE_YOU_WANT_TO_DISCARD_ALL_CHANGES': 'Are you sure you want to discard all changes?',

    // contacts
    'LNG_DIALOG_ALERT_MESSAGE_CANNOT_DELETE_CONTACT_LAST_EXPOSURE': 'Cannot delete the contact last exposure',
    'LNG_DIALOG_ALERT_MESSAGE_ARE_YOU_SURE_YOU_WANT_TO_DELETE_THIS_EXPOSURE': 'The exposure will be removed from the database. Are you sure you want to delete this exposure?',

    'LNG_DIALOG_ALERT_MESSAGE_DATE_OF_ISOLATION_SHOULD_NOT_BE_BEFORE_DATE_OF_ONSET': 'The date of isolation should not be before date of onset',
    'LNG_DIALOG_ALERT_MESSAGE_DATE_OF_OUTCOME_SHOULD_NOT_BE_BEFORE_DATE_OF_ONSET': 'The date of outcome should not be before date of onset',
    'LNG_DIALOG_ALERT_MESSAGE_NUMBER_OF_MONTHS_MUST_BE_BETWEEN_MESSAGE': 'Number of months must be between 0 and 11',
    'LNG_DIALOG_ALERT_MESSAGE_NUMBER_OF_YEARS_MUST_BE_BETWEEN_MESSAGE': 'Number of years must be between 0 and 150',
    'LNG_DIALOG_ALERT_MESSAGE_COMPLETE_ALL_MISSING_REQUIRED_FIELDS': 'Some of the required fields are missing. Please make sure you have completed them',
    'LNG_DIALOG_ALERT_MESSAGE_COMPLETE_ALL_MISSING_RELATIONSHIPS': 'You have not added any relationships. Please add at least one',
    'LNG_DIALOG_ALERT_MESSAGE_COMPLETE_ALL_MISSING_FIELDS': 'Missing fields',
    //TODO add to backend
    'LNG_DIALOG_ALERT_MESSAGE_ANSWER_DATE_MISSING': 'Answer date missing for question answer',
    'LNG_DIALOG_ALERT_MESSAGE_THERE_WAS_AN_ISSUE_GETTING_YOUR_LOCATION': 'There was an issue with getting your location',
    'LNG_DIALOG_ALERT_MESSAGE_MAKE_SURE_YOU_COMPLETE_ALL_FIELDS': 'Please make sure you have completed the fields',
    'LNG_DIALOG_ALERT_MESSAGE_ERROR_OCCURED_WHILE_GETTING_CONTACTS': 'An error occurred while getting contacts',

    'LNG_CONTACT_OF_CONTACT_FIELD_LABEL_VISUAL_ID_DESCRIPTION': "The ID should match the pattern defined for this outbreak: {{mask}}",

    //TODO add to backend
    "LNG_MOBILE_DIALOG_ALERT_MESSAGE_INVALID_EMAIL_ADDRESSES": "Invalid email addresses",

    // mapsPopup
    'LNG_DIALOG_ALERT_MESSAGE_SELECT_MAPS_APP_THAT_YOU_WOULD_LIKE_TO_USER': 'Select the maps application that you would like to use',

    // address
    'LNG_DIALOG_ALERT_MESSAGE_PLEASE_ADD_THE_PLACE_OF_RESIDENCE_ADDRESS': 'Please add the place of residence address',
    'LNG_DIALOG_ALERT_MESSAGE_CONTACT_WITH_DUPLICATE_NAME': 'A contact with this first and last name already exists',
    'LNG_DIALOG_ALERT_MESSAGE_CASE_WITH_DUPLICATE_NAME': 'A case with this first and last name already exists',
    'LNG_DIALOG_ALERT_MESSAGE_ADD_AT_LEAST_ONE_ADDRESS_WITH_ALL_REQUERED_FIELDS_COMPLETED': 'Please add at least one address with all the required fields completed',

    // Delete
    'LNG_DIALOG_ALERT_MESSAGE_ARE_YOU_SURE_YOU_WANT_TO_DELETE_THIS_DOCUMENT': 'Are you sure you want to delete this document?',
    'LNG_DIALOG_ALERT_MESSAGE_ARE_YOU_SURE_YOU_WANT_TO_DELETE_THIS_ADDRESS': 'Are you sure you want to delete this address?',
    'LNG_DIALOG_ALERT_MESSAGE_ARE_YOU_SURE_YOU_WANT_TO_DELETE_THIS_DATE_RANGE': 'Are you sure you want to delete this date range?',
    'LNG_DIALOG_CONFIRM_DELETE_VACCINE': 'Are you sure you want to delete this vaccine?',

    'LNG_DIALOG_ALERT_MESSAGE_ARE_YOU_SURE_YOU_WANT_TO_DELETE_THIS_ANSWER': 'Are you sure you want to delete this answer?',
    //TODO add to backend
    'LNG_DIALOG_ALERT_MESSAGE_ARE_YOU_SURE_YOU_WANT_TO_COPY_THIS_ANSWER_DATE': 'Are you sure you want to copy this date to all empty date fields ?',
    'LNG_DIALOG_ALERT_MESSAGE_ARE_YOU_SURE_YOU_WANT_TO_EXIT_THE_APP': 'Are you sure you want to exit the application?',

    'LNG_DIALOG_ALERT_MESSAGE_DO_YOU_WANT_TO_REPLACE_CURRENT_COORDINATES_WITH_LOCATION_VALUES': "Do you want to replace current coordinates with location's values?",
    'LNG_DIALOG_ALERT_MESSAGE_ADD_PERSON': 'Would you like to add a new person for this id?',

    'LNG_DIALOG_ALERT_MESSAGE_ARE_YOU_SURE_YOU_WANT_TO_COPY_THE_ADDRESS_FROM_THE_PARENT_ENTITY': 'Are you sure you want to copy the address from the parent entity?',


    // TODO add to backend permissions
    'LNG_MOBILE_DIALOG_ALERT_MESSAGE_PERMISSION': `You don't have permissions for the following operation: `,
    'LNG_MOBILE_DIALOG_MULTIPLE_CURRENT_ADDRESSES': 'You cannot add multiple current addresses.',

    //loadingScreenMessages
    'LNG_LOADING_SCREEN_MESSAGE': 'Loading...',


    //generalButtons
    'LNG_COMMON_BUTTON_NEXT': 'Next',
    'LNG_COMMON_BUTTON_BACK': 'Back',
    'LNG_COMMON_BUTTON_CANCEL': 'Cancel',
    'LNG_COMMON_BUTTON_EDIT': 'Edit',


    //generalLabels
    'LNG_MOBILE_LAYOUT_LIST_DEFAULT_FILTER_PLACEHOLDER': 'More Filters',

    'LNG_COMMON_BUTTON_LABEL_APPLY_FILTERS': 'Apply filters',
    'LNG_COMMON_BUTTON_LABEL_RESET_FILTERS': 'Reset',
    'LNG_COMMON_LABEL_YES': 'Yes',
    'LNG_COMMON_LABEL_NO': 'No',
    'LNG_COMMON_LABEL_TODAY': 'Today',
    'LNG_SEARCH_LOCATIONS_AUTO_COMPLETE_TYPE_TO_SEARCH_TEXT': 'Type to search',

    //take just first letter
    'LNG_COMMON_LABEL_QUESTION': 'Question',

    'LNG_DROPDOWN_NONE_OPTION': 'None',

    //questionCardLabels
    'LNG_QUESTIONNAIRE_LABEL_WRITE_ANSWER': 'Write answer',
    'LNG_QUESTIONNAIRE_LABEL_SELECT_DATE': 'Select date',
    'LNG_QUESTIONNAIRE_LABEL_SELECT_ANSWER': 'Select answer',
    // TODO add to backend
    'LNG_QUESTIONNAIRE_LABEL_ADDITIONAL_QUESTIONS': 'Additional Questions',


    //firstConfigScreen
    'Welcome': 'Welcome',
    'Choose one of the options below to sync with your HUB:': 'Choose one of the options below to sync with your HUB:',
    'Scan QR Code': 'Scan QR Code',
    'Config HUB Manually': 'Config HUB Manually',


    //qrScanScreen
    'LNG_SCAN_QR_CODE_SCREEN_TITLE': 'Scan QR code',


    //manualConfigScreen
    'HUB configuration': 'HUB configuration',
    'HUB Name': 'HUB Name',
    'HUB URL': 'HUB URL',
    'Client ID': 'Client ID',
    'Client secret': 'Client secret',
    'Save HUB configuration': 'Save HUB configuration',
    'Encrypted connection': 'Encrypted connection',


    //loginScreen
    // 'Welcome': 'Welcome',
    'Email': 'Email',
    'Password': 'Password',
    'LOGIN': 'LOGIN',


    //addressFieldLabels
    'LNG_ADDRESS_FIELD_LABEL_MOBILE_NAME': 'Type',
    'LNG_ADDRESS_FIELD_LABEL_DATE': 'Date',
    'LNG_ADDRESS_FIELD_LABEL_LOCATION': 'Area',
    'LNG_ADDRESS_FIELD_LABEL_ADDRESS_CITY': 'City',
    'LNG_ADDRESS_FIELD_LABEL_ZIP': 'Zip',
    'LNG_ADDRESS_FIELD_LABEL_ADDRESS': 'Address',
    'LNG_ADDRESS_FIELD_LABEL_LONGITUDE': 'Longitude',
    'LNG_ADDRESS_FIELD_LABEL_LATITUDE': 'Latitude',
    'LNG_COMMON_BUTTON_DELETE': 'Delete',
    'LNG_ADDRESS_FIELD_LABEL_COPY_ADDRESS': 'Copy case address',
    'LNG_ADDRESS_FIELD_LABEL_COPY_ADDRESS_EVENT': 'Copy event address',
    'LNG_ADDRESS_FIELD_LABEL_COPY_ADDRESS_CONTACT': 'Copy contact address',
    'LNG_ADDRESS_FIELD_LABEL_IS_THE_PERSON_NEXT_TO_YOU': 'Capture coordinates',


    //personTypes
    'LNG_REFERENCE_DATA_CATEGORY_PERSON_TYPE_CASE': 'Case',
    'LNG_REFERENCE_DATA_CATEGORY_PERSON_TYPE_CONTACT': 'Contact',
    'LNG_REFERENCE_DATA_CATEGORY_PERSON_TYPE_EVENT': 'Event',


    //userResidenceAddress
    'LNG_REFERENCE_DATA_CATEGORY_ADDRESS_TYPE_USUAL_PLACE_OF_RESIDENCE': 'Current Address',
    'LNG_REFERENCE_DATA_CATEGORY_ADDRESS_TYPE_PREVIOUS_USUAL_PLACE_OF_RESIDENCE': 'Previous Address',


    //contactFollowUpStatuses
    'LNG_REFERENCE_DATA_CONTACT_FINAL_FOLLOW_UP_STATUS_TYPE_UNDER_FOLLOW_UP': 'Under Follow-up',
    'LNG_REFERENCE_DATA_CONTACT_FINAL_FOLLOW_UP_STATUS_TYPE_FOLLOW_UP_COMPLETED': 'Follow-up Completed',
    'LNG_REFERENCE_DATA_CONTACT_FINAL_FOLLOW_UP_STATUS_TYPE_LOST_TO_FOLLOW_UP': 'Lost To Follow-up',
    'LNG_MOBILE_CONTACT_FIELD_LABEL_FOLLOW_UP_STATUS_DESCRIPTION': 'Follow-up final status',

    //followUpStatuses
    'LNG_REFERENCE_DATA_CONTACT_DAILY_FOLLOW_UP_STATUS_TYPE_SEEN_OK': 'Seen Ok',
    'LNG_REFERENCE_DATA_CONTACT_DAILY_FOLLOW_UP_STATUS_TYPE_SEEN_NOT_OK': 'Seen Not Ok',


    //localTranslationTokens
    'LNG_REFERENCE_DATA_CATEGORY_GENDER_MALE': 'Male',
    'LNG_REFERENCE_DATA_CATEGORY_GENDER_FEMALE': 'Female',


    //TextSwitchSelectorAgeOrDobValues
    'LNG_CONTACT_FIELD_LABEL_AGE': 'Age',
    'LNG_CONTACT_FIELD_LABEL_DATE_OF_BIRTH': 'Date of birth',


    //ageUnitOfMeasureDropDown
    'LNG_AGE_FIELD_LABEL_YEARS': 'Years',
    'LNG_AGE_FIELD_LABEL_MONTHS': 'Months',


    //dropDownLabels
    'LNG_QUESTIONNAIRE_LABEL_SELECT_ANSWERS': 'Select answers',
    'LNG_MULTIPLE_ANSWERS_NUMBER_OF_ANSWERS_SELECTED_END': 'answer(s)',
    'LNG_MULTIPLE_ANSWERS_NUMBER_OF_ANSWERS_SELECTED_START': 'Selected',


    //dropDownSectionedLabels
    'LNG_ADD_ADDRESS_TAB_ADD_LOCATION_MESSAGE': 'Choose location',
    'LNG_LOCATIONS_DROP_DOWN_SECTIONED_TITLE': 'Search regions',
    'LNG_NO_LOCATIONS_AVAILABLE_MESSAGE': 'There were no elements found',


    //hubConfigScreen
    'LNG_HUB_CONFIGURATION_SCREEN_TITLE': 'HUB configuration',
    'LNG_HUB_CONFIGURATION_SCREEN_CURRENT_HUB_CONFIG': 'Your current hub configuration is:',
    'LNG_HUB_CONFIGURATION_SCREEN_CURRENT_CONFIG_NAME': 'Name',
    'LNG_HUB_CONFIGURATION_SCREEN_CURRENT_CONFIG_URL': 'URL',
    'LNG_HUB_CONFIGURATION_SCREEN_CURRENT_CONFIG_CLIENT_ID': 'Client ID',
    'LNG_HUB_CONFIGURATION_SCREEN_CURRENT_CONFIG_CLIENT_SECRET': 'Client secret',
    'LNG_HUB_CONFIGURATION_SCREEN_LAST_SYNC_DATE': 'Last sync date',
    'LNG_HUB_CONFIGURATION_SCREEN_SCAN_QR_CODE_BUTTON': 'Scan QR Code',
    'LNG_COMMON_BUTTON_SAVE': 'Save',
    'LNG_HUB_CONFIGURATION_SCREEN_WANT_TO_CONNECT_TO_DIFFERENT_COMPUTER_LABEL': 'Do you want to connect to a different computer?',
    'LNG_HUB_CONFIGURATION_SCREEN_ADD_HUB_BUTTON': 'Add HUB',
    'LNG_HUB_CONFIGURATION_SCREEN_OTHER_HUB_CONFIGURATIONS_LABEL': 'Other hub configurations',
    'LNG_HUB_CONFIGURATION_SCREEN_MAKE_ACTIVE_ACTION': 'Make Active',
    // TODO add to backend translation
    'LNG_HUB_CONFIGURATION_SCREEN_DELETE_HUB': 'Delete Hub',
    'LNG_HUB_CONFIGURATION_SCREEN_CONFIRM_DELETE_HUB': "Are you sure you want to delete the hub?",
    "LNG_HUB_CONFIGURATION_SCREEN_REPLACEMENT_HUBS": "Replacement Hubs",
    "LNG_HUB_CONFIGURATION_SCREEN_REPLACEMENT_HUBS_LABEL": "Please select the Hub that you would like to switch to",
    'LNG_HUB_CONFIGURATION_SCREEN_DELETE_HUB_SYNC_DATA': "There is data that has not been sent to the server and will be lost. Please synchronize your data first, then try to delete the hub again.",
    // Errors
    'LNG_HUB_CONFIGURATION_SCREEN_ERROR_SET_ACTIVE_HUB': 'Error set active HUB',
    'LNG_HUB_CONFIGURATION_SCREEN_ERROR_OCCURED_WHILE_SETTING_ACTIVE_HUB': 'An error occurred while setting the new active HUB',

    'LNG_HUB_CONFIGURATION_SCREEN_ERROR_SAVE_CURRENT_HUB': 'Error save current HUB',
    'LNG_HUB_CONFIGURATION_SCREEN_ERROR_WHILE_SAVING_THE_UPDATE_HUB_INFO': 'An error occurred while saving the update HUB info',

    'LNG_HUB_CONFIGURATION_SCREEN_ERROR_GET_HUBS': 'Error get HUBs',
    'LNG_HUB_CONFIGURATION_SCREEN_ERROR_WHILE_GETTING_THE_OTHER_HUBS_CONFIG': 'An error occurred while getting the other HUBS configurations',

    'LNG_HUB_CONFIGURATION_SCREEN_ERROR_GET_CURRENT_HUB': 'Error get current HUB',
    'LNG_HUB_CONFIGURATION_SCREEN_ERROR_WHILE_GETTING_CURRENT_HUB_CONFIG': 'An error occurred while getting current HUB configuration',

    'LNG_HUB_CONFIGURATION_SCREEN_ERROR_GET_LAST_SYNC_DATE': 'Error get last sync date',
    'LNG_HUB_CONFIGURATION_SCREEN_ERROR_WHILE_GETTING_CURRENT_HUBS_LAST_SYNC_DATE': "An error occurred while getting current HUB's last sync date",

    'LNG_HUB_CONFIGURATION_SCREEN_ERROR_YOU_HAVE_UNSAVED_DATA_SURE_LEAVE_PAGE': 'You have unsaved data. Are you sure you want to leave this page and lose all changes?',

    // Success saving database
    'LNG_HUB_CONFIGURATION_SCREEN_SUCCESS_UPDATING_HUB': '',
    'LNG_HUB_CONFIGURATION_SCREEN_HUB_CREDENTIALS_SUCCESS_UPDATED': 'HUB credentials were successfully updated',

    'LNG_HUB_CONFIGURATION_SCREEN_SUCCES_SET_HUB_AS_ACTIVE_AND_YOU_WILL_BE_LOGGED_OUT_MESSAGE': 'The HUB was successfully made as active. You will be logged out and can log in with the credentials for the new HUB configuration',

    'LNG_DROP_DOWN_SECTIONED_NONE_SELECTED': 'None Selected',
    'LNG_DROP_DOWN_SECTIONED_SELECTED': 'Items',


    // Previous answers screen
    'LNG_QUESTIONNAIRE_LABEL_ADD_ANSWER': 'Add Answer',
    'LNG_QUESTIONNAIRE_LABEL_PREVIOUS_ANSWERS': 'Prev Answers',

    'LNG_FOLLOW_UP_AGENDA_NO_FOLLOW_UPS_FOR_DATE': 'No follow-ups to show for this day',

    'LNG_PERSON_LIST_ITEM_DAY_OF_FOLLOW_UP': 'Day of follow-up: ',


    // LanguageModalComponent
    'LNG_MOBILE_LANGUAGE_MODAL_COMPONENT_INFO_MESSAGE': 'Please select the packs that you want to download. \nClicking download means that a new sync will start so please make sure that you are connected to the internet before proceeding.',
    'LNG_MOBILE_LANGUAGE_MODAL_COMPONENT_DOWNLOAD_BUTTON': 'Download language packs',
    'LNG_MOBILE_LANGUAGE_MODAL_COMPONENT_ALERT_NO_LANGUAGE': 'Please select at least one language before proceeding to download',

    'LNG_CONTACT_OF_CONTACT_LIST_SCREEN_TITLE': 'Contacts of contacts',
    'LNG_CONTACT_OF_CONTACT_LIST_SCREEN_NO_CONTACTS': 'There are no contacts of contacts to display',
};
