// Info: Dependency Manager. Configration Loader.
"use strict";

/****************** Notes *********************
* Loads dependencies in Lib Object

* Next Note
***********************************************/

// Module outputs
var Lib = {};

/////////////////////////// Module-Loader START ////////////////////////////////

/********************************************************************
  Load dependencies and configurations

  @param {Set} shared_libs - Reference to libraries already loaded in memory by other modules
  @param {Set} config_app - Custom configuration in key-value pairs

  @return nothing
  *********************************************************************/
const loader = function (shared_libs, config_app) {
	//////////////////////////////Configration START////////////////////////////

	// Set Configration for Debug Library
	const config_debug = {
		NO_CASUAL_LOGGING: config_app["NO_CASUAL_LOGGING"],
		NO_ERROR_LOGGING: config_app["NO_ERROR_LOGGING"],
		NO_TIME_AUDITING: config_app["NO_TIME_AUDITING"],
	};

	// Set Configration for Google geo
	const config_geo_google = {
		GOOGLE_API_KEY: config_app["GOOGLE_API_KEY"],
	};

	// Set Configrations
	const http_config = {
		TIMEOUT: 120000, // small value shoud cause timeout
		TIMEOUT: 120000, // In milliseconds (3 second). 0 means no timeout
		USER_AGENT: "Test App 1.0", // Not used by browser
	};

	// Set Configration for Money library
	const config_money = {}; //TODO

	// Set Configration for Org Module

	const config_feedback = {
		// Api urns
		API_URN_GET_FEEDBACK_LIST_ADMIN: "feedback-table-data",
		API_URN_DELETE_FEEDBACK_ADMIN: "feedback-destroy",
		API_URN_GET_FEEDBACK_DETAIL_ADMIN: "feedback-detail",
		API_URN_REPLY_FEEDBACK_ADMIN: "feedback-reply",

		API_URN_REPLY_FEEDBACK_CATEGORY_DROPDOWN: "feedback-category-dropdown",
		API_URN_GET_FEEDBACK_CATEGORY_DETAIL_ADMIN: "feedback-category-detail",
		API_URN_GET_FEEDBACK_CATEGORY_LIST_ADMIN: "feedback-category-table-data",
		API_URN_FEEDBACK_CATEGORY_ADD: "feedback-category-add",
		API_URN_FEEDBACK_CATEGORY_DESTROY: "feedback-category-delete",
		API_URN_FEEDBACK_CATEGORY_STATUS_UPDATE: "feedback-category-change-status",
		API_URN_FEEDBACK_CATEGORY_UPDATE: "feedback-category-update",
		API_URN_FEEDBACK_SETTINGS_STORE: "feedback-settings-store",
		API_URN_FEEDBACK_SETTINGS_DETAILS: "feedback-settings-get",


		API_URN_GET_FEEDBACK_LIST_PARENT: "student/feedback/list",
		API_URN_ADD_FEEDBACK_PARENT: "student/feedback/add",
		API_URN_GET_FEEDBACK_DETAIL_PARENT: "student/feedback/detail",


	};
	const report_center = {
		// Admin Api urns
		API_URN_GET_REPORT_CENTER_LIST_ADMIN: "school/download-center-table-data",
		API_URN_GET_REPORT_CENTER_GENERATE_REPORT_ADMIN: "school/download-center-add",
		API_URN_GET_REPORT_CENTER_ADMIN_REPORT_DROPDOWN: "school/download-center-module-dropdown",
		API_URN_GET_REPORT_CENTER_ADMIN_REPORT_DETAIL: "school/download-center-module-detail",
		API_URN_GET_REPORT_CENTER_LIST_ADMIN_DELETE: "school/download-center-delete",

		//Franchise
		API_URN_GET_REPORT_CENTER_LIST_FRANCHISE: "franchise/download-center-table-data",
		API_URN_GET_REPORT_CENTER_LIST_FRANCHISE_DELETE: "franchise/download-center-delete",
		API_URN_GET_REPORT_CENTER_GENERATE_REPORT_FRANCHISE: "franchise/download-center-add",
		API_URN_GET_REPORT_CENTER_FRANCHISE_REPORT_DROPDOWN: "franchise/download-center-module-dropdown",
		API_URN_GET_REPORT_CENTER_FRANCHISE_REPORT_DETAIL: "franchise/download-center-module-detail",
	};

	const config_homework = {
		API_URN_ADD_HOMEWORK_ADMIN: "homework-store",
		API_URN_EDIT_HOMEWORK_ADMIN: "homework-edit",
		API_URN_UPDATE_HOMEWORK_ADMIN: "homework-update",
		API_URN_DELETE_HOMEWORK_ADMIN: "homework-destroy",
		API_URN_DETAIL_HOMEWORK_LIST_ADMIN: "homework-show",
		API_URN_GET_HOMEWORK_LIST_ADMIN: "homework-table-data",
		API_URN_GET_HOMEWORK_SETTINGS_UPDATE_ADMIN: "homework-settings-update",
		API_URN_GET_HOMEWORK_SETTINGS_SHOW_ADMIN: "homework-settings-show",
		API_URN_VERIFY_HOMEWORK_ADMIN: "homework-verify",
		API_URN_DELETE_STUDENT_HOMEWORK_ADMIN: "homework-delete-student",
		API_URN_DELETE_HOMEWORK_VERIFIED_ADMIN: "homework-delete-verified",

		API_URN_UPDATE_SEEN_UNSEEN_PARENT: "student/homework/update-log",
		API_URN_GET_HOMEWORK_DETAIL_PARENT: "student/homework/detail",
		API_URN_GET_HOMEWORK_LIST_PARENT: "student/homework/list",
		API_URN_SUBMIT_HOMEWORK_PARENT: "student/homework/submit",
	};

	const config_progress_report = {
		API_URN_ADD_PROGRESS_REPORT_ADMIN: "progress-report-store",
		API_URN_EDIT_PROGRESS_REPORT_ADMIN: "progress-report-edit",
		API_URN_UPDATE_PROGRESS_REPORT_ADMIN: "progress-report-update",
		API_URN_DELETE_PROGRESS_REPORT_ADMIN: "progress-report-destroy",
		API_URN_VIEW_PROGRESS_REPORT_ADMIN: "progress-report-show",
		API_URN_GET_PROGRESS_REPORT_LIST_ADMIN: "progress-report-table-data",
		API_URN_VIEW_RESULT_ADMIN: "progress-report-view-result",
		API_URN_GENERATE_CSV_PROGRESS_REPORT_ADMIN: "progress-report-generate-csv",
		API_URN_IMPORT_CSV_PROGRESS_REPORT_ADMIN: "progress-report-import-csv",

		APR_URN_ADD_PROGRESS_REPORT_SCHOOL_ADMIN: "progress-report-school-store",
		APR_URN_EDIT_PROGRESS_REPORT_SCHOOL_ADMIN: "progress-report-school-edit",
		APR_URN_DELETE_PROGRESS_REPORT_SCHOOL_ADMIN: "progress-report-school-destroy",
		API_URN_GET_PROGRESS_REPORT_SCHOOL_LIST_ADMIN: "progress-report-school-table-data",
		API_URN_VIEW_PROGRESS_REPORT_SCHOOL_ADMIN: "progress-report-school-show",
		API_URN_PROGRESS_REPORT_SCHOOL_VIEW_RESULT_ADMIN: "progress-report-school-view-result",
		API_URN_GENERATE_CSV_PROGRESS_REPORT_SCHOOL_ADMIN: "progress-report-school-generate-csv",
		API_URN_IMPORT_CSV_PROGRESS_REPORT_SCHOOL_ADMIN: "progress-report-school-import-csv",
		API_URN_GET_STUDENT_REPORT_SCHOOL_ADMIN: "student-report-school-data",
		API_URN_UPDATE_STUDENT_REPORT_SCHOOL_ADMIN: "student-report-school-update",
		API_URN_GET_PROGRESS_REPORT_SCHOOL_DROPDOWN_ADMIN: "get-progress-report-school-dropdown",

		API_URN_ADD_RESULT_SETTING_ADMIN: "report-result-setting-store",
		API_URN_EDIT_RESULT_SETTING_ADMIN: "report-result-setting-edit",
		API_URN_UPDATE_RESULT_SETTING_ADMIN: "report-result-setting-update",
		API_URN_DELETE_RESULT_SETTING_ADMIN: "report-result-setting-destroy",
		API_URN_GET_RESULT_SETTING_LIST_ADMIN: "report-result-setting-table-data",

		API_URN_ADD_TEACHER_SIGNATURE_ADMIN: "report-teacher-signature-store",
		API_URN_EDIT_TEACHER_SIGNATURE_ADMIN: "report-teacher-signature-edit",
		API_URN_UPDATE_TEACHER_SIGNATURE_ADMIN: "report-teacher-signature-update",
		API_URN_DELETE_TEACHER_SIGNATURE_ADMIN: "report-teacher-signature-destroy",
		API_URN_GET_TEACHER_SIGNATURE_LIST_ADMIN: "report-teacher-signature-table-data",

		API_URN_UPLOAD_SIGNATURE_ADMIN: "upload-signature",
		API_URN_GET_SIGNATURE_ADMIN: "get-signature",
		API_URN_GET_PROGRESS_REPORT_DROPDOWN_ADMIN: "get-progress-report-dropdown",

		API_URN_DELETE_PRINCIPAL_SIGNATURE_ADMIN: "delete-principal-signature",
		API_URN_DELETE_SIGNATURE_ADMIN: "delete-signature",
		API_URN_DELETE_EXAM_INCHARGE_SIGNATURE_ADMIN: "delete-exam-incharge-signature",
		// API_URN_DELETE_TEACHER_SIGNATURE_ADMIN: "report-teacher-signature-destroySignature",

		API_URN_PROGRESS_REPORT_CARD_SETTING_ADD_ADMIN: "progress-report-card-setting-add",
		API_URN_PROGRESS_REPORT_CARD_SETTING_GET_ADMIN: "progress-report-card-setting-get",

		API_URN_GET_STUDENT_REPORT_ADMIN: "student-report-data",
		API_URN_UPDATE_STUDENT_REPORT_ADMIN: "student-report-update",

		API_URN_PROGRESS_REPORT_TABLE_DATA_PARENT: "student/progress-report-table-data",
		API_URN_PROGRESS_REPORT_SHOW_PARENT: "student/progress-report-show",
		API_URN_PROGRESS_REPORT_CHANGE_STATUS: "progress-report-change-status",
		API_URN_PROGRESS_REPORT_SCHOOL_CHANGE_STATUS: "progress-report-school-change-status",

		API_URN_PROGRESS_REPORT_V3_TEMPLATE_STORE_ADMIN: "3/progress-report-template-store",
		API_URN_PROGRESS_REPORT_V3_TEMPLATE_EDIT_ADMIN: "3/progress-report-template-edit",
		API_URN_PROGRESS_REPORT_V3_TEMPLATE_SHOW_ADMIN: "3/progress-report-template-show",
		API_URN_PROGRESS_REPORT_V3_TEMPLATE_DESTROY_ADMIN: "3/progress-report-template-destroy",
		API_URN_PROGRESS_REPORT_V3_TEMPLATE_TABLE_DATA_ADMIN: "3/progress-report-template-table-data",
		API_URN_PROGRESS_REPORT_V3_TEMPLATE_COPY_ADMIN: "3/progress-report-template-copy",
		API_URN_PROGRESS_REPORT_V3_TEMPLATE_DROPDOWN_ADMIN: "3/progress-report-template-drop-down",

		API_URN_PROGRESS_REPORT_V3_STORE_ADMIN: "3/progress-report-store",
		API_URN_PROGRESS_REPORT_V3_EDIT_ADMIN: "3/progress-report-edit",
		API_URN_PROGRESS_REPORT_V3_UPDATE_ADMIN: "3/progress-report-update",
		API_URN_PROGRESS_REPORT_V3_DESTROY_ADMIN: "3/progress-report-destroy",
		API_URN_PROGRESS_REPORT_V3_DESTROY_STUDENT_DATA_ADMIN: "3/progress-report-destroy-student-data",
		API_URN_PROGRESS_REPORT_V3_TABLE_DATA_ADMIN: "3/progress-report-table-data",
		API_URN_PROGRESS_REPORT_V3_SHOW_ADMIN: "3/progress-report-show",
		API_URN_PROGRESS_REPORT_V3_VIEW_RESULT_ADMIN: "3/progress-report-view-result",
		API_URN_PROGRESS_REPORT_V3_VIEW_MULTIPLE_RESULT_ADMIN: "3/progress-report-view-multiple-result",
		API_URN_PROGRESS_REPORT_V3_GENERATE_CSV_ADMIN: "3/progress-report-generate-csv",
		API_URN_PROGRESS_REPORT_V3_IMPORT_CSV_ADMIN: "3/progress-report-import-csv",
		API_URN_PROGRESS_REPORT_V3_DATA_ADMIN: "3/student-report-data",
		API_URN_PROGRESS_REPORT_V3_SUBJECT_DATA_ADMIN: "3/progress-report-subject-data",
		API_URN_PROGRESS_REPORT_V3_CHANGE_STATUS_ADMIN: "3/progress-report-change-status",
		API_URN_PROGRESS_REPORT_V3_DROPDOWN_ADMIN: "3/get-progress-report-dropdown",
		API_URN_PROGRESS_REPORT_SUBJECT_DATA_ADD_ADMIN: "3/progress-report-subject-data-add",
		API_URN_PROGRESS_REPORT_V3_STUDENT_REPORT_UPDATE_ADMIN: "3/student-report-update",
		API_URN_PROGRESS_REPORT_V3_GENERATE_STUDENT_REPORT_ADMIN: "3/progress-report-generate-student-report",

		API_URN_PROGRESS_REPORT_V3_TEMPLATE_WITH_TEST_REPORT_STORE_ADMIN: "3/progress-report-template-with-test-report-store",
		API_URN_PROGRESS_REPORT_V3_TEMPLATE_WITH_TEST_REPORT_EDIT_ADMIN: "3/progress-report-template-with-test-report-edit",
		API_URN_PROGRESS_REPORT_V3_TEMPLATE_WITH_TEST_REPORT_SHOW_ADMIN: "3/progress-report-template-with-test-report-show",
		API_URN_PROGRESS_REPORT_V3_TEMPLATE_WITH_TEST_REPORT_COPY_ADMIN: "3/progress-report-template-with-test-report-copy",
		API_URN_PROGRESS_REPORT_V3_TEMPLATE_WITH_TEST_REPORT_DESTROY_ADMIN: "3/progress-report-template-with-test-report-destroy",
		API_URN_PROGRESS_REPORT_V3_TEMPLATE_WITH_TEST_REPORT_TABLE_DATA_ADMIN: "3/progress-report-template-with-test-report-table-data",
		API_URN_PROGRESS_REPORT_V3_TEMPLATE_WITH_TEST_REPORT_DROPDOWN_ADMIN: "3/progress-report-template-with-test-report-drop-down",

		API_URN_PROGRESS_REPORT_V3_WITH_TEST_REPORT_STORE_ADMIN: "3/progress-report-with-test-report-store",
		API_URN_PROGRESS_REPORT_V3_WITH_TEST_REPORT_EDIT_ADMIN: "3/progress-report-with-test-report-edit",
		API_URN_PROGRESS_REPORT_V3_WITH_TEST_REPORT_UPDATE_ADMIN: "3/progress-report-with-test-report-update",
		API_URN_PROGRESS_REPORT_V3_WITH_TEST_REPORT_DESTROY_ADMIN: "3/progress-report-with-test-report-destroy",
		API_URN_PROGRESS_REPORT_V3_WITH_TEST_REPORT_DESTROY_STUDENT_DATA_ADMIN: "3/progress-report-with-test-report-destroy-student-data",
		API_URN_PROGRESS_REPORT_V3_WITH_TEST_REPORT_TABLE_DATA_ADMIN: "3/progress-report-with-test-report-table-data",
		API_URN_PROGRESS_REPORT_V3_WITH_TEST_REPORT_SHOW_ADMIN: "3/progress-report-with-test-report-show",
		API_URN_PROGRESS_REPORT_V3_WITH_TEST_REPORT_VIEW_RESULT_ADMIN: "3/progress-report-with-test-report-view-result",
		API_URN_PROGRESS_REPORT_V3_WITH_TEST_REPORT_VIEW_MULTIPLE_RESULT_ADMIN: "3/progress-report-with-test-report-view-multiple-result",
		API_URN_PROGRESS_REPORT_V3_WITH_TEST_REPORT_CHANGE_STATUS_ADMIN: "3/progress-report-with-test-report-change-status",
		API_URN_PROGRESS_REPORT_V3_STUDENT_REPORT_GET_DATA_ADMIN: "3/progress-report-student-report-data",
		API_URN_PROGRESS_REPORT_V3_STUDENT_REPORT_DATA_UPDATE_ADMIN: "3/progress-report-student-report-update",
		API_URN_PROGRESS_REPORT_V3_WITH_TEST_REPORT_GENERATE_STUDENT_REPORT: "3/progress-report-with-test-report-generate-student-report",

		API_URN_PROGRESS_REPORT_PRE_SCHOOL_MULTI_STORE: "progress-report-multi-store",
		API_URN_PROGRESS_REPORT_PRE_SCHOOL_MULTI_EDIT: "progress-report-multi-edit",
		API_URN_PROGRESS_REPORT_PRE_SCHOOL_MULTI_UPDATE: "progress-report-multi-update",
		API_URN_PROGRESS_REPORT_PRE_SCHOOL_MULTI_TABLE_DATA: "progress-report-multi-table-data",
		API_URN_PROGRESS_REPORT_PRE_SCHOOL_MULTI_PAGER_GENERATE_CSV: "progress-report-multi-generate-csv",
		API_URN_PROGRESS_REPORT_PRE_SCHOOL_MULTI_PAGER_IMPORT_CSV: "progress-report-multi-import-csv",
		API_URN_PROGRESS_REPORT_PRE_SCHOOL_MULTI_PAGER_REPORT_DROPDOWN: "progress-report-multi-dropdown",
		API_URN_PROGRESS_REPORT_PRE_SCHOOL_MULTI_PAGER_REPORT_DELETE: "progress-report-multi-destroy",
		API_URN_PROGRESS_REPORT_PRE_SCHOOL_COPY_MULTI_PAGER_REPORT: "progress-report-multi-copy",
		API_URN_PROGRESS_REPORT_MULTI_PAGER_REPORT_VIEW_RE_GENERATE: "progress-report-multi-regenerate",
		API_URN_PROGRESS_REPORT_MULTI_PAGER_GRADE_DROPDOWN: "progress-report-multi-grade-dropdown",
		API_URN_PROGRESS_REPORT_MULTI_PAGER_RESTRICTION_SETTINGS: "franchise-school-rights-setting",

		API_URN_PROGRESS_REPORT_MULTI_FILL_MARKS_SHOW: "progress-report-multi-fill-marks-show",
		API_URN_PROGRESS_REPORT_MULTI_FILL_MARKS_STORE: "progress-report-multi-fill-marks-store",
		API_URN_PROGRESS_REPORT_RESULT_MARKS_PRINT_SHOW: "progress-report-multi-student-result",
		
		API_URN_PROGRESS_REPORT_DYNAMIC_REPORT_BUILDER_STORE: "drb/template/store",
		API_URN_PROGRESS_REPORT_DYNAMIC_REPORT_BUILDER_LIST: "drb/template/list",
		API_URN_PROGRESS_REPORT_DYNAMIC_REPORT_BUILDER_EDIT: "drb/template/edit",
		API_URN_PROGRESS_REPORT_DYNAMIC_REPORT_BUILDER_UPDATE: "drb/template/update",
		API_URN_PROGRESS_REPORT_DYNAMIC_REPORT_BUILDER_DELETE: "drb/template/delete",
		API_URN_PROGRESS_REPORT_DYNAMIC_REPORT_ENTRY_STUDENTS: "drb/report/entry/students",
		API_URN_PROGRESS_REPORT_DYNAMIC_REPORT_PUBLISH: "drb/report/publish",
		API_URN_PROGRESS_REPORT_DYNAMIC_TEMPLATE_PUBLISH: "drb/template/publish",
		API_URN_PROGRESS_REPORT_DYNAMIC_ASSIGN_TEACHER: "drb/report/assign-teacher",
		API_URN_PROGRESS_REPORT_DYNAMIC_REPORT_ENTRY_SAVE: "drb/report/entry/save",
		API_URN_PROGRESS_REPORT_DYNAMIC_REPORT_ENTRY: "drb/report/entry",
		API_URN_PROGRESS_REPORT_DYNAMIC_REPORT_EQUIVALENCE_STORE: "drb/equivalence/store",
		API_URN_PROGRESS_REPORT_DYNAMIC_REPORT_EQUIVALENCE_LIST: "drb/equivalence/list",
		API_URN_PROGRESS_REPORT_DYNAMIC_REPORT_EQUIVALENCE_VIEW: "drb/equivalence/view",
		API_URN_PROGRESS_REPORT_DYNAMIC_REPORT_EQUIVALENCE_UPDATE: "drb/equivalence/update",
		API_URN_PROGRESS_REPORT_DYNAMIC_REPORT_EQUIVALENCE_DELETE: "drb/equivalence/delete",
		API_URN_PROGRESS_REPORT_DYNAMIC_REPORT_EQUIVALENCE_DROPDOWN: "drb/equivalence/dropdown",
		API_URN_PROGRESS_REPORT_DYNAMIC_REPORT_TEMPLATE_DROPDOWN: "drb/template-dropdown",
		API_URN_PROGRESS_REPORT_DYNAMIC_REPORT_STUDENTS_SHOW: "drb/report/students",
		API_URN_PROGRESS_REPORT_DYNAMIC_REPORT_VIEW: "drb/report/view",
		API_URN_PROGRESS_REPORT_DYNAMIC_REPORT_UPLOAD_IMAGE: "drb/upload-image",
		API_URN_PROGRESS_REPORT_DYNAMIC_REPORT_REMARK_STORE: "drb/remark/store",
		API_URN_PROGRESS_REPORT_DYNAMIC_REPORT_REMARK_LIST: "drb/remark/list",
		API_URN_PROGRESS_REPORT_DYNAMIC_REPORT_REMARK_DROPDOWN: "drb/remark/dropdown",
		API_URN_PROGRESS_REPORT_DYNAMIC_REPORT_REMARK_UPDATE: "drb/remark/update",
		API_URN_PROGRESS_REPORT_DYNAMIC_REPORT_REMARK_DELETE: "drb/remark/delete",
		API_URN_FRANCHISE_PROGRESS_REPORT_DYNAMIC_REPORT_UPLOAD_PDF: "drb/report/upload-pdf",
		
		API_URN_FRANCHISE_PROGRESS_REPORT_DYNAMIC_REPORT_EQUIVALENCE_STORE: "drb/franchise/equivalence/store",
		API_URN_FRANCHISE_PROGRESS_REPORT_DYNAMIC_REPORT_EQUIVALENCE_LIST: "drb/franchise/equivalence/list",
		API_URN_FRANCHISE_PROGRESS_REPORT_DYNAMIC_REPORT_EQUIVALENCE_VIEW: "drb/franchise/equivalence/view",
		API_URN_FRANCHISE_PROGRESS_REPORT_DYNAMIC_REPORT_EQUIVALENCE_UPDATE: "drb/franchise/equivalence/update",
		API_URN_FRANCHISE_PROGRESS_REPORT_DYNAMIC_REPORT_EQUIVALENCE_DELETE: "drb/franchise/equivalence/delete",
		API_URN_FRANCHISE_PROGRESS_REPORT_DYNAMIC_REPORT_EQUIVALENCE_DROPDOWN: "drb/franchise/equivalence/dropdown",

		API_URN_FRANCHISE_PROGRESS_REPORT_DYNAMIC_REPORT_BUILDER_STORE: "drb/franchise/template/store",
		API_URN_FRANCHISE_PROGRESS_REPORT_DYNAMIC_REPORT_BUILDER_LIST: "drb/franchise/template/list",
		API_URN_FRANCHISE_PROGRESS_REPORT_DYNAMIC_TEMPLATE_DROPDOWN: "drb/franchise/template-dropdown",
		API_URN_FRANCHISE_PROGRESS_REPORT_DYNAMIC_REPORT_BUILDER_EDIT: "drb/franchise/template/edit",
		API_URN_FRANCHISE_PROGRESS_REPORT_DYNAMIC_REPORT_BUILDER_UPDATE: "drb/franchise/template/update",
		API_URN_FRANCHISE_PROGRESS_REPORT_DYNAMIC_REPORT_BUILDER_DELETE: "drb/franchise/template/delete",
		API_URN_FRANCHISE_PROGRESS_REPORT_DYNAMIC_REPORT_STORE: "drb/franchise/report/store",
		API_URN_FRANCHISE_PROGRESS_REPORT_DYNAMIC_REPORT_TABLE_DATA: "drb/franchise/report/table-data",
		API_URN_FRANCHISE_PROGRESS_REPORT_DYNAMIC_REPORT_EDIT: "drb/franchise/report/edit",
		API_URN_FRANCHISE_PROGRESS_REPORT_DYNAMIC_REPORT_UPDATE: "drb/franchise/report/update",
		API_URN_FRANCHISE_PROGRESS_REPORT_DYNAMIC_REPORT_DELETE: "drb/franchise/report/delete",
		API_URN_FRANCHISE_PROGRESS_REPORT_DYNAMIC_REPORT_PUBLISH: "drb/franchise/report/publish",
		API_URN_FRANCHISE_PROGRESS_REPORT_DYNAMIC_TEMPLATE_PUBLISH: "drb/franchise/template/publish",
		
		API_URN_FRANCHISE_PROGRESS_REPORT_DYNAMIC_STUDENT_WISE_ATTENDANCE_REPORT: "student-wise-attendance-report",
	};

	const config_diary = {
		API_URN_ADD_DIARY_ADMIN: "diary-store",
		API_URN_EDIT_DIARY_ADMIN: "diary-edit",
		API_URN_UPDATE_DIARY_ADMIN: "diary-update",
		API_URN_DELETE_DIARY_ADMIN: "diary-destroy",
		API_URN_VIEW_DIARY_ADMIN: "diary-show",
		API_URN_GET_DIARY_LIST_ADMIN: "diary-table-data",

		API_URN_ADD_GROUP_ADMIN: "group-store",
		API_URN_EDIT_GROUP_ADMIN: "group-edit",
		API_URN_UPDATE_GROUP_ADMIN: "group-update",
		API_URN_DELETE_GROUP_ADMIN: "group-destroy",
		API_URN_VIEW_GROUP_ADMIN: "group-show",
		API_URN_GET_GROUP_LIST_ADMIN: "group-table-data",

		API_URN_ADD_SUBJECT_COMMUNICATION_ADMIN: "subject-communication-store",
		API_URN_EDIT_SUBJECT_COMMUNICATION_ADMIN: "subject-communication-edit",
		API_URN_UPDATE_SUBJECT_COMMUNICATION_ADMIN: "subject-communication-update",
		API_URN_DELETE_SUBJECT_COMMUNICATION_ADMIN: "subject-communication-destroy",
		API_URN_VIEW_SUBJECT_COMMUNICATION_ADMIN: "subject-communication-show",
		API_URN_GET_SUBJECT_COMMUNICATION_LIST_ADMIN: "subject-communication-table-data",

		API_URN_ALLOCATE_STUDENT_ADMIN: "allocate-student-to-group",
		API_URN_DEALLOCATE_STUDENT_ADMIN: "deallocate-student-to-group",

		API_URN_GET_DIARY_STUDENT_LIST_ADMIN: "diary-student-list",
		API_URN_DIARY_DAYCARE_STUDENT_LIST_ADMIN: "diary-daycare-student-list",
		API_URN_GET_GROUP_SUBJECT_ADMIN: "get-group-subject",

		API_URN_GET_GROUP_PARENT: "student-group-list",
		API_URN_GET_GROUP_DETAIL_PARENT: "student-group-detail",
		API_URN_GET_SCHOOL_DIARY_LIST_PARENT: "school-diary/list",

		API_URN_SCHOOL_DIARY_SETTING_EDIT: "diary-setting-edit",
		API_URN_SCHOOL_DIARY_SETTING_ACTIVITIES: "diary-activities",
		API_URN_SCHOOL_DIARY_SETTING_SHOW: "diary-setting-show",
		API_URN_SCHOOL_DIARY_SETTING_DESTORY: "diary-setting-destroy",
		API_URN_SCHOOL_DIARY_SETTING_STORE: "diary-setting-store",
		API_URN_SCHOOL_DIARY_SETTING_CHANGE_STATUS: "diary-setting-change-status",

		API_URN_NEW_SCHOOL_DIARY_STORE: "new-diary-store",
		API_URN_NEW_SCHOOL_DIARY_UPDATE: "new-diary-update",
		API_URN_NEW_SCHOOL_DIARY_STUDENT_UPDATE: "new-diary-student-update",
		API_URN_NEW_SCHOOL_DIARY_GET_STUDENT_LIST: "new-diary-get-student-list",
		API_URN_NEW_SCHOOL_DIARY_EDIT: "new-diary-edit",
		API_URN_NEW_SCHOOL_DIARY_STUDENT_TABLE_DATA: "new-diary-student-table-data",

		API_URN_FRANCHISER_DIARY_TEMPLATE_LIST: "franchiser/diary-template-list",
		API_URN_FRANCHISER_DIARY_TEMPLATE_EXCLUDE_SCHOOLS: "franchiser/diary-template-exclude-schools",
		API_URN_FRANCHISER_DIARY_TEMPLATE_STORE: "franchiser/diary-template-store",
		API_URN_FRANCHISER_DIARY_TEMPLATE_SHOW: "franchiser/diary-template-show",
		API_URN_FRANCHISER_DIARY_TEMPLATE_UPDATE: "franchiser/diary-template-update",
		API_URN_FRANCHISER_DIARY_TEMPLATE_TOGGLE_STATUS: "franchiser/diary-template-toggle-status",
		API_URN_FRANCHISER_DIARY_TEMPLATE_DESTROY: "franchiser/diary-template-destroy",
		API_URN_FRANCHISER_DIARY_TEMPLATE_DROPDOWN: "franchiser/diary-template-dropdown",
		API_URN_FRANCHISER_DIARY_FORM_COMPONENT: "franchiser/diary-form-component",

		API_URN_FRANCHISER_DIARY_OPTION_LIST: "franchiser/diary-option-list",
		API_URN_FRANCHISER_DIARY_OPTION_STORE: "franchiser/diary-option-store",
		API_URN_FRANCHISER_DIARY_OPTION_CHILD_STORE: "franchiser/diary-option-child-store",
		API_URN_FRANCHISER_DIARY_OPTION_SHOW: "franchiser/diary-option-show",
		API_URN_FRANCHISER_DIARY_OPTION_UPDATE_SINGLE: "franchiser/diary-option-update-single",
		API_URN_FRANCHISER_DIARY_OPTION_UPDATE: "franchiser/diary-option-update",
		API_URN_FRANCHISER_DIARY_OPTION_DELETE: "franchiser/diary-option-delete",
		API_URN_FRANCHISER_DIARY_OPTION_CHILD_DELETE: "franchiser/diary-option-child-delete",
		API_URN_FRANCHISER_DIARY_OPTION_TYPE_DROPDOWN: "franchiser/diary-option-type-dropdown",
		API_URN_FRANCHISER_DIARY_OPTION_PARENT_STORE: "franchiser/diary-option-parent-store",
		API_URN_FRANCHISER_DIARY_OPTION_PARENT_UPDATE: "franchiser/diary-option-update-parent",
		API_URN_FRANCHISER_DIARY_OPTION_PARENT_DELETE: "franchiser/diary-option-parent-delete",
		API_URN_ADMIN_DIARY_STUDENT_SHOW: "branch/diary-student-show",
		API_URN_ADMIN_DIARY_LIST: "branch/diary-list",
		API_URN_ADMIN_DIARY_EDIT_SHOW: "branch/diary-edit-show",
		API_URN_ADMIN_DIARY_STUDENT_LIST: "branch/diary-student-list",
		API_URN_ADMIN_DIARY_UPDATE: "branch/diary-update",
		API_URN_ADMIN_DIARY_STATUS_UPDATE: "branch/diary-status-update",
		API_URN_ADMIN_DIARY_PIN_UNPIN: "branch/diary-pin-unpin",
		API_URN_ADMIN_DIARY_TEMPLATE_SHOW: "branch/diary-template-show",
		API_URN_ADMIN_DIARY_TEMPLATE_DROPDOWN: "branch/diary-template-dropdown",
		API_URN_ADMIN_DIARY_SHOW: "branch/diary-show",
		API_URN_ADMIN_DIARY_STORE: "branch/diary-store",
		API_URN_ADMIN_DIARY_NOTE_STORE: "branch/diary-fee-defaulter-note-store",
		API_URN_ADMIN_DIARY_DESTROY: "branch/diary-destroy",
		API_URN_ADMIN_DIARY_MEDIA_DELETE: "branch/diary-media-delete",
		API_URN_STUDENT_DIARY_LIST: "student/diary-list",
		API_URN_STUDENT_DIARY_SHOW: "student/diary-show",
		API_URN_STUDENT_DIARY_READ: "student/diary-read",
		API_URN_STUDENT_DIARY_ACKNOWLEDGE: "student/diary-acknowledge",
		API_URN_STUDENT_DIARY_FEEDBACK: "student/diary-feedback",
		API_URN_STUDENT_DIARY_ACKNOWLEDGEMENT_LIST: "diary-acknowledgement-list",
		API_URN_STUDENT_DIARY_CATEGORY_LIST: "student/diary-category-list",
		API_URN_STUDENT_DIARY_META_DATA: "student/diary-meta",
		API_URN_STUDENT_DIARY_TEMPLATE_DROPDOWN: "student/diary-template-dropdown",
	};

	const config_attendance = {
		API_URN_GET_STUDENT_ATTENDANCE_DATA_ADMIN: "student-attendance-show",
		API_URN_UPDATE_STUDENT_ATTENDANCE_DATA_ADMIN: "student-attendance-store",
		API_URN_EXPORT_STAFF_ATTENDANCE_DATA_ADMIN: "export-staff-attendance",

		API_URN_GET_STAFF_ATTENDANCE_DATA_ADMIN: "staff-attendance-show",
		API_URN_UPDATE_STAFF_ATTENDANCE_DATA_ADMIN: "staff-attendance-store",
		API_URN_UPDATE_STAFF_ATTENDANCE_HISTORY_ADMIN: "staff-attendance-table-data",
		API_URN_STAFF_ATTENDANCE_HISTORY_LIST_ADMIN: "history-staff-attendance-table-data",

		API_URN_STAFF_MY_ATTENDANCE_ADMIN: "staff-my-attendance",
		API_URN_STAFF_ABSENTEE_FORM_ADMIN: "staff-absentee-form",
		API_URN_STAFF_ATTENDANCE_DESTROY_ADMIN: "staff-attendance-destroy",

		API_URN_GET_STUDENT_ATTENDANCE_REPORT_ADMIN: "student-attendance-report",
		API_URN_GET_STAFF_ATTENDANCE_REPORT_ADMIN: "staff-attendance-report",
		API_URN_STAFF_ATTENDANCE_MARK_IN_OUT: "staff-attendance-update-in-out",

		API_URN_GET_STUDENT_ATTENDANCE_HISTORY_ADMIN: "history-student-attendance-table-data",

		API_URN_ADD_HOUR_SETTINGS_ADMIN: "hour-setting-store",
		API_URN_EDIT_HOUR_SETTINGS_ADMIN: "hour-setting-edit",
		API_URN_UPDATE_HOUR_SETTINGS_ADMIN: "hour-setting-update",
		API_URN_DELETE_HOUR_SETTINGS_ADMIN: "hour-setting-destroy",
		API_URN_GET_HOUR_SETTINGS_LIST_ADMIN: "hour-setting-table-data",
		API_URN_V3_ADD_HOUR_SETTINGS_ADMIN: "3/hour-setting-store",
		API_URN_V3_GET_HOUR_SETTINGS_LIST_ADMIN: "3/hour-setting-table-data",
		API_URN_V3_DELETE_HOUR_SETTINGS_ADMIN: "3/hour-setting-destroy",

		API_URN_ADD_ATTENDANCE_SETTINGS_ADMIN: "weekly-holidays-store",
		API_URN_EDIT_ATTENDANCE_SETTINGS_ADMIN: "weekly-holidays-edit",
		API_URN_UPDATE_ATTENDANCE_SETTINGS_ADMIN: "weekly-holidays-update",
		API_URN_DELETE_ATTENDANCE_SETTINGS_ADMIN: "weekly-holidays-destroy",
		API_URN_GET_ATTENDANCE_SETTINGS_LIST_ADMIN: "weekly-holidays-table-data",
		API_URN_ADD_SCHOOL_MASKING: "school-mask-setting-store",
		API_URN_GET_SCHOOL_MASKING: "school-mask-setting-show",

		API_URN_GET_ABSENTEE_FORM_LIST_ADMIN: "absentee-form-table-data",
		API_URN_VIEW_ABSENTEE_FORM_ADMIN: "absentee-form-show",
		API_URN_ABSENTEE_FORM_REPLY_ADMIN: "absentee-form-reply",
		API_URN_GET_OVERALL_ATTENDANCE_ADMIN: "student-overall-attendance",

		API_URN_GET_ABSENT_LIST_PARENT: "student/absent/list",
		API_URN_ABSENT_FORM_PARENT: "student/absent/submit-leave",
		API_URN_GET_ATTENDANCE_HOMESCREEEN_PARENT: "attendance/homeScreen",
		API_URN_GET_STUDENT_ATTENDANCE_DETAIL: "student/attendance-detail",

		API_URN_RFID_STUDENT_TABLE_DATA: "rfid-student-table-data",
		API_URN_RFID_STUDENT_STORE: "rfid-student-store",
		API_URN_RFID_STUDENT_MULTIPLE_STORE: "rfid-student-multiple-store",

		API_URN_RFID_STUDENT_DESTROY_ADMIN: "rfid-student-destroy",
		API_URN_RFID_STAFF_DESTROY_ADMIN: "rfid-staff-destroy",
		API_URN_RFID_STAFF_EXPORT_ADMIN: "staff-export-rfid",

		API_URN_RFID_STAFF_TABLE_DATA: "rfid-staff-table-data",
		API_URN_RFID_STAFF_STORE: "rfid-staff-store",
		API_URN_RFID_STAFF_MULTIPLE_STORE: "rfid-staff-multiple-store",
		API_URN_RFID_DEVICE_DROPDOWN: "rfid-device-dropdown",

		API_URN_ATTENDANCE_OVERVIEW_STUDENT_ADMIN: "student-attendance-overview",
		API_URN_ATTENDANCE_OVERVIEW_CLASS_SECTION_ADMIN: "student-attendance-class-section-wise-overview",
		API_URN_ATTENDANCE_OVERVIEW_STAFF_ADMIN: "staff-attendance-overview",
		API_URN_ATTENDANCE_OVERVIEW_SCHOOL_ADMIN: "school-overview",
		API_URN_ATTENDANCE_OVERVIEW_CLASS_ADMIN: "class-overview",
		API_URN_ATTENDANCE_OVERVIEW_STAFF_STATS_ADMIN: "staff-overview",
		API_URN_ATTENDANCE_UPDATE_IN_OUT_ADMIN: "student-attendance-update-in-out",

		API_URN_ATTENDANCE_STAFF_SETTING_UPDATE_ADMIN: "staff-attendance-setting-update",
		API_URN_ATTENDANCE_STAFF_SETTING_SHOW_ADMIN: "staff-attendance-setting-show",


		API_URN_MY_ATTENDANCE_STAFF__ADMIN: "my-staff-attendance",
		API_URN_MY_ATTENDANCE_STAFF_DETAIL__ADMIN: "my-staff-attendance-detail",

		API_URN_ATTENDANCE_WEEKLY_HOLIDAY_REMOVAL_STORE_ADMIN: "weekly-holiday-removal-store",
		API_URN_ATTENDANCE_WEEKLY_HOLIDAY_REMOVAL_EDIT_ADMIN: "weekly-holiday-removal-edit",
		API_URN_ATTENDANCE_WEEKLY_HOLIDAY_REMOVAL_DELETE_ADMIN: "weekly-holiday-removal-destroy",
		API_URN_ATTENDANCE_WEEKLY_HOLIDAY_REMOVAL_LIST_ADMIN: "weekly-holiday-removal-table-data",
	};
	const config_mealcalendar = {
		// Api urns MEAL MENU

		API_URN_ADD_MENU_NAME_ADMIN: "menu-name-store",
		API_URN_EDIT_MENU_NAME_ADMIN: "menu-name-edit",
		API_URN_UPDATE_MENU_NAME_ADMIN: "menu-name-update",
		API_URN_DELETE_MENU_NAME_ADMIN: "menu-name-destroy",
		API_URN_GET_MENU_NAME_ADMIN: "menu-name-table-data",
		API_URN_GET_MENU_NAME_IMPORT: "menu-name-import",
		API_URN_GET_MENU_NAME_GENERATE: "menu-name-generate",

		// Api urns MEAL CALENDAR

		API_URN_ADD_MEAL_CALENDAR_ADMIN: "meal-calendar-store",
		API_URN_EDIT_MEAL_CALENDAR_ADMIN: "meal-calendar-edit",
		API_URN_UPDATE_MEAL_CALENDAR_ADMIN: "meal-calendar-update",
		API_URN_DELETE_MEAL_CALENDAR_ADMIN: "meal-calendar-destroy",
		API_URN_SHOW_MEAL_CALENDAR_ADMIN: "meal-calendar-show",
		API_URN_GET_MEAL_CALENDAR_ADMIN: "meal-calendar-table-data",
		API_URN_GET_MEAL_ADMIN: "get-meal",
		API_URN_GET_MEAL_ALL_ADMIN: "get-meal-time-all",
		API_URN_UPDATE_HIDE_MEAL_TIME_ADMIN: "hide-meal-time",

		API_URN_ADD_MEAL_SETTING_ADMIN: "meal-setting-store",
		API_URN_EDIT_MEAL_SETTING_ADMIN: "meal-setting-edit",

		API_URN_GET_MEAL_CALENDAR_PARENT: "student/meal-calendar",
		API_URN_GET_MEAL_CALENDAR_MONTH_PARENT: "student/meal-calendar-month"
	};

	const config_teacherComment = {
		// Api urns

		API_URN_ADD_TEACHER_COMMENT: "teacher-comment-store",
		API_URN_DETAIL_TEACHER_COMMENT: "teacher-comment-show",
		API_URN_REPLY_TEACHER_COMMENT: "teacher-comment-reply",
		API_URN_DELETE_TEACHER_COMMENT: "teacher-comment-destroy",
		API_URN_GET_TEACHER_COMMENT_LIST: "teacher-comment-table-data",
		API_URN_GET_TEACHER_COMMENT_LIST_PARENT: "student/teacher-comment/list",
		API_URN_GET_TEACHER_COMMENT_DETAIL_PARENT: "student/teacher-comment/detail",
		API_URN_TEACHER_COMMENT_REPLY_PARENT: "student/teacher-comment/add",
		API_URN_TEACHER_COMMENT_CHAT_END_ADMIN: "teacher-comment-chat-end",
		API_URN_TEACHER_COMMENT_READ_STATUS_ADMIN: "teacher-comment-read-status",
		API_URN_TEACHER_COMMENT_STUDENT_DROPDOWN_ADMIN: "teacher-comment-student-dropdown",

		API_URN_TEACHER_COMMENT_CATEGORY_STORE_ADMIN: "/teacher-comment-category-store",
		API_URN_TEACHER_COMMENT_CATEGORY_EDIT_ADMIN: "teacher-comment-category-edit",
		API_URN_TEACHER_COMMENT_CATEGORY_UPDATE_ADMIN: "teacher-comment-category-update",
		API_URN_TEACHER_COMMENT_CATEGORY_DESTROY_ADMIN: "teacher-comment-category-destroy",
		API_URN_TEACHER_COMMENT_CATEGORY_TABLE_DATA_ADMIN: "teacher-comment-category-table-data",
		API_URN_TEACHER_COMMENT_CATEGORY_DROPDOWN_ADMIN: "teacher-comment-category-dropdown",
		API_URN_TEACHER_COMMENT_CATEGORY_STATUS_UPDATE_ADMIN: "teacher-comment-category-status-update",


		API_URN_TEACHER_COMMENT_SETTING_STORE_ADMIN: "teacher-comment-setting-store",
		API_URN_TEACHER_COMMENT_SETTING_EDIT_ADMIN: "teacher-comment-setting-edit",

		API_URN_CLASS_TEACHER_DROPDOWN_PARENT: "parent/class-teacher-dropdown",
		API_URN_CLASS_TEACHER_COMMENT_STORE_PARENT: "parent/teacher-comment-store"
	};

	const config_enquiry = {
		// Api urns
		API_URN_ADD_ENQUIRY_SOURCES: "enquiry-source-store",
		API_URN_VIEW_ENQUIRY_SOURCES: "enquiry-source-show",
		API_URN_EDIT_ENQUIRY_SOURCES: "enquiry-source-edit",
		API_URN_UPDATE_ENQUIRY_SOURCES: "enquiry-source-update",
		API_URN_DELETE_ENQUIRY_SOURCES: "enquiry-source-destroy",
		API_URN_ENQUIRY_SOURCES_LIST: "enquiry-source-table-data",
		API_URN_ADD_ENQUIRY_REASON: "enquiry-reason-store",
		API_URN_VIEW_ENQUIRY_REASON: "enquiry-reason-show",
		API_URN_EDIT_ENQUIRY_REASON: "enquiry-reason-edit",
		API_URN_UPDATE_ENQUIRY_REASON: "enquiry-reason-update",
		API_URN_DELETE_ENQUIRY_REASON: "enquiry-reason-destroy",
		API_URN_ENQUIRY_REASON_LIST: "enquiry-reason-table-data",
		API_URN_ADD_ENQUIRY: "student-enquiry-store",
		API_URN_STUDENT_ENQUIRY_GENERATE_FORM: "student-enquiry-generate-form",
		API_URN_EDIT_ENQUIRY: "student-enquiry-edit",
		API_URN_UPDATE_ENQUIRY: "student-enquiry-update",
		API_URN_SHOW_ENQUIRY: "student-enquiry-show",
		API_URN_GET_ENQUIRY_LIST: "student-enquiry-table-data",
		API_URN_DELETE_ENQUIRY: "student-enquiry-destroy",
		API_URN_EXPORT_ENQUIRY: "export-enquiry-csv",
		API_URN_IMPORT_ENQUIRY: "import-enquiry-csv",
		API_URN_ENQUIRY_FOLLOWUP_UPDATE: "enquiry-followUp-trans",
		API_URN_ENQUIRY_FOLLOWUP_LEAD_STAGE_DROPDOWN: "enquiry-lead-stage-dropdown",
		API_URN_ENQUIRY_CONVERT: "enquiry-convert",
		API_URN_ENQUIRY_CONVERT_PRE_ADMISSION: "enquiry-admission-student-config",
		API_URN_PRE_ADMISSION_STUDENT_GET_PAYMENT_STATUS: "student-admission-get-payment",
		API_URN_ENQUIRY_DROP: "enquiry-drop",
		API_URN_ENQUIRY_SEND_SMS: "enquiry-send-sms",
		API_URN_ENQUIRY_SEND_EMAIL: "enquiry-send-email",
		API_URN_ENQUIRY_SOURCE_CHANGE_STATUS: "enquiry-source-change-status",
		API_URN_ENQUIRY_LEAD_STATUS_CHANGE_ADMIN: "enquiry-lead-status-change",

		API_URN_ENQUIRY_LEAD_STATUS_STORE_ADMIN: "enquiry-lead-status-store",
		API_URN_ENQUIRY_LEAD_STATUS_SHOW_ADMIN: "enquiry-lead-status-show",
		API_URN_ENQUIRY_LEAD_STATUS_EDIT_ADMIN: "enquiry-lead-status-edit",
		API_URN_ENQUIRY_LEAD_STATUS_UPDATE_ADMIN: "enquiry-lead-status-update",
		API_URN_ENQUIRY_LEAD_STATUS_TABLE_DATA_ADMIN: "enquiry-lead-status-table-data",
		API_URN_ENQUIRY_LEAD_STATUS_DESTROY_ADMIN: "enquiry-lead-status-destroy",

		API_URN_VEIW_STUDENT_ENQUIRY_FORM: "student-enquiry-form-view",
		API_URN_UPDATE_STUDENT_ENQUIRY_FORM: "student-enquiry-form-update",
		API_URN_ADD_GUEST_ADMISSION_ENQUIRY: "guest-admission-enquiry",

		API_URN_ENQUIRY_SETTING_UPDATE_ADMIN: "enquiry-setting-update",
		API_URN_ENQUIRY_SETTING_SHOW_ADMIN: "enquiry-setting-show",

		// Enquiry pipelines (Node): franchise-controlled pipelines / stages and dropped reasons
		API_URN_ENQUIRY_PIPELINE_TABLE_DATA_FRANCHISE: "franchise/enquiry-pipeline-table-data",
		API_URN_ENQUIRY_PIPELINE_SHOW_FRANCHISE: "franchise/enquiry-pipeline-show",
		API_URN_ENQUIRY_PIPELINE_DROPDOWN_FRANCHISE: "franchise/enquiry-pipeline-dropdown",
		API_URN_ENQUIRY_PIPELINE_STORE_FRANCHISE: "franchise/enquiry-pipeline-store",
		API_URN_ENQUIRY_PIPELINE_UPDATE_FRANCHISE: "franchise/enquiry-pipeline-update",
		API_URN_ENQUIRY_PIPELINE_DESTROY_FRANCHISE: "franchise/enquiry-pipeline-destroy",
		API_URN_ENQUIRY_PIPELINE_BRANCH_DEFAULT_UPDATE_FRANCHISE: "franchise/enquiry-pipeline-branch-default-update",
		API_URN_ENQUIRY_PIPELINE_BRANCH_ASSIGN_FRANCHISE: "franchise/enquiry-pipeline-branch-assign",
		API_URN_ENQUIRY_PIPELINE_BRANCH_REMOVE_FRANCHISE: "franchise/enquiry-pipeline-branch-remove",
		API_URN_ENQUIRY_STAGE_HISTORY_FRANCHISE: "franchise/enquiry-stage-history",
		API_URN_ENQUIRY_DROP_REASON_TABLE_DATA_FRANCHISE: "franchise/enquiry-drop-reason-table-data",
		API_URN_ENQUIRY_DROP_REASON_DROPDOWN_FRANCHISE: "franchise/enquiry-drop-reason-dropdown",
		API_URN_ENQUIRY_DROP_REASON_EDIT_FRANCHISE: "franchise/enquiry-drop-reason-edit",
		API_URN_ENQUIRY_DROP_REASON_STORE_FRANCHISE: "franchise/enquiry-drop-reason-store",
		API_URN_ENQUIRY_DROP_REASON_UPDATE_FRANCHISE: "franchise/enquiry-drop-reason-update",
		API_URN_ENQUIRY_DROP_REASON_DESTROY_FRANCHISE: "franchise/enquiry-drop-reason-destroy",
		API_URN_ENQUIRY_PIPELINE_TABLE_DATA_ADMIN: "enquiry-pipeline-table-data",
		API_URN_ENQUIRY_PIPELINE_DROPDOWN_ADMIN: "enquiry-pipeline-dropdown",
		API_URN_ENQUIRY_STAGE_UPDATE_ADMIN: "enquiry-stage-update",
		API_URN_ENQUIRY_COUNSELLOR_UPDATE_ADMIN: "enquiry-counsellor-update",
		API_URN_ENQUIRY_STAGE_HISTORY_ADMIN: "enquiry-stage-history",
		API_URN_ENQUIRY_DROP_REASON_DROPDOWN_ADMIN: "enquiry-drop-reason-dropdown",
		API_URN_ENQUIRY_DROP_REASON_TABLE_DATA_ADMIN: "enquiry-drop-reason-table-data",
		API_URN_ENQUIRY_FOLLOWUP_TABLE_DATA_ADMIN: "enquiry-followup-table-data",
		API_URN_ENQUIRY_FOLLOWUP_LIST_ADMIN: "enquiry-followup-list",
		API_URN_ENQUIRY_FOLLOWUP_STORE_ADMIN: "enquiry-followup-store",
		API_URN_ENQUIRY_FOLLOWUP_DONE_ADMIN: "enquiry-followup-done",
		API_URN_ENQUIRY_FOLLOWUP_CANCEL_ADMIN: "enquiry-followup-cancel",
		API_URN_ENQUIRY_FOLLOWUP_RESCHEDULE_ADMIN: "enquiry-followup-reschedule",
		API_URN_ENQUIRY_FOLLOWUP_ASSIGNEE_DROPDOWN_ADMIN: "enquiry-followup-assignee-dropdown",
		API_URN_ENQUIRY_FOLLOWUP_TYPE_DROPDOWN_ADMIN: "enquiry-followup-type-dropdown",
		API_URN_ENQUIRY_FOLLOWUP_TABLE_DATA_FRANCHISE: "franchise/enquiry-followup-table-data",
		API_URN_ENQUIRY_FOLLOWUP_LIST_FRANCHISE: "franchise/enquiry-followup-list",
		API_URN_ENQUIRY_VISIBILITY_SETTING_EDIT_FRANCHISE: "franchise/enquiry-visibility-setting-edit",
		API_URN_ENQUIRY_VISIBILITY_SETTING_STORE_FRANCHISE: "franchise/enquiry-visibility-setting-store",
		API_URN_ENQUIRY_FOLLOWUP_ASSIGNEE_DROPDOWN_FRANCHISE: "franchise/enquiry-followup-assignee-dropdown",
		API_URN_ENQUIRY_FOLLOWUP_TYPE_DROPDOWN_FRANCHISE: "franchise/enquiry-followup-type-dropdown",
		API_URN_ENQUIRY_STAGE_UPDATE_FRANCHISE: "franchise/enquiry-stage-update",
		API_URN_ENQUIRY_FOLLOWUP_STORE_FRANCHISE: "franchise/enquiry-followup-store",
		API_URN_ENQUIRY_FOLLOWUP_DONE_FRANCHISE: "franchise/enquiry-followup-done",
		API_URN_ENQUIRY_FOLLOWUP_CANCEL_FRANCHISE: "franchise/enquiry-followup-cancel",
		API_URN_ENQUIRY_FOLLOWUP_RESCHEDULE_FRANCHISE: "franchise/enquiry-followup-reschedule",
		// Kanban board (Node): each stage's first enquiries and every stage's count
		API_URN_ENQUIRY_KANBAN_LIST_ADMIN: "enquiry-kanban-list",
		API_URN_ENQUIRY_KANBAN_LIST_FRANCHISE: "franchise/enquiry-kanban-list",
		// Follow-up log (Node): outcome, note, an optional stage move and the next follow-up
		API_URN_ENQUIRY_FOLLOWUP_LOG_ADMIN: "enquiry-followup-log",
		API_URN_ENQUIRY_FOLLOWUP_LOG_FRANCHISE: "franchise/enquiry-followup-log",
		// Counsellor teams (Node, school admin only) and whom this login may set as counsellor
		API_URN_ENQUIRY_COUNSELLOR_TEAM_LIST_ADMIN: "enquiry-counsellor-team-list",
		API_URN_ENQUIRY_COUNSELLOR_TEAM_STORE_ADMIN: "enquiry-counsellor-team-store",
		API_URN_ENQUIRY_COUNSELLOR_TEAM_UPDATE_ADMIN: "enquiry-counsellor-team-update",
		API_URN_ENQUIRY_COUNSELLOR_TEAM_DESTROY_ADMIN: "enquiry-counsellor-team-destroy",
		API_URN_ENQUIRY_COUNSELLOR_DROPDOWN_ADMIN: "enquiry-counsellor-dropdown",
		// Guest form behind a branch's QR code or link (Node): the parent's own calls, then the
		// branch's settings and the terms accepted on an enquiry
		API_URN_GUEST_ENQUIRY_FORM_CONFIG: "guest-enquiry-form-config",
		API_URN_GUEST_ENQUIRY_STORE: "guest-enquiry-store",
		API_URN_GUEST_ENQUIRY_OTP_SEND: "guest-enquiry-otp-send",
		API_URN_GUEST_ENQUIRY_OTP_VERIFY: "guest-enquiry-otp-verify",
		API_URN_ENQUIRY_GUEST_SETTING_SHOW_ADMIN: "enquiry-guest-setting-show",
		API_URN_ENQUIRY_GUEST_SETTING_UPDATE_ADMIN: "enquiry-guest-setting-update",
		API_URN_ENQUIRY_GUEST_TERMS_SHOW_ADMIN: "enquiry-guest-terms-show",
		API_URN_ENQUIRY_GUEST_TERMS_SHOW_FRANCHISE: "franchise/enquiry-guest-terms-show",
	};

	const config_meet = {
		// Api urns
		API_URN_GET_VIRTUAL_MEET_LIST_ADMIN: "meeting-table-data",
		API_URN_DELETE_VIRTUAL_MEET_ADMIN: "meeting-destroy",
		API_URN_EDIT_VIRTUAL_MEET_ADMIN: "meeting-edit",
		API_URN_UPDATE_VIRTUAL_MEET_ADMIN: "meeting-update",
		API_URN_ADD_VIRTUAL_MEET_ADMIN: "meeting-store",
		API_URN_VIEW_VIRTUAL_MEET_ADMIN: "meeting-show",
		API_URN_VIEW_VIRTUAL_SINGLE_MEET_ADMIN: "meeting-single-show",
		API_URN_VIRTUAL_MEETING_CALENDER_ADMIN: "meeting-calendar",
		API_URN_VIRTUAL_MEETING_SHOW_PARTICIPANTS_ADMIN: "meeting-show-participants",
		API_URN_VIRTUAL_MEETING_SHOW_OCCURRENCE_ADMIN: "meeting-show-occurrence",
		API_URN_VIRTUAL_MEETING_SHOW_ATTENDANCE_OCCURRENCE_ADMIN: "meeting-show-occurrence-participants",
		API_URN_VIRTUAL_MEETING_DESTROY_SINGLE_ADMIN: "meeting-single-destroy",
		API_URN_VIRTUAL_MEETING_CANCEL_ADMIN: "meeting-cancel",
		API_URN_VIRTUAL_MEETING_JOIN_ADMIN: "meeting-join",
		API_URN_VIRTUAL_MEETING_SINGLE_SHOW: "meeting-single-edit",
		API_URN_VIRTUAL_MEETING_SINGLE_UPDATE: "meeting-single-update",
		API_URN_VIRTUAL_MEETING_SINGLE_FOLLOWING_UPDATE: "meeting-following-update",
		API_URN_VIRTUAL_MEETING_SINGLE_CANCEL: "meeting-single-cancel",

		API_URN_GET_VIRTUAL_MEET_LIST_PARENT: "student/meeting/list",
		API_URN_GET_ARCHIVED_VIRTUAL_MEET_LIST_PARENT:
			"student/meeting/list/archieved",
		API_URN_VIRTUAL_MEETING_SHOW_PARENT: "student/meeting/show"
	};

	const config_student = {
		// Api urns
		API_URN_GET_STUDENT_LIST_ADMIN: "student-table-data",
		API_URN_GET_PRE_ADMISSION_STUDENT_LIST_ADMIN: "student-admission-table-data",
		API_URN_GET_PRE_ADMISSION_STUDENT_EXTEND_EXPIRY_ADMIN: "student-admission-extend-expiry",
		API_URN_GET_PRE_ADMISSION_STUDENT_ADMISSION_DEACTIVATE_ADMIN: "student-admission-deactivate",
		API_URN_GET_PRE_ADMISSION_STUDENT_SEND_ALERT_ADMIN: "student-admission-send-alert",
		API_URN_GET_STUDENT_FORM_SETTINGS_ADMIN: "school/student-form-detail",
		API_URN_ADD_STUDENT_ADMIN: "student-store",
		API_URN_ADD_DYNAMIC_STUDENT_ADMIN: "dynamic-form/student-store",
		API_URN_EDIT_DYNAMIC_STUDENT_ADMIN: "dynamic-form/student-edit",
		API_URN_SHOW_DYNAMIC_STUDENT_ADMIN: "dynamic-form/student-show",
		API_URN_UPDATE_DYNAMIC_STUDENT_ADMIN: "dynamic-form/student-update",
		API_URN_GET_EX_STUDENT_ADMIN: "ex-student-table-data",
		API_URN_EX_STUDENT_DROPDOWN_ADMIN: "ex-student-drop-down",
		API_URN_ADD_EX_STUDENT_ADMIN: "student-leave-form",
		API_URN_EDIT_STUDENT_ADMIN: "student-edit",
		API_URN_STUDENT_CHANGE_DIVISION_ADMIN: "student-change-division",
		API_URN_VIEW_STUDENT_ADMIN: "student-show",
		API_URN_STUDENT_BONAFIDE_HEADER_SIGNATURE_STORE_ADMIN: "transfer-certificate-signature-store",
		API_URN_STUDENT_BONAFIDE_HEADER_SIGNATURE_SHOW_ADMIN: "transfer-certificate-signature-edit",
		API_URN_STUDENT_BONAFIDE_HEADER_DELETE_ADMIN: "transfer-certificate-destroy-school-header",
		API_URN_STUDENT_BONAFIDE_SIGNATURE_DELETE_ADMIN: "transfer-certificate-destroy-Bonafide-signature",
		API_URN_UPDATE_STUDENT_ADMIN: "student-update",
		API_URN_VIEW_STUDENTS_RIGHTS: "student-rights",
		API_URN_UPDATE_STUDENTS_RIGHTS: "student-rights-update",
		API_URN_GET_STUDENT_DELETE_HISTORY_ADMIN: "student-delete-history",
		API_URN_RESTORE_STUDENT_ADMIN: "student-restore",
		API_URN_DELETE_STUDENT_ADMIN: "student-destroy",
		API_URN_STUDENT_GENERATE_QRCODE_ADMIN: "student-generate-qr-code",
		API_URN_STUDENT_DOCUMENT_DESTROY_ADMIN: "student-document-destroy",
		API_URN_STUDENT_CHANGE_STATUS_ADMIN: "student-change-status",
		API_URN_STUDENT_CHANGE_RTE_STATUS_ADMIN: "student-change-rte",
		API_URN_STUDENT_UPGRADE_ADMIN: "student-upgrade",
		API_URN_STUDENT_MULTIPLE_UPGRADE_ADMIN: "student-upgrade-multi",
		API_URN_STUDENT_SEND_DETAIL_ADMIN: "student-send-detail",
		API_URN_STUDENT_IMPORT_CSV_ADMIN: "student-import-csv",
		API_URN_STUDENT_EXPORT_ALL_ADMIN: "student-export-all",
		API_URN_STUDENT_EXPORT_ALL_PROFILE_PHOTO_ADMIN: "student-export-all-profile",
		API_URN_STUDENT_APPLY_CLASS_FEE_ADMIN: "student-apply-class-fee",
		API_URN_STUDENT_APPLY_CLASS_FEE_CONFIRMATION_ADMIN: "admission-dropdown",
		API_URN_STUDENT_CHANGE_PASSWORD_ADMIN: "student-change-password",
		API_URN_STUDENT_SHOW_MULTIPLE_ADMIN: "student-show-multiple",
		API_URN_MULTIPLE_STUDENT_CHANGE_DIVISION: "multi-student-change-division",
		API_URN_STUDENT_EXPORT_RFID_ADMIN: "student-export-rfid",
		API_URN_STUDENT_STATS_OVERVIEW_ADMIN: "student-stats-overview",
		API_URN_STUDENT_STATS_CLASSWISH_ADMIN: "student-stats-classwish",
		API_URN_EXPORT_STUDENT_FIELD_DROPDOWN_ADMIN: "export-student-field-dropdown",
		API_URN_EXPORT_UPDATE_STUDENT_LIST_ADMIN: "export-update-student-list",
		API_URN_IMPORT_UPDATE_STUDENT_CSV_ADMIN: "import-update-student-csv",
		API_URN_STUDENT_CHANGE_VERIFIED: "student-change-verified",

		API_URN_STUDENT_ID_CARD_SETTING_STORE: "card-setting-student-store",
		API_URN_FRANCHISE_STUDENT_ID_CARD_SETTING_STORE: "franchise/card-setting-student-store",
		API_URN_FRANCHISE_STUDENT_ID_CARD_SETTING_SHOW: "franchise/card-setting-student-show",
		API_URN_STUDENT_ID_CARD_SETTING_SHOW: "card-setting-student-show",
		API_URN_STUDENT_FORM_SETTINGS_SHOW: "franchise/student-form-edit",
		API_URN_STUDENT_FORM_SETTINGS_UPDATE: "franchise/student-form-update",
		API_URN_STUDENT_FORM_SETTINGS_ATTRIBUTE_DELETE: "franchise/delete-student-form-field",

		API_URN_FRANCHISESTUDENT_AEP_SETTING_STORE: "franchise/student-aep-setting/store-update",
		API_URN_FRANCHISE_STUDENT_AEP_SETTING_SHOW: "franchise/student-aep-setting/edit",

		API_URN_STUDENT_AMISSION_STORE: "admission-store",
		API_URN_STUDENT_AMISSION_DESTORY: "admission-destroy",
		API_URN_STUDENT_AMISSION_TABLE_LIST_DATA: "admission-table-data",
		API_URN_STUDENT_AMISSION_EXTEND_EXPIRY: "admission-extend",
		API_URN_STUDENT_AMISSION_DETAIL_SHOW: "admission-show",
		API_URN_STUDENT_AMISSION_STATUS: "admission-change-status",
		API_URN_STUDENT_AMISSION_STUDENT_CHANGE_STATUS: "admission-student-change-status",
		API_URN_GET_STUDENT_AMISSION_RECEIPT_DATA: "get-admission-receipt-data",
		API_URN_STUDENT_AMISSION_FEE_COLLECT: "admission-collect",
		API_URN_STUDENT_AMISSION_SETTLEMENT_CONFIRMATION: "settlement-confirmation",
		API_URN_STUDENT_AMISSION_CONFIRMATION_ADD_STUDENT: "admission-add-student",
		API_URN_STUDENT_AMISSION_CONFIRMATION_UPDATE_STUDENT: "admission-update-student",
		API_URN_STUDENT_AMISSION_CONFIRMATION_DELETE_STUDENT: "admission-delete-student",
		API_URN_STUDENT_AMISSION_STUDENT_CHANGE_STATUS_CONFIRM: "admin/admission-accept",
		API_URN_STUDENT_AMISSION_STUDENT_CHANGE_STATUS_CANCEL: "admin/admission-reject",

		API_URN_STUDENT_AMISSION_PARENT_ADMISSION_UPDATE_REMINDER_DATE: "parent/admission-update-reminder-date",
		API_URN_STUDENT_AMISSION_PARENT_GET_ADMISSION_DETAIL: "parent/get-admission-detail",
		API_URN_STUDENT_AMISSION_PARENT_ACCEPT_ADMISSION: 'parent/admission-accept',
		API_URN_STUDENT_AMISSION_PARENT_REJECT_ADMISSION: 'parent/admission-reject',

		API_URN_STUDENT_TC_FROM_SETTINGS_SHOW: "transfer-certificate-form-setting-show",
		API_URN_STUDENT_TC_FROM_SETTINGS_UPDATE: "transfer-certificate-form-setting-update"
	};

	const config_e_learning = {
		// ----------------------------- E-Learning Category API's Admin ----------------------------- //
		API_URN_GET_CATEGORY_LIST_ADMIN: "tutorial-category-table-data",
		API_URN_DELETE_CATEGORY_ADMIN: "tutorial-category-destroy",
		API_URN_EDIT_CATEGORY_ADMIN: "tutorial-category-edit",
		API_URN_UPDATE_CATEGORY_ADMIN: "tutorial-category-update",
		API_URN_ADD_CATEGORY_ADMIN: "tutorial-category-store",
		API_URN_VIEW_CATEGORY_ADMIN: "tutorial-category-show",
		API_URN_DELETE_TUTORIAL_DOCUMENT_ADMIN: "tutorial-destroy-document",
		// ----------------------------- E-Learning Tutorial API's Admin ----------------------------- //
		API_URN_GET_TUTORIAL_LIST_ADMIN: "tutorial-table-data",
		API_URN_DELETE_TUTORIAL_ADMIN: "tutorial-destroy",
		API_URN_EDIT_TUTORIAL_ADMIN: "tutorial-edit",
		API_URN_UPDATE_TUTORIAL_ADMIN: "tutorial-update",
		API_URN_ADD_TUTORIAL_ADMIN: "tutorial-store",
		API_URN_VIEW_TUTORIAL_ADMIN: "tutorial-show",
		API_URN_TUTORIAL_DESTROY_LINK_ADMIN: "tutorial-destroy-link",
		// ----------------------------- E-Learning Assessment API's Admin ----------------------------- //
		API_URN_GET_ASSESSMENT_LIST_ADMIN: "assessment-table-data",
		API_URN_DELETE_ASSESSMENT_ADMIN: "assessment-destroy",
		API_URN_EDIT_ASSESSMENT_ADMIN: "assessment-edit",
		API_URN_UPDATE_ASSESSMENT_ADMIN: "assessment-update",
		API_URN_ADD_ASSESSMENT_ADMIN: "assessment-store",
		API_URN_VIEW_ASSESSMENT_ADMIN: "assessment-show",
		// ----------------------------- E-Learning Result Setting API's Admin ----------------------------- //
		API_URN_GET_RESULT_SETTING_LIST_ADMIN: "result-setting-table-data",
		API_URN_DELETE_RESULT_SETTING_ADMIN: "result-setting-destroy",
		API_URN_EDIT_RESULT_SETTING_ADMIN: "result-setting-edit",
		API_URN_UPDATE_RESULT_SETTING_ADMIN: "result-setting-update",
		API_URN_ADD_RESULT_SETTING_ADMIN: "result-setting-store",
		API_URN_VIEW_RESULT_SETTING_ADMIN: "result-setting-show",
		// ----------------------------- E-Learning Subject API's Parent ----------------------------- //
		API_URN_GET_ELEARNING_SUBJECT_LIST_PARENT: "student/elarning/subject",
		API_URN_GET_ELEARNING_CATEGORY_LIST_PARENT: "student/elarning/category",
		API_URN_GET_ELEARNING_VIDEO_LIST_PARENT: "student/elarning/video",
		// ----------------------------- E-Learning Assessment API's Parent ----------------------------- //
		API_URN_GET_ASSESSMENT_LIST_PARENT: "student/elarning/assessment",
		API_URN_GET_ASSESSMENT_QUESTIONS_LIST_PARENT:
			"student/elarning/assessment/questions",
		API_URN_GET_ASSESSMENT_START_PARENT: "student/elarning/assessment/start",
		API_URN_ASSESSMENT_SUBMIT_PARENT:
			"student/elarning/assessment/submit/question",
		API_URN_GET_ASSESSMENT_END_PARENT: "student/elarning/assessment/end",
		API_URN_CHECK_ASSESSMENT_STATUS_PARENT:
			"student/elarning/check/assessment/status",
		// ----------------------------- E-Learning Result Format API's Admin ----------------------------- //
		API_URN_GET_RESULT_FORMAT_ADMIN: "get-result-format",
		API_URN_UPDATE_RESULT_FORMAT_ADMIN: "update-result-format",
		// ----------------------------- E-Learning Assessment Leaderboard API's Admin ----------------------------- //
		API_URN_GET_ASSESSMENT_LEADERBOARD_ADMIN:
			"student/elarning/assessment/leaderboard",
		API_URN_STUDENT_ASSESSMENT_RESET_ADMIN: "student-assessment-reset",
		// ----------------------------- E-Learning Digital Content API's Admin ----------------------------- //
		API_URN_ADD_DIGITAL_CONTENT: "digital-content-store",
		API_URN_GET_DIGITAL_CONTENT_LIST: "digital-content-table-data",
		API_URN_EDIT_DIGITAL_CONTENT: "digital-content-edit",
		API_URN_UPDATE_DIGITAL_CONTENT: "digital-content-update",
		API_URN_DELETE_DIGITAL_CONTENT: "digital-content-destroy",

		API_URN_E_LEARNING_DIGITAL_CONTENT: "student/elarning/digital-content",

		// ----------------------------- E-Learning Tutorial API's Franchise -------------------------------------- //
		API_URN_GET_TUTORIAL_LIST_FRANCHISE: "franchise/tutorial-table-data",
		API_URN_DELETE_TUTORIAL_FRANCHISE: "franchise/tutorial-destroy",
		API_URN_EDIT_TUTORIAL_FRANCHISE: "franchise/tutorial-edit",
		API_URN_UPDATE_TUTORIAL_FRANCHISE: "franchise/tutorial-update",
		API_URN_ADD_TUTORIAL_FRANCHISE: "franchise/tutorial-store",
		API_URN_VIEW_TUTORIAL_FRANCHISE: "franchise/tutorial-show",
		API_URN_TUTORIAL_DESTROY_LINK_FRANCHISE: "franchise/tutorial-destroy-link",
		API_URN_DELETE_DOCUMENT_FRANCHISE: "franchise/tutorial-destroy-document",
		API_URN_SUBJECT_DROPDOWN: "subject-dropdown",
		API_URN_E_LEARNING_BRANCH_DROPDOWN_FRANCHISE: "franchise/e-learning-branch-dropdown",


		// ----------------------------- E-Learning Category API's Franchise ----------------------------- //
		API_URN_GET_CATEGORY_LIST_FRANCHISE: "franchise/tutorial-category-table-data",
		API_URN_DELETE_CATEGORY_FRANCHISE: "franchise/tutorial-category-destroy",
		API_URN_EDIT_CATEGORY_FRANCHISE: "franchise/tutorial-category-edit",
		API_URN_UPDATE_CATEGORY_FRANCHISE: "franchise/tutorial-category-update",
		API_URN_ADD_CATEGORY_FRANCHISE: "franchise/tutorial-category-store",
		API_URN_VIEW_CATEGORY_FRANCHISE: "franchise/tutorial-category-show",
		API_URN_VIEW_CATEGORY_DROPDOWN_FRANCHISE: "franchise/tutorial-category-dropdown",

		// ----------------------------- E-Learning Digital Content API's Franchise ----------------------------- //
		API_URN_ADD_DIGITAL_CONTENT_FRANCHISE: "franchise/digital-content-store",
		API_URN_GET_DIGITAL_CONTENT_LIST_FRANCHISE: "franchise/digital-content-table-data",
		API_URN_EDIT_DIGITAL_CONTENT_FRANCHISE: "franchise/digital-content-edit",
		API_URN_UPDATE_DIGITAL_CONTENT_FRANCHISE: "franchise/digital-content-update",
		API_URN_DELETE_DIGITAL_CONTENT_FRANCHISE: "franchise/digital-content-destroy",

	};

	const config_insta = {
		API_URN_GET_INSTA_CATEGORY_LIST_ADMIN: "insta-category-table-data",
		API_URN_DELETE_INSTA_CATEGORY_ADMIN: "insta-category-destroy",
		API_URN_EDIT_INSTA_CATEGORY_ADMIN: "insta-category-edit",
		API_URN_UPDATE_INSTA_CATEGORY_ADMIN: "insta-category-update",
		API_URN_ADD_INSTA_CATEGORY_ADMIN: "insta-category-store",

		API_URN_GET_INSTA_ALERT_LIST_ADMIN: "insta-alert-table-data",
		API_URN_DELETE_INSTA_ALERT_ADMIN: "insta-alert-destroy",
		API_URN_EDIT_INSTA_ALERT_ADMIN: "insta-alert-edit",
		API_URN_UPDATE_INSTA_ALERT_ADMIN: "insta-alert-update",
		API_URN_ADD_INSTA_ALERT_ADMIN: "insta-alert-store",
		API_URN_VIEW_INSTA_ALERT_ADMIN: "insta-alert-show",

		API_URN_GET_INSTA_ALERT_LIST_PARENT: "student/insta-alert/list",
		API_URN_GET_ENHANCE_TEXT: "enhance-text",
		API_URN_INSTA_ALERT_UPDATE_IS_PINNED: "insta-alert-update-is-pinned",
	};

	const config_activity_center = {
		API_URN_ADD_ACTIVITY_CENTER: "activity-center-add",
		API_URN_EDIT_ACTIVITY_CENTER: "activity-center-edit",
		API_URN_VIEW_ACTIVITY_CENTER: "activity-center-view",
		API_URN_UPDATE_ACTIVITY_CENTER: "activity-center-update",
		API_URN_DELETE_ACTIVITY_CENTER: "activity-center-destroy",
		API_URN_GET_ACTIVITY_CENTER_LIST: "activity-center-list",
		API_URN_GET_ACTIVITY_CENTER_DROPDOWN_LIST: "activity-center-dropdown",

		API_URN__ACTIVITY_CENTER_ALLOCATE_STUDENT: "activity-student-assign-add",
		API_URN__ACTIVITY_CENTER_DEALLOCATE_STUDENT: "activity-student-assign-delete",
		API_URN__ACTIVITY_CENTER_ALLOCATE_STUDENT_LIST: "activity-student-allocate-list",
		API_URN__ACTIVITY_CENTER_DEALLOCATE_STUDENT_LIST: "activity-student-deallocate-list",

		API_URN__ACTIVITY_CENTER_STUDENT_ATTENDANCE_LIST: "activity-student-attendance-list",
		API_URN__ACTIVITY_CENTER_STUDENT_ATTENDANCE_MARK: "activity-student-attendance-store",
	}

	const config_daycare = {
		API_URN_GET_DAYCARE_CATEGORY_LIST_ADMIN: "daycare-category-table-data",
		API_URN_DELETE_DAYCARE_CATEGORY_ADMIN: "daycare-category-destroy",
		API_URN_EDIT_DAYCARE_CATEGORY_ADMIN: "daycare-category-edit",
		API_URN_UPDATE_DAYCARE_CATEGORY_ADMIN: "daycare-category-update",
		API_URN_ADD_DAYCARE_CATEGORY_ADMIN: "daycare-category-store",
		API_URN_VIEW_DAYCARE_CATEGORY_ADMIN: "daycare-category-show",
		API_URN_DAYCARE_DROPDOWN_CATEGORY_ADMIN: "daycare-category-dropdown",

		API_URN_ALLOCATE_STUDENT_LIST_ADMIN: "allocate-student-table-data",
		API_URN_ALLOCATE_STUDENT_ADD_ADMIN: "allocate-student-store",
		API_URN_DEALLOCATE_STUDENT_LIST_ADMIN: "deallocate-student-table-data",
		API_URN_DEALLOCATE_STUDENT_DESTROY_ADMIN: "deallocate-student-destroy",
		API_URN_REALLOCATE_STUDENT_ADMIN: "re-allocate-student-update",

		API_URN_GET_DAYCARE_IN_LIST_ADMIN: "student-daycare-in-table-data",
		API_URN_GET_DAYCARE_OUT_LIST_ADMIN: "student-daycare-out-table-data",
		API_URN_DAYCARE_IN_STORE_ADMIN: "student-daycare-in-store",
		API_URN_DAYCARE_OUT_UPDATE_ADMIN: "student-daycare-out-update",

		API_URN_STUDENT_GENERATE_BILL_STORE_ADMIN: "student-generate-bill-store",
		API_URN_STUDENT_GENERATE_BILL_FORM_DATA_ADMIN: "student-generate-bill-form-data",
		API_URN_STUDENT_BILL_DATA_ADMIN: "get-student-bill-data",
		API_URN_STUDENT_GENERATE_BILL_PRINT_DATA_ADMIN: "student-generate-bill-print-data",
		API_URN_STUDENT_GENERATE_BILL_QUATERWISE_ADMIN: "daycare-quater-month",

		API_URN_STUDENT_GENERATE_BILL_TABLE_DATA_ADMIN: "student-generate-bill-table-data",
		API_URN_STUDENT_GENERATE_BILL_APPROVED_TABLE_DATA_ADMIN: "student-generate-bill-approved-table-data",
		API_URN_STUDENT_GENERATE_BILL_PAID_TABLE_DATA_ADMIN: "student-generate-bill-paid-table-data",

		API_URN_DELETE_STUDENT_GENERATE_BILL_ADMIN: "delete-student-generate-bill",
		API_URN_DAYCARE_TIMING_STORE_UPDATE_ADMIN: "daycare-timing-store-update",
		API_URN_DAYCARE_TIMING_EDIT_ADMIN: "daycare-timing-edit",
		API_URN_DAYCARE_TABLE_DATA_PARENT: "student/daycare-table-data",
		API_URN_GET_DAYCARE_PACKAGE_PARENT: "student/get-daycare-package",

		API_URN_HISTORY_DATA_ADMIN: "student-in-out-history-table-data",
		API_URN_EDIT_HISTORY_DATA_ADMIN: "student-in-out-history-edit",
		API_URN_UPDATE_HISTORY_DATA_ADMIN: "student-in-out-history-update",
		API_URN_STUDENT_IN_OUT_HISTORY_DESTROY_ADMIN: "student-in-out-history-destroy",
		API_URN_STUDENT_IN_OUT_HISTORY_EXPORT_ADMIN: "student-in-out-history-export",

		API_URN_DAYCARE_SETTING_UPDATE_ADMIN: "daycare-setting-update",
		API_URN_DAYCARE_SETTING_SHOW_ADMIN: "daycare-setting-show",
		API_URN_DAYCARE_SETTING_DELETE_LOGO_ADMIN: "daycare-setting-destroy-logo",
		API_URN_DAYCARE_SETTING_DELETE_SIGNATURE_ADMIN: "daycare-setting-destroy-signature",

		API_URN_APPROVED_STUDENT_BILL_ADMIN: "approved-student-bill",
		API_URN_STUDENT_GENERATE_BILL_SHOW_ADMIN: "student-generate-bill-show",
		API_URN_COLLECT_STUDENT_DAYCARE_BILL_ADMIN: "collect-student-daycare-bill",

		API_URN_DAYCARE_REPORT_COLLECTION_TABLE_GET: 'daycare-collection-report-table-data',
		API_URN_DAYCARE_REPORT_PENDING_TABLE_GET: 'daycare-pending-report-table-data',
		API_URN_DAYCARE_REPORT_COLLECTION_EXPORT: 'daycare-collection-report-export',

		API_URN_DAYCARE_REPORT_SHOW_ADMIN: "daycare-report-show",
		API_URN_DAYCARE_REPORT_EDIT_ADMIN: "daycare-report-edit",
		API_URN_DAYCARE_REPORT_UPDATE_ADMIN: "daycare-report-update",
		API_URN_DAYCARE_REPORT_DESTROY_ADMIN: "daycare-report-destroy",
		API_URN_DAYCARE_REPORT_TABLE_DATA_ADMIN: "daycare-report-table-data",

		API_URN_DAYCARE_MOOD_SHOW_ADMIN: "daycare-mood-show",
		API_URN_DAYCARE_MOOD_EDIT_ADMIN: "daycare-mood-edit",
		API_URN_DAYCARE_MOOD_STORE_ADMIN: "daycare-mood-store",
		API_URN_DAYCARE_MOOD_UPDATE_ADMIN: "daycare-mood-update",
		API_URN_DAYCARE_MOOD_DESTROY_ADMIN: "daycare-mood-destroy",
		API_URN_DAYCARE_MOOD_DROPDOWN_ADMIN: "daycare-mood-dropdown",
		API_URN_DAYCARE_MOOD_TABLE_DATA_ADMIN: "daycare-mood-table-data",

		API_URN_DAYCARE_ROUTINE_SHOW_ADMIN: "daycare-routine-show",
		API_URN_DAYCARE_ROUTINE_EDIT_ADMIN: "daycare-routine-edit",
		API_URN_DAYCARE_ROUTINE_STORE_ADMIN: "daycare-routine-store",
		API_URN_DAYCARE_ROUTINE_UPDATE_ADMIN: "daycare-routine-update",
		API_URN_DAYCARE_ROUTINE_DESTROY_ADMIN: "daycare-routine-destroy",
		API_URN_DAYCARE_ROUTINE_DROPDOWN_ADMIN: "daycare-routine-dropdown",
		API_URN_DAYCARE_ROUTINE_TABLE_DATA_ADMIN: "daycare-routine-table-data",

		API_URN_DAYCARE_CONFIG_UPDATE_ADMIN: "daycare-config-update",
		API_URN_DAYCARE_CONFIG_SHOW_ADMIN: "daycare-config-show",
		API_URN_DAYCARE_CONFIG_DELETE_LOGO_ADMIN: "daycare-config-delete-logo",

		API_URN_DAYCARE_ACTIVITY_SHOW_ADMIN: "daycare-activity-show",
		API_URN_DAYCARE_ACTIVITY_EDIT_ADMIN: "daycare-activity-edit",
		API_URN_DAYCARE_ACTIVITY_STORE_ADMIN: "daycare-activity-store",
		API_URN_DAYCARE_ACTIVITY_UPDATE_ADMIN: "daycare-activity-update",
		API_URN_DAYCARE_ACTIVITY_DESTROY_ADMIN: "daycare-activity-destroy",
		API_URN_DAYCARE_ACTIVITY_DROPDOWN_ADMIN: "daycare-activity-dropdown",
		API_URN_DAYCARE_ACTIVITY_TABLE_DATA_ADMIN: "daycare-activity-table-data",

		API_URN_DAYCARE_DAILY_REPORT_IMPORT_ADMIN: "daily-report-import",
		API_URN_DAYCARE_DAILY_REPORT_EXPORT_ADMIN: "daily-report-export",

		API_URN_DAYCARE_DAILY_REPORT_TEMPLATE_STORE_ADMIN: "daycare-daily-report-template-store",
		API_URN_DAYCARE_DAILY_REPORT_TEMPLATE_DROPDOWN_ADMIN: "daycare-daily-report-template-dropdown",
		API_URN_DAYCARE_DAILY_REPORT_TEMPLATE_TABLE_DATA_ADMIN: "daycare-daily-report-template-table-data",
		API_URN_DAYCARE_DAILY_REPORT_TEMPLATE_DESTROY_ADMIN: "daycare-daily-report-template-destroy",
		API_URN_DAYCARE_DAILY_REPORT_TEMPLATE_UPDATE_ADMIN: "daycare-daily-report-template-update",
		API_URN_DAYCARE_DAILY_REPORT_TEMPLATE_EDIT_ADMIN: "daycare-daily-report-template-edit",
		API_URN_DAYCARE_DAILY_REPORT_GENERATE_CSV_ADMIN: "daycare-daily-report-generate-csv",
		API_URN_DAYCARE_DAILY_REPORT_SHOW_ADMIN: "daycare-daily-report-show",
		API_URN_DAYCARE_DAILY_REPORT_DESTROY_ADMIN: "daycare-daily-report-destroy",
		API_URN_DAYCARE_DAILY_REPORT_TABLE_DATA_ADMIN: "daycare-daily-report-table-data",
		API_URN_DAYCARE_DAILY_REPORT_IMPORT_CSV_ADMIN: "daycare-daily-report-import-csv",
		API_URN_STUDENT_GENERATE_BILL_EDIT_ADMIN: "student-generate-bill-edit",
		API_URN_STUDENT_GENERATE_BILL_UPDATE_ADMIN: "student-generate-bill-update",

		API_URN_DAYCARE_BILL_PAID_TABLE_DATA_PARENT: "student/daycare-bill-paid-table-data",
		API_URN_DAYCARE_BILL_PENDING_TABLE_DATA_PARENT: "student/daycare-bill-pending-table-data",
		API_URN_DAYCARE_DAILY_REPORT_CHANGE_STATUS_ADMIN: "daycare-daily-report-change-status",
		API_URN_DAYCARE_DAILY_REPORT_TABLE_DATA_PARENT: "student/daily-report-table-data",

		API_URN_DAYCARE_CATEGORY_EXPORT_ADMIN: "daycare-category-export",
		API_URN_DAYCARE_CATEGORY_IMPORT_ADMIN: "daycare-category-import",

		API_URN_DAYCARE_GST_SETTING_SHOW: "daycare-gst-setting-show",
		API_URN_DAYCARE_GST_SETTING_UPDATE: "daycare-gst-setting-update",

		API_URN_DAYCARE_STUDENT_REPORT: "daycare-student-report",
		API_URN_DAYCARE_BILLING_REPORT: "daycare-billing-report-table-data",
		API_URN_DAYCARE_BILLING_REPORT_SHOW: "daycare-billing-report-show",

		API_URN_DAYCARE_COMPANY_STORE: "daycare-company-store",
		API_URN_DAYCARE_SHOW_COMPANY: "daycare-company-show",
		API_URN_DAYCARE_EDIT_COMPANY_DETAIL: "daycare-company-edit",
		API_URN_DAYCARE_UPDATE_COMPANY_DETAIL: "daycare-company-update",
		API_URN_DAYCARE_DELETE_COMPANY_DETAIL: "daycare-company-destroy",
		API_URN_DAYCARE_GET_COMPANY_LIST: "daycare-company-table-data",
		API_URN_DAYCARE_GET_COMPANY_DROPDOWN_LIST: "daycare-company-dropdown",

		API_URN_DAYCARE_CORPORATE_BILL_GENERATE: "corporate-generate-bill-store",
		API_URN_DAYCARE_CORPORATE_BILL_LIST: "corporate-bill-list",
		API_URN_DAYCARE_CORPORATE_BILL_VIEW: "corporate-bill-view",
		API_URN_DAYCARE_CORPORATE_BILL_UPDATE: "corporate-bill-update",
		API_URN_DAYCARE_CORPORATE_BILL_DELETE: "corporate-bill-delete",
		API_URN_DAYCARE_CORPORATE_BILL_INVOICE_SEQUENCE: "corporate-bill-invoice-sequence",
		API_URN_DAYCARE_CORPORATE_BILLING_DETAIL: "corporate-billing-detail",
		API_URN_DAYCARE_CORPORATE_BILLING_COLLECT: "corporate-billing-collect",
		API_URN_DAYCARE_CORPORATE_BILL_HTML: "generate-corporate-bill-html",
		API_URN_DAYCARE_CORPORATE_BILL_RECURRING_RULE_DETAIL: "corporate-recurring-rule-detail",
		API_URN_DAYCARE_CORPORATE_BILL_RECURRING_RULE_STATE: "corporate-recurring-rule-state",
		API_URN_DAYCARE_CORPORATE_BILL_RECURRING_RULE_UPDATE: "corporate-recurring-rule-update",
		API_URN_DAYCARE_CORPORATE_BILL_RECURRING_RULES: "corporate-recurring-rules",
		API_URN_DAYCARE_CORPORATE_BILL_PUBLISH: "publish-corporate-bill",
	};

	const config_events = {
		API_URN_GET_EVENT_CATEGORY_LIST_ADMIN: "event-category-table-data",
		API_URN_DELETE_EVENT_CATEGORY_ADMIN: "event-category-destroy",
		API_URN_EDIT_EVENT_CATEGORY_ADMIN: "event-category-edit",
		API_URN_UPDATE_EVENT_CATEGORY_ADMIN: "event-category-update",
		API_URN_ADD_EVENT_CATEGORY_ADMIN: "event-category-store",
		API_URN_GET_EVENT_CATEGORY_DROPDOWN_ADMIN: "get-event-category-dropdown",

		API_URN_GET_EVENT_EXPORT_EXCEL_ADMIN: "event-export-Excel",
		API_URN_GET_EVENT_IMPORT_EXCEL_ADMIN: "event-import-event-excel",

		API_URN_GET_EVENT_LIST_ADMIN: "event-table-data",
		API_URN_DELETE_EVENT_ADMIN: "event-destroy",
		API_URN_EDIT_EVENT_ADMIN: "event-edit",
		API_URN_UPDATE_EVENT_ADMIN: "event-update",
		API_URN_ADD_EVENT_ADMIN: "event-store",
		API_URN_GET_EVENT_CALENDAR_ADMIN: "event-calendar",
		API_URN_VIEW_EVENT_ADMIN: "event-show",

		API_URN_SPECIAL_EVENT_TABLE_DATA_ADMIN: "special-event-table-data",
		API_URN_VIEW_SPECIAL_EVENT_ADMIN: "special-event-view",
		API_URN_SPECIAL_EVENT_STATUS_UPDATE_ADMIN: "event-change-status",
		API_URN_STUDENT_WISE_LIST_EVENT_REMARK_UPDATE_ADMIN: "special-event-remark-update",
		API_URN_VIEW_SPECIAL_EVENT_DELETE_ADMIN: "special-event-row-delete",
		API_URN_STUDENT_WISE_EVENT_TABLE_DATA_ADMIN: "student-wise-event-table-data",
		API_URN_VIEW_STUDENT_WISE_EVENT_ADMIN: "student-wise-event-view",

		API_URN_GET_EVENT_PARENT: "student/event",
		API_URN_GET_EVENT_LIST_PARENT: "student/event-table-data",
		API_URN_GET_EVENT_DETAILS_PARENT: "student/event-details",
	};

	const config_birthday = {
		API_URN_GET_TEACHER_BIRTHDAY: "get-teacher-birthday",
		API_URN_GET_STUDENT_BIRTHDAY: "get-student-birthday",
		API_URN_GET_ENQUIRY_BIRTHDAY: "get-enquiry-birthday",
		API_URN_GET_STUDENT_MOTHER_BIRTHDAY: "get-student-mother-birthday",
		API_URN_GET_STUDENT_FATHER_BIRTHDAY: "get-student-father-birthday",
		API_URN_SEND_SMS_STUDENT_BIRTHDAY_ADMIN: "send-sms-student-birthday",
		API_URN_SEND_SMS_STUDENT_MOTHER_BIRTHDAY_ADMIN: "send-sms-student-mother-birthday",
		API_URN_SEND_SMS_STUDENT_FATHER_BIRTHDAY_ADMIN: "send-sms-student-father-birthday",
		API_URN_SEND_SMS_STAFF_BIRTHDAY_ADMIN: "send-sms-staff-birthday",
		API_URN_SEND_SMS_ENQUIRY_BIRTHDAY_ADMIN: "send-sms-enquiry-birthday",
		API_URN_STORE_SETTING_ADMIN: "birthday-setting-store",
		API_URN_SHOW_SETTING_ADMIN: "birthday-setting-show",
		API_URN_BIRTHDAY_DELETE_LOGO_ADMIN: "birthday-setting-delete-logo",

		API_URN_BIRTHDAY_TEMPLATE_TABLE_DATA: "birthday-template-table-data",
		API_URN_BIRTHDAY_TEMPLATE_DROPDOWN: "birthday-template-dropdown",
		API_URN_BIRTHDAY_TEMPLATE_STORE: "birthday-template-store",
		API_URN_BIRTHDAY_TEMPLATE_EDIT: "birthday-template-edit",
		API_URN_BIRTHDAY_TEMPLATE_UPDATE: "birthday-template-update",
		API_URN_BIRTHDAY_TEMPLATE_DESTROY: "birthday-template-destroy",
	};

	const config_fee = {
		API_URN_GET_FEE_TYPE_LIST_ADMIN: "fee-type-table-data",
		API_URN_DELETE_FEE_TYPE_ADMIN: "fee-type-destroy",
		API_URN_EDIT_FEE_TYPE_ADMIN: "fee-type-edit",
		API_URN_UPDATE_FEE_TYPE_ADMIN: "fee-type-update",
		API_URN_ADD_FEE_TYPE_ADMIN: "fee-type-store",
		API_URN_VIEW_FEE_TYPE_ADMIN: "fee-type-show",

		API_URN_GET_FEE_FINE_LIST_ADMIN: "fee-fine-table-data",
		API_URN_DELETE_FEE_FINE_ADMIN: "fee-fine-destroy",
		API_URN_EDIT_FEE_FINE_ADMIN: "fee-fine-edit",
		API_URN_UPDATE_FEE_FINE_ADMIN: "fee-fine-update",
		API_URN_ADD_FEE_FINE_ADMIN: "fee-fine-store",

		API_URN_GET_FEE_CONFIG_LIST_ADMIN: "fee-configuration-table-data",
		API_URN_DELETE_FEE_CONFIG_ADMIN: "fee-configuration-destroy",
		API_URN_EDIT_FEE_CONFIG_ADMIN: "fee-configuration-edit",
		API_URN_UPDATE_FEE_CONFIG_ADMIN: "fee-configuration-update",
		API_URN_ADD_FEE_CONFIG_ADMIN: "fee-configuration-store",
		API_URN_FEE_MANAGEMENT_ADMIN_FEE_CUSTOMIZE_SETTING_EDIT: "franchise/configration/fee-customize-setting-edit",
		API_URN_GET_STUDENT_FEE_ADMIN: "student-fee-show",
		API_URN_GET_STUDENT_FEE_PRINT_ADMIN: "student-fee-print-list",
		API_URN_GET_STUDENT_FEE_SCHEDULE_ADMIN: "student-fee-schedule-form-data",
		API_URN_ADD_STUDENT_CUSTOMIZE_SCHEDULE_FEE: "add-student-customize-schedule-fee",
		API_URN_GET_STUDENT_LATE_FEE_SCHEDULE_ADMIN: "student-schedule-late-fee",
		API_URN_ADD_STUDENT_FEE_ADMIN: "student-fee-store",
		API_URN_DELETED_STUDENT_FEE_CONFIGURATION_ADMIN: "remove-student-fee-configration",
		API_URN_ADD_STUDENT_FEE_LIST_ADMIN: "student-fee-table-data",

		API_URN_DELETE_STUDENT_FEE_LIST_ADMIN: "delete-student-fee-table-data",
		API_URN_STUDENT_FEE_COLLECTION_REPORT_ADMIN: "student-collection-fee-report",
		API_URN_STUDENT_FEE_PENDING_REPORT_ADMIN: "student-pending-fee-report",
		API_URN_STUDENT_FEE_INSTALLMENT_DATA_ADMIN: "student-installment-data",
		API_URN_STUDENT_FEE_TYPE_REPORT_ADMIN: "fee-type-report",
		API_URN_STUDENT_FEE_INSTALLMENT_DATA_FEE_TYPE_EXPORT_ADMIN: "fee-type-export",
		API_URN_STUDENT_FEE_TYPE_COLLECTION_PREVIEW_ADMIN: "student-fee-type-collection-preview",
		API_URN_STUDENT_FEE_TYPE_COLLECTION_DATA_ADMIN: "student-fee-type-collection-data",
		API_URN_STUDENT_FEE_TYPE_COLLECTION_STORE_ADMIN: "student-fee-type-collection-store",
		API_URN_STUDENT_FEE_INSTALLMENT_DATA_STUDENT_WISE_FEE_TYPE_EXPORT_ADMIN: "student-wise-fee-export",
		API_URN_STUDENT_FEE_PENDING_INSTALLMENT_EXPORT_ADMIN: "student-pending-installment-export",

		API_URN_STUDENT_RTE_FEE_TABLE_DATA_ADMIN: "student-rte-fee-table-data",

		API_URN_ADD_EXPENSES_ADMIN: "expenses-store",
		API_URN_EDIT_EXPENSES_ADMIN: "expenses-edit",
		API_URN_UPDATE_EXPENSES_ADMIN: "expenses-update",
		API_URN_DELETE_EXPENSES_ADMIN: "expenses-destroy",
		API_URN_GET_EXPENSES_LIST_ADMIN: "expenses-table-data",
		API_URN_EXPENSES_REPORT_DATA_ADMIN: "expenses-report-data",

		API_URN_ADD_EXPENSES_TYPE_ADMIN: "expenses-type-store",
		API_URN_EDIT_EXPENSES_TYPE_ADMIN: "expenses-type-edit",
		API_URN_UPDATE_EXPENSES_TYPE_ADMIN: "expenses-type-update",
		API_URN_DELETE_EXPENSES_TYPE_ADMIN: "expenses-type-destroy",
		API_URN_GET_EXPENSES_TYPE_LIST_ADMIN: "expenses-type-table-data",
		API_URN_GET_EXPENSES_TYPE_DROPDOWN_ADMIN: "expenses-type-dropdown",


		API_URN_ADD_UPDATE_FEE_SETTING_ADMIN: "fee-setting-update",
		API_URN_SHOW_FEE_SETTING_ADMIN: "fee-setting-show",
		API_URN_FEE_SETTING_DELETE_LOGO_ADMIN: "fee-setting-destroy-logo",
		API_URN_FEE_SETTING_DELETE_SIGNATURE_ADMIN: "fee-setting-destroy-signature",

		API_URN_STUDENT_FEE_RECEIPT_DATA_ADMIN: "student-fee-receipt-data",
		API_URN_STUDENT_FEE_RECEIPT_DATA_FRANCHISE: "franchise/student-fee-receipt-data",
		API_URN_STUDENT_FEE_DISCOUNT_EXPORT_ADMIN: "student-fee-discount-export",

		API_URN_DELETE_STUDENT_FEE_DETAILS_ADMIN: "delete-student-fee-details",
		API_URN_REMOVE_STUDENT_FEE_ADMIN: "remove-student-fee",
		API_URN_REMOVE_STUDENT_FEE_DETAILS_ADMIN: "remove-student-fee",

		API_URN_EMAIL_STUDENT_FEE_RECEIPT_ADMIN: "email-student-fee-receipt",
		API_URN_STUDENT_PRINT_CLASS_FEE_CONFIG_ADMIN: "student-print-class-fee-config",

		API_URN_PARENT_FEE_LIST_VIEW: "student/fee",
		API_URN_PARENT_FEE_EMAIL_RECEIPT_VIEW: "student/fee-email-receipt",
		API_URN_STUDENT_FEE_SCHEDULE_DEDUCT_LIST_ADMIN: "student-fee-schedule-deduct-list",
		API_URN_STUDENT_FEE_CHANGE_CHEQUE_STATUS_ADMIN: "student-fee-change-cheque-status",

		// STUDENT FEE RECORD - Students > {student} fee tabs and ledger page
		API_URN_STUDENT_FEE_DETAILS_ADMIN: "student-fee-details",
		API_URN_STUDENT_FEE_PAYMENTS_ADMIN: "student-fee-payments",
		API_URN_STUDENT_FEE_LEDGER_ADMIN: "student-fee-ledger",
		API_URN_STUDENT_FEE_HISTORY_ADMIN: "student-fee-history",
		API_URN_FEE_TYPE_CHANGE_STATUS_ADMIN: "fee-type-change-status",
		API_URN_FEE_INSTALLMENT_DETAILS_PARENT: "student/fee-installment-details",

		API_URN_CLASS_CONFIG_TYPE_STORE_ADMIN: "class-config-type-store",
		API_URN_CLASS_CONFIG_TYPE_EDIT_ADMIN: "class-config-type-edit",
		API_URN_CLASS_CONFIG_TYPE_VIEW_ADMIN: "class-config-type-show",
		API_URN_CLASS_CONFIG_TYPE_UPDATE_ADMIN: "class-config-type-update",
		API_URN_CLASS_CONFIG_TYPE_DELETE_ADMIN: "class-config-type-destroy",
		API_URN_CLASS_CONFIG_TYPE_LIST_ADMIN: "class-config-type-table-data",
		API_URN_CLASS_CONFIG_TYPE_DROPDOWN: "class-config-type-drop-down",
		API_URN_FEE_EXPORT_DETAIL_REPORT_ADMIN: "export-collect-fee-report-data",
		API_URN_FEE_DISCOUNT_STORE_ADMIN: "fee-discount-store",
		API_URN_FEE_DISCOUNT_EDIT_ADMIN: "fee-discount-edit",
		API_URN_FEE_DISCOUNT_EDIT_CUSTOMIZE: "student-customize-fee-discount-drop-down",
		API_URN_FEE_DISCOUNT_VIEW_ADMIN: "fee-discount-show",
		API_URN_FEE_DISCOUNT_UPDATE_ADMIN: "fee-discount-update",
		API_URN_FEE_DISCOUNT_DELETE_ADMIN: "fee-discount-destroy",
		API_URN_FEE_DISCOUNT_LIST_ADMIN: "fee-discount-table-data",
		API_URN_FEE_DISCOUNT_DROPDOWN: "fee-discount-drop-down",

		API_URN_STUDENT_FEE_CONFIG_TYPE_DROPDOWN: "student-fee-config-Type-dropdown",
		API_URN_CHANGE_STUDENT_FEE_BY_CONFIG_TYPE: "change-student-fee-by-config-Type",
		API_URN_STUDENT_FEE_DISCOUNT_TABLE_DATA_ADMIN: "student-fee-discount-table-data",
		API_URN_FEE_DETAIL_REPORT_ADMIN: "collect-fee-report-data",
		API_URN_FEE_EXPORT_UNPAID_REPORT_ADMIN: "export-pending-student-daycare-bill",
		API_URN_FEE_EXPORT_PAID_REPORT_ADMIN: "export-paid-student-daycare-bill",
		API_URN_DAYCARE_FEE_EXPORT_DETAIL_REPORT_ADMIN: "export-collect-fee-report-data",
		API_URN_CHANGE_MULTIPLE_STUDENT_FEE_BY_CONFIG_TYPE_ADMIN: "change-multiple-student-fee-by-config-type",
		API_URN_STUDENT_FEE_ADVANCE_INSTALLMENT_DETAIL_ADMIN: "student-fee-advance-installment-detail",

		API_URN_ONBOARDING_RAZORPAY_BUSINESS_ADMIN: "onboarding-razorpay-business",
		API_URN_ONBOARDING_RAZORPAY_OWNER_ADMIN: "onboarding-razorpay-owner",
		API_URN_ONBOARDING_RAZORPAY_BANK_DETAIL_ADMIN: "onboarding-razorpay-bank-detail",
		API_URN_ONBOARDING_RAZORPAY_UPLOAD_DOCUMENT_ADMIN: "onboarding-razorpay-upload-document",

		API_URN_ONBOARDING_EASEBUZZ_BUSINESS_ADMIN: "onboarding-easebuzz-business",

		API_URN_FEE_ADVANCE_INSTALLMENT_DETAIL_PARENT: "student/fee-advance-installment-detail",
		API_URN_DELETE_FEE_REPORT_DATA_ADMIN: "delete-fee-report-data",
		API_URN_STUDENT_FEE_STATUS_ADMIN: "student-fee-states",
		API_URN_STUDENT_FEE_EXPORT_ADMIN: "export-student-fee",

		API_URN_ADDITIONAL_FEE_CATEGORY_STORE_ADMIN: "additional-fee-category-store",
		API_URN_ADDITIONAL_FEE_CATEGORY_EDIT_ADMIN: "additional-fee-category-edit",
		API_URN_ADDITIONAL_FEE_CATEGORY_UPDATE_ADMIN: "additional-fee-category-update",
		API_URN_ADDITIONAL_FEE_CATEGORY_DESTROY_ADMIN: "additional-fee-category-destroy",
		API_URN_ADDITIONAL_FEE_CATEGORY_CHANGE_STATUS_ADMIN: "additional-fee-category-change-status",
		API_URN_ADDITIONAL_FEE_CATEGORY_TABLE_DATA_ADMIN: "additional-fee-category-table-data",
		API_URN_ADDITIONAL_FEE_CATEGORY_DROPDOWN_ADMIN: "additional-fee-category-dropdown",

		API_URN_ADDITIONAL_FEE_ASSIGN_ALLOCATE_STORE_ADMIN: "additional-fee-student-allocate-store",
		API_URN_ADDITIONAL_FEE_ASSIGN_ALLOCATE_LIST_ADMIN: "additional-fee-student-allocate-list",
		API_URN_ADDITIONAL_FEE_ASSIGN_DEALLOCATE_DESTROY_ADMIN: "additional-fee-student-deallocate-destroy",
		API_URN_ADDITIONAL_FEE_ASSIGN_DEALLOCATE_LIST_ADMIN: "additional-fee-student-deallocate-list",

		API_URN_ADDITIONAL_FEES_STORE_ADMIN: "additional-fee-store",
		API_URN_ADDITIONAL_FEES_UPDATE_ADMIN: "additional-fee-update",
		API_URN_ADDITIONAL_FEES_DESTROY_ADMIN: "additional-fee-destroy",
		API_URN_STUDENT_ADDITIONAL_RECURRING_FEE_DESTROY_ADMIN: "student-additional-recurring-fee-destroy",
		API_URN_ADDITIONAL_FEES_EDIT_ADMIN: "additional-fee-edit",
		API_URN_ADDITIONAL_FEES_TABLE_DATA_ADMIN: "additional-fee-table-data",
		API_URN_ADDITIONAL_COLLECTION_FEES_TABLE_DATA_ADMIN: "additional-fee-collection-report-table-data",
		API_URN_ADDITIONAL_FEE_STUDENT_ASSIGN_LIST_ADMIN: "additional-fee-student-assign-list",
		API_URN_ADDITIONAL_FEES_SHOW_ADMIN: "additional-fee-show",
		API_URN_ADDITIONAL_FEES_UPDATE_STUDENT_DATA_ADMIN: "additional-fee-update-student-data",
		API_URN_ADDITIONAL_FEES_DROPDOWN_ADMIN: "additional-fee-dropdown",
		API_URN_ADDITIONAL_FEES_CHANGE_STATUS_ADMIN: "additional-fee-change-status",

		API_URN_ADDITIONAL_FEES_VIEW_LIST_ADMIN: "additional-fee-view-table-data",
		API_URN_ADDITIONAL_FEES_VIEW_SHOW_ADMIN: "additional-fee-data",
		API_URN_ADDITIONAL_FEES_COLLECT_ADMIN: "additional-fee-collect",

		API_URN_ADDITIONAL_FEES_REPORT_TABLE_DATA_ADMIN: "additional-fee-report-table-data",
		API_URN_ADDITIONAL_FEES_SETTING_STORE_ADMIN: "additional-fee-setting-store",
		API_URN_ADDITIONAL_FEES_SETTING_SHOW_ADMIN: "additional-fee-setting-show",
		API_URN_ADDITIONAL_FEES_SETTING_DELETE_LOGO_ADMIN: "additional-fee-setting-destroy-logo",
		API_URN_ADDITIONAL_FEES_SETTING_DELETE_SIGNATURE_ADMIN: "additional-fee-setting-destroy-signature",

		API_URN_ADDITIONAL_FEES_REPORT_EXPORT_ADMIN: "additional-fee-report-export",
		API_URN_ADDITIONAL_FEES_STATES_SHOW_ADMIN: "additional-fee-states",

		API_URN_EXPENSES_REPORT_GENERATE_CSV_ADMIN: "expenses-report-generate-csv",
		API_URN_ADDITIONAL_FEE_TABLE_DATA_PARENT: "student/additional-fee-table-data",
		API_URN_ADDITIONAL_FEE_SHOW_PARENT: "student/additional-fee-show",
		API_URN_STUDENT_FEES_TRANSACTION_ADMIN: "student-fee-transaction",
		API_URN_CLASS_CONFIG_TYPE_MARK_DEFAULT_ADMIN: "class-config-type-mark-default",
		API_URN_EXPORT_FEE_TRANSACTION_CSV_ADMIN: "export-fee-transaction-csv",
		API_URN_OPENING_BALANCE_STORE_ADMIN: "opening-balance-store",
		API_URN_STUDENT_FEES_DETAIL_ADMIN: "student-fee-detail",
		API_URN_ALL_STUDENT_FEES_DETAIL_ADMIN: "all-student-fee-detail",
		API_URN_STUDENT_LAST_YEAR_OVERDUE_LIST_ADMIN: "student-last-year-overdue-list",
		API_URN_LAST_YEAR_OVERDUE_AMOUNT_UPDATE_ADMIN: "last-year-overdue-amount-update",
		API_URN_STUDENT_ADDITIONAL_PAID_FEE_TABLE_DATA_PARENT: "student/additional-paid-fee-table-data",

		API_URN_ADDITIONAL_FEE_RECURRING_UPDATE_ADMIN: "additional-fee-recurring-update",
		API_URN_ADDITIONAL_FEE_RECURRING_DESTROY_ADMIN: "additional-fee-recurring-destroy",
		API_URN_ADDITIONAL_FEES_RECURRING_TABLE_DATA_ADMIN: "additional-recurring-fee-table-data",
		API_URN_ADDITIONAL_FEES_STATUS_RESUME_ADMIN: "resume-additional-fee",
		API_URN_ADDITIONAL_FEES_EXPIRE_STATUS_ADMIN: "additional-fee-expire-status",
		API_URN_ADDITIONAL_FEE_RECURRING_SHOW_ADMIN: "additional-fee-recurring-show",
		API_URN_ADDITIONAL_FEE_RECURRING_EDIT_ADMIN: "additional-fee-recurring-edit",
		API_URN_ADDITIONAL_FEE_RECURRING_STUDENT_ASSIGN_LIST_ADMIN: "additional-fee-recurring-student-assign-list",
		API_URN_ADDITIONAL_FEE_RECURRING_CHANGE_STATUS_ADMIN: "additional-fee-recurring-change-status",
		API_URN_SEND_INSTALLMENT_PAYMENT_REQUEST_EMAIL_ADMIN: "send-installment-payment-request-email",

		API_MODULE_PAYMENT_GATEWAY_REPORT_ADMIN: "school/payment-settlement-transaction-list",
		API_MODULE_PAYMENT_GATEWAY_REPORT_ADMIN_STUDENT_WISE: "school/payment-settlement-transaction-detail",

		API_MODULE_ACTIVATION_PAYMENT_LIST: "get-module-activation-list",
		API_MODULE_ACTIVATION_PAYMENT_VIEW: "module-activation-view",
		API_MODULE_ACTIVATION_PAYMENT_DROPDOWN_LIST: "get-module-activation-dropdown",
		API_MODULE_ACTIVATION_PAYMENT_STORE: "module-activation-store",
		API_MODULE_ACTIVATION_PAYMENT_STATUS_CHANGE: "module-activation-status-change",

		API_MODULE_EXPORT_STUDENT_FEE_CONFIGURATION_EXCEL: "export-student-fee-configuration-excel",
		API_MODULE_IMPORT_STUDENT_FEE_CONFIGURATION_EXCEL: "import-student-fee-configuration-excel",

		API_MODULE_EXPORT_STUDENT_FEE_COLLECTION_EXCEL: "export-student-fee-collection-excel",
		API_MODULE_IMPORT_STUDENT_FEE_COLLECTION_EXCEL: "import-student-fee-collection-excel",
		API_MODULE_EXPORT_STUDENT_FEE_COLLECTION_EXCEL_VERTICAL: "export-student-fee-collection-excel-vertical",
		API_MODULE_IMPORT_STUDENT_FEE_COLLECTION_EXCEL_VERTICAL: "import-student-fee-collection-excel-vertical",
		API_MODULE_EXPORT_STUDENT_FEE_REPORT_EXCEL_VERTICAL: "export-student-fee-report-excel-vertical",

		API_MODULE_STUDENT_FEE_SCHEDULE_SETTLEMENT: "student-schedule-settlement",
		API_MODULE_STUDENT_FEE_SCHEDULE_SETTLEMENT_DETAIL: "student-schedule-settlement-detail",
		API_MODULE_STUDENT_FEE_GENERATE_CONSOLIDATED_RECEIPT: "generate-consolidated-receipt",

		API_MODULE_STUDENT_FEE_MULTIPLE_ADDITIONAL_FEE_ALLOCATE: "multiple-additional-fee-student-allocate",

		API_MODULE_STUDENT_FEE_ADDITIONAL_FEE_VIEW_TABLE_DATA: "additional-student-fee-view-table-data",
		API_MODULE_STUDENT_FEE_ADDITIONAL_FEE_VIEW_PRINT: "additional-print-receipt",

		API_MODULE_STUDENT_ASSIGN_FEE_MULTIPLE_ADDITIONAL_FEE: "assign-fee-multiple-additional-fee",

		// School Fee Report Export (Node server: callers pass serverType: "node" in params). Same screens as the
		// franchise fee report, scoped to the login's school; no summary, branch table or reconciliation POST.
		API_URN_FEE_REPORT_EXPORT_OVERVIEW_ADMIN: "school/fee-report-overview",
		API_URN_FEE_REPORT_EXPORT_FEE_COLLECTION_ADMIN: "school/fee-report-fee-collection",
		API_URN_FEE_REPORT_EXPORT_FEE_COLLECTION_TABLE_DATA_ADMIN: "school/fee-report-fee-collection-table-data",
		API_URN_FEE_REPORT_EXPORT_TRENDS_ADMIN: "school/fee-report-trends",
		API_URN_FEE_REPORT_EXPORT_DATE_WISE_ADMIN: "school/fee-report-date-wise",
		API_URN_FEE_REPORT_EXPORT_STUDENT_COVERAGE_ADMIN: "school/fee-report-student-coverage",
		API_URN_FEE_REPORT_EXPORT_STUDENT_COVERAGE_TABLE_DATA_ADMIN: "school/fee-report-student-coverage-table-data",
		API_URN_FEE_REPORT_EXPORT_FEE_TYPE_ADMIN: "school/fee-report-fee-type",
		API_URN_FEE_REPORT_EXPORT_MODULE_ADMIN: "school/fee-report-module",
		API_URN_FEE_REPORT_EXPORT_KIT_ORDER_TABLE_DATA_ADMIN: "school/fee-report-kit-order-table-data",
		API_URN_FEE_REPORT_EXPORT_LIBRARY_FINE_TABLE_DATA_ADMIN: "school/fee-report-library-fine-table-data",
		API_URN_FEE_REPORT_EXPORT_PENDING_ADMIN: "school/fee-report-pending",
		API_URN_FEE_REPORT_EXPORT_DEFAULTERS_TABLE_DATA_ADMIN: "school/fee-report-defaulters-table-data",
		API_URN_FEE_REPORT_EXPORT_RECONCILIATION_ADMIN: "school/fee-report-reconciliation",
		API_URN_FEE_REPORT_EXPORT_ADMIN: "school/fee-report-export"
	};

	const config_configuration = {
		API_URN_GET_CLASS_LIST_ADMIN: "class-table-data",
		API_URN_DELETE_CLASS_ADMIN: "class-destroy",
		API_URN_EDIT_CLASS_ADMIN: "class-edit",
		API_URN_UPDATE_CLASS_ADMIN: "class-update",
		API_URN_ADD_CLASS_ADMIN: "class-store",
		API_URN_VIEW_CLASS_ADMIN: "class-show",
		API_URN_CLASS_CHANGE_STATUS_ADMIN: "class-change-status",

		API_URN_UPDATE_GENERAL_SETTINGS: "general-update",
		API_URN_EDIT_GENERAL_SETTINGS: "general-edit",
		API_URN_EDIT_GENERAL_SETTINGS_DELETE_LOGO: "general-delete-logo",

		API_URN_UPDATE_SOCIAL_LINKS: "social-links-update",
		API_URN_EDIT_SOCIAL_LINKS: "social-links-edit",

		API_URN_ADD_SMTP_ADMIN: "smtp-store",
		API_URN_VIEW_SMTP_ADMIN: "smtp-show",

		API_URN_ADD_HEADER_SCRIPT_ADMIN: "header-script-store",
		API_URN_VIEW_HEADER_SCRIPT_ADMIN: "header-script-show",

		API_URN_GET_NOTICEBOARD_LIST_ADMIN: "noticeboard-table-data",
		API_URN_DELETE_NOTICEBOARD_ADMIN: "noticeboard-destroy",
		API_URN_EDIT_NOTICEBOARD_ADMIN: "noticeboard-edit",
		API_URN_UPDATE_NOTICEBOARD_ADMIN: "noticeboard-update",
		API_URN_ADD_NOTICEBOARD_ADMIN: "noticeboard-store",

		API_URN_GET_SLIDER_LIST_ADMIN: "slider-table-data",
		API_URN_DELETE_SLIDER_ADMIN: "slider-destroy",
		API_URN_EDIT_SLIDER_ADMIN: "slider-edit",
		API_URN_UPDATE_SLIDER_ADMIN: "slider-update",
		API_URN_ADD_SLIDER_ADMIN: "slider-store",

		API_URN_GET_SECTION_LIST_ADMIN: "section-table-data",
		API_URN_DELETE_SECTION_ADMIN: "section-destroy",
		API_URN_EDIT_SECTION_ADMIN: "section-edit",
		API_URN_UPDATE_SECTION_ADMIN: "section-update",
		API_URN_ADD_SECTION_ADMIN: "section-store",
		API_URN_VIEW_SECTION_ADMIN: "section-show",

		API_URN_GET_SUBJECT_LIST_ADMIN: "subject-table-data",
		API_URN_DELETE_SUBJECT_ADMIN: "subject-destroy",
		API_URN_EDIT_SUBJECT_ADMIN: "subject-edit",
		API_URN_UPDATE_SUBJECT_ADMIN: "subject-update",
		API_URN_ADD_SUBJECT_ADMIN: "subject-store",
		API_URN_VIEW_SUBJECT_ADMIN: "subject-show",

		API_URN_GET_SCHOOL_SUBJECT_LIST_ADMIN: "school-subject-list",
		API_URN_GET_SCHOOL_SUBJECT_TABLE_DATA_ADMIN: "school-subject-table-data",
		API_URN_ADD_SCHOOL_SUBJECT_ADMIN: "school-subject-store",
		API_URN_UPDATE_SCHOOL_SUBJECT_ADMIN: "school-subject-update",
		API_URN_SCHOOL_SUBJECT_CHANGE_STATUS_ADMIN: "school-subject-change-status",
		API_URN_DELETE_SCHOOL_SUBJECT_ADMIN: "school-subject-destroy",

		API_URN_GET_CLASS_SUBJECT_LIST_ADMIN: "class-subject-list",
		API_URN_UPDATE_CLASS_SUBJECT_ADMIN: "class-subject-update",

		API_URN_GET_SCHOOL_ROOM_LIST_ADMIN: "school-room-list",
		API_URN_ADD_SCHOOL_ROOM_ADMIN: "school-room-store",
		API_URN_IMPORT_SCHOOL_ROOM_ADMIN: "school-room-import",
		API_URN_UPDATE_SCHOOL_ROOM_ADMIN: "school-room-update",
		API_URN_DELETE_SCHOOL_ROOM_ADMIN: "school-room-destroy",
		API_URN_GET_CLASS_ROOM_LIST_ADMIN: "class-room-list",
		API_URN_UPDATE_CLASS_ROOM_ADMIN: "class-room-update",

		API_URN_GET_ACADEMIC_SYLLABUS_LIST_ADMIN: "academic-syllabus-table-data",
		API_URN_DELETE_ACADEMIC_SYLLABUS_ADMIN: "academic-syllabus-destroy",
		API_URN_EDIT_ACADEMIC_SYLLABUS_ADMIN: "academic-syllabus-edit",
		API_URN_UPDATE_ACADEMIC_SYLLABUS_ADMIN: "academic-syllabus-update",
		API_URN_ADD_ACADEMIC_SYLLABUS_ADMIN: "academic-syllabus-store",
		API_URN_VIEW_ACADEMIC_SYLLABUS_ADMIN: "academic-syllabus-show",

		API_URN_GET_DESIGNATION_LIST_ADMIN: "designation-table-data",
		API_URN_DESIGNATION_SETTING_UPDATE_ADMIN: "designation-setting-update",
		API_URN_DESIGNATION_SETTING_UPDATE_FRANCHISE: "franchise/designation-setting-update",
		API_URN_DELETE_DESIGNATION_ADMIN: "designation-destroy",
		API_URN_EDIT_DESIGNATION_ADMIN: "designation-edit",
		API_URN_UPDATE_DESIGNATION_ADMIN: "designation-update",
		API_URN_ADD_DESIGNATION_ADMIN: "designation-store",
		API_URN_ADMIN_DESIGNATION_LIST: "designation-dropdown",

		API_URN_GET_DESIGNATION_ATTRIBUTE_LIST_ADMIN: "designation-attribute-table-data",
		API_URN_DELETE_DESIGNATION_ATTRIBUTE_ADMIN: "designation-attribute-destroy",
		API_URN_EDIT_DESIGNATION_ATTRIBUTE_ADMIN: "designation-attribute-edit",
		API_URN_UPDATE_DESIGNATION_ATTRIBUTE_ADMIN: "designation-attribute-update",
		API_URN_ADD_DESIGNATION_ATTRIBUTE_ADMIN: "designation-attribute-store",
		API_URN_GET_DESIGNATION_ATTRIBUTE_LIST_JSON_ADMIN: "designation-attribute-list",

		API_URN_GET_STUDENT_ATTRIBUTE_LIST_ADMIN: "student-attribute-table-data",
		API_URN_DELETE_STUDENT_ATTRIBUTE_ADMIN: "student-attribute-destroy",
		API_URN_EDIT_STUDENT_ATTRIBUTE_ADMIN: "student-attribute-edit",
		API_URN_UPDATE_STUDENT_ATTRIBUTE_ADMIN: "student-attribute-update",
		API_URN_ADD_STUDENT_ATTRIBUTE_ADMIN: "student-attribute-store",
		API_URN_GET_STUDENT_ATTRIBUTE_LIST_JSON_ADMIN: "student-attribute-list",

		API_URN_SCHOOL_WEBSITE_SLIDER_ADD_ADMIN: "school-website-slider-add",
		API_URN_SCHOOL_WEBSITE_SLIDER_SHOW_ADMIN: "school-website-slider-show",

		API_URN_STUDENT_ENROLLMENT_SETTING_UPDATE_ADMIN: "student-enrollment-setting-update",
		API_URN_STUDENT_ENROLLMENT_SETTING_SHOW_ADMIN: "student-enrollment-setting-show",

		API_URN_TEAM_STORE: "team-store",
		API_URN_TEAM_EDIT: "team-edit",
		API_URN_TEAM_UPDATE: "team-update",
		API_URN_TEAM_DESTROY: "team-destroy",
		API_URN_TEAM_TABLE_DATA: "team-table-data",

		API_URN_TEAM_SCHOOL_STORE: "team-school-store",
		API_URN_TEAM_SCHOOL_EDIT: "team-school-edit",
		API_URN_TEAM_SCHOOL_UPDATE: "team-school-update",
		API_URN_TEAM_SCHOOL_DESTROY: "team-school-destroy",
		API_URN_TEAM_SCHOOL_TABLE_DATA: "team-school-table-data",

		API_URN_SCHOOL_ADMIN_SOCIAL_LINKS_EDIT: "social-links-school-edit",
		API_URN_SCHOOL_ADMIN_SOCIAL_LINKS_UPDATE: "social-links-school-update",

		API_URN_SCHOOL_GST_SETTING_UPDATE_ADMIN: "school/gst-setting-update",
		API_URN_SCHOOL_GST_SETTING_SHOW_ADMIN: "school/gst-setting-show",
		API_URN_GET_DATA_APP_VERSION_UPGRADE: "version",
		API_URN_UPGRADE_APP_UPDATE: "version/update",
		API_URN_SCHOOL_GEOFENCE_SETTINGS_SHOW: "geofence/settings",
		API_URN_SCHOOL_GEOFENCE_SETTINGS_STORE: "geofence/settings",
		API_URN_SCHOOL_GEOFENCE_MODULES_SHOW: "geofence/modules",
		API_URN_SCHOOL_GEOFENCE_MODULES_STORE: "geofence/modules",
		API_URN_SCHOOL_GEOFENCE_CONFIG_SHOW: "geofence/config",
	};

	const config_holiday = {
		API_URN_GET_HOLIDAY_CALENDAR_LIST_ADMIN: "holiday-calendar-table-data",
		API_URN_POST_HOLIDAY_CALENDAR_BULK_UPDATE_ADMIN: "holiday-calendar-franchise-bulk-store",
		API_URN_DELETE_HOLIDAY_CALENDAR_ADMIN: "holiday-calendar-destroy",
		API_URN_EDIT_HOLIDAY_CALENDAR_ADMIN: "holiday-calendar-edit",
		API_URN_UPDATE_HOLIDAY_CALENDAR_ADMIN: "holiday-calendar-update",
		API_URN_ADD_HOLIDAY_CALENDAR_ADMIN: "holiday-calendar-store",
		API_URN_GET_CALENDAR_ADMIN: "holiday-calendar-data",
		API_URN_FRANCHISE_HOLIDAY_CALENDAR_TABLE_DATA_ADMIN: "holiday-calendar-franchise-table-data",
		API_URN_IMPORT_HOLIDAY_ADMIN: 'holiday-calendar-import',
		API_URN_GET_HOLIDAY_CALENDAR_PARENT: "student/holiday-calendar/list",
		API_URN_HOLIDAY_CALENDAR_DROPDOWN: "holiday-calendar-dropdown",
		API_URN_GET_MERGE_HOLIDAY_CALENDAR_LIST_ADMIN: "merge-holiday-calendar-show",
		API_URN_UPDATE_MERGE_HOLIDAY_CALENDAR_ADMIN: "merge-holiday-calendar-update"
	};

	const config_dropdown = {
		API_URN_GET_ALL_CLASS_AND_SECTION_DROPDOWN: "get-all-class-section-dropdown",
		API_URN_GET_CLASS_DROPDOWN: "get-class-dropdown",
		API_URN_GET_FRANCHISE_CLASS_DROPDOWN: "franchise/class-dropdown",
		API_URN_GET_SETION_DROPDOWN: "get-section-dropdown",
		API_URN_GET_STUDENT_DROPDOWN: "get-student-dropdown",
		API_URN_GET_FRANCHISE_STUDENT_DROPDOWN: "get-franchise-student-dropdown",
		API_URN_GET_FEE_TYPE_DROPDOWN: "get-fee-type-dropdown",
		API_URN_GET_ENQUIRY_SOURCE_DROPDOWN: "get-enquiry-source-dropdown",
		API_URN_GET_ENQUIRY_REASONS_DROPDOWN: "get-enquiry-reasons-dropdown",
		API_URN_GET_STUDENT_LIST: "get-student-list",
		API_URN_GET_MEETING_TYPE_LIST: "get-meeting-type-dropdown",
		API_URN_GET_SUBJECT_DROPDOWN: "get-subject-dropdown",
		API_URN_GET_EVENT_CATEGORY_DROPDOWN: "get-event-category-dropdown",
		API_URN_GET_INSTA_CATEGORY_DROPDOWN: "get-insta-category-dropdown",
		API_URN_GET_LEARNING_CATEGORY_DROPDOWN: "get-learning-category-dropdown",
		API_URN_GET_LEARNING_TUTORIAL_DROPDOWN: "get-learning-tutorial-dropdown",
		API_URN_UPDATE_LOG: "student/update-log",
		API_URN_GET_TEACHER_DROPDOWN: "get-teacher-dropdown",
		API_URN_GET_FEE_FINE_TYPE_DROPDOWN: "get-fee-fine-type-dropdown",
		API_URN_GET_FEE_PAYMENT_MODE_DROPDOWN: "get-fee-payment-mode-dropdown",
		API_URN_GET_FEE_VIEW_STATUS_DROPDOWN: "get-fee-view-status-dropdown",
		API_URN_GET_FEE_PAYMENT_STATUS_DROPDOWN: "get-fee-payment-status-dropdown",
		API_URN_GET_ACTIVITY: "get-activity",
		API_URN_GET_TEACHER_SIGNATURE_DROPDOWN: "get-teacher-signature-dropdown",
		API_URN_GET_MEAL_MENU_DROPDOWN: "get-meal-menu-dropdown",
		API_URN_GET_ALL_STUDENT_DROPDOWN: "get-all-student-dropdown",
		API_URN_GET_EXAM_TYPE_DROPDOWN: "exam-type-dropdown",
		API_URN_GET_HOLIDAY_DATE: "get-holiday-date",
		API_URN_GET_CCTV_DROPDOWN: "get-cctv-dropdown",
		API_URN_GET_PRODUCT_CATEGORY_DROPDOWN: "get-category-dropdown",
		API_URN_GET_PRODUCT_VARIANT_DROPDOWN: "get-variant-dropdown",
		API_URN_GET_PRODUCT_OPTIONS_DROPDOWN: "get-option-dropdown",
		API_URN_GET_PRODUCT_MARKETPLACE_DROPDOWN: "get-product-dropdown",
		API_URN_GET_STUDENT_FEED: "get-student-feed",
		API_URN_GET_ENQUIRY_SOURCES_ENROLL_DROPDOWN: "get-enquiry-source-dropdown",
		API_URN_GET_ENQUIRY_CLASS_ENROLL_DROPDOWN: "get-enquiry-class-dropdown",
		API_URN_GET_ROYALTY_FEE_DROPDOWN: "royalty-feetype-dropdown",
		API_URN_GET_ROYALTY_COLLECTION_DROPDOWN: "royalty-collection-dropdown",
		API_URN_GET_ROYALTY_SETUP_DROPDOWN: "royalty-setup-dropdown",
		API_URN_GET_ENROLL_DATA: "/plugin/get-enroll-data",
		API_URN_GET_CURRICULLUM_CATEGORY_DATA: 'curriculum-category-dropdown',
		API_URN_GET_CURRICULLUM_TOPIC_DATA: 'curriculum-topic-dropdown',
		API_URN_GET_MODULE_LOG_PARENT: "student/get-module-log",
		API_URN_CALENDAR_EVENT_LIST: "calendar-event-list",
		API_URN_GET_DAYCARE_ALLOCATE_STUDENT_DROPDOWN: "get-daycare-allcate-student-dropdown",
		API_URN_GET_STAFF_DROPDOWN: "get-staff-dropdown",
		API_URN_GET_SCHOOL_YEAR_DROPDOWN: "school-year",
		API_URN_GET_CURRENT_USER_YEAR: "get-current-user-year",
		API_URN_GET_CONFIG_USER_YEAR: "admission-year-dropdown",
		API_URN_UPDATE_CURRENT_USER_YEAR: "update-current-user-year",
		API_URN_NEW_GET_CLASS_DROPDOWN: "new-get-class-dropdown",
		API_URN_GET_BRANCHES_DROPDOWN: "get-branches",
		API_URN_GET_STAFF_DESIGNATION_DROPDOWN: "get-staff-designation",
		API_URN_NEW_GET_SECTION_DROPDOWN: "new-get-section-dropdown",
		API_URN_GOOGLE_DRIVE_TOKEN_UPDATE: "google-drive-token-update",
		API_URN_GET_CITY_DROPDOWN: "plugin/get-city-dropdwon",
		API_URN_GET_STATE_DROPDOWN: "plugin/get-state-dropdwon",
		API_URN_GET_SCHOOL_DROPDOWN: "plugin/get-school-dropdwon",
		API_URN_GET_STAFF_DROPDOWN_COMMON: "staff-dropdown",
		API_URN_GET_STUDENT_DETAIL_DROPDOWN: "student-detail-dropdown",
		API_URN_GET_INSTALLMENT_DROPDOWN: "installment-dropdown",
		API_URN_GET_TRANSPORT_ROUTE_DROPDOWN: "bus-route-drop-down",
	};

	const config_videos = {
		// Api urns
		API_URN_GET_VIDEOS_LIST_ADMIN: "videos-table-data",
		API_URN_DELETE_VIDEOS_ADMIN: "videos-destroy",
		API_URN_EDIT_VIDEOS_ADMIN: "videos-edit",
		API_URN_UPDATE_VIDEOS_ADMIN: "videos-update",
		API_URN_ADD_VIDEOS_ADMIN: "videos-store",
		API_URN_VIEW_VIDEOS_ADMIN: "videos-show",

		API_URN_GET_VIDEOS_LIST_PARENT: "student/videos-list",
	};

	const config_payroll = {
		// Api urns
		API_URN_ATTENDANCE_RULE_STORE: "payroll-attendance-rule-store",
		API_URN_ATTENDANCE_RULE_DETAIL_SHOW: "payroll-attendance-rule-show",
		API_URN_ATTENDANCE_RULE_DETAIL_EDIT: "payroll-attendance-rule-edit",
		API_URN_ATTENDANCE_RULE_DETAIL_UPDATE: "payroll-attendance-rule-update",
		API_URN_ATTENDANCE_RULE_DELETE: "payroll-attendance-rule-destroy",
		API_URN_ATTENDANCE_RULE_TABLE_DATA: "payroll-attendance-rule-table-data",
		API_URN_ATTENDANCE_RULE_DROPDOWN_DATA: "payroll-attendance-rule-dropdown",

		API_URN_ATTENDANCE_ASSIGN_STORE: "payroll-attendance-assign-store",
		API_URN_ATTENDANCE_ASSIGN_DETAIL_EDIT: "payroll-attendance-assign-edit",
		API_URN_ATTENDANCE_ASSIGN_DETAIL_UPDATE: "payroll-attendance-assign-update",
		API_URN_ATTENDANCE_ASSIGN_TABLE: "payroll-attendance-assign-table-data",
		API_URN_PAYROLL_ATTENDANCE_ASSIGN_STAFF_DROPDOWN: "payroll-attendance-assign-staff-dropdown",

		API_URN_LEAVE_RULE_STORE: "payroll-leave-rule-store",
		API_URN_LEAVE_RULE_EDIT: "payroll-leave-rule-edit",
		API_URN_LEAVE_RULE_UPDATE: "payroll-leave-rule-update",
		API_URN_LEAVE_RULE_DELETE: "payroll-leave-rule-destroy",
		API_URN_LEAVE_RULE_TABLE_DATA: "payroll-leave-rule-table-data",

		API_URN_LEAVE_TYPE_STORE: "payroll-leave-type-store",
		API_URN_LEAVE_TYPE_EDIT: "payroll-leave-type-edit",
		API_URN_LEAVE_TYPE_UPDATE: "payroll-leave-type-update",
		API_URN_LEAVE_TYPE_DESTROY: "payroll-leave-type-destroy",
		API_URN_LEAVE_TYPE_TABLE_DATA: "payroll-leave-type-table-data",
		API_URN_LEAVE_TYPE_DROP_DOWN: "payroll-leave-type-drop-down",

		API_URN_LEAVE_LOG_DATA_TABLE: "payroll-leave-log-table-data",

		API_URN_LEAVE_ASSIGN_STORE: "payroll-leave-assign-store",
		API_URN_LEAVE_ASSIGN_EDIT: "payroll-leave-assign-edit",
		API_URN_LEAVE_ASSIGN_UPDATE: "payroll-leave-assign-update",
		API_URN_LEAVE_ASSIGN_TABLE_DATA: "payroll-leave-assign-table-data",

		API_URN_PAYROLL_SALARY_STORE: "payroll-salary-store",
		API_URN_PAYROLL_SALARY_UPDATE: "payroll-salary-update",
		API_URN_PAYROLL_SALARY_TABLE_DATA: "payroll-salary-table-data",
		API_URN_PAYROLL_SALARY_DESTORY: "payroll-salary-destroy",
		API_URN_PAYROLL_SALARY_EDIT: "payroll-salary-edit",

		API_URN_PAYROLL_LEAVE_RULE_DROPDOWN: "payroll-leave-rule-dropdown",
		API_URN_PAYROLL_SALARY_DROPDOWN: "payroll-salary-dropdown",

		API_URN_PAYROLL_SALARY_ASSIGN_STORE: "payroll-salary-assign-store",
		API_URN_PAYROLL_SALARY_ASSIGN_TABLE_DATA: "payroll-salary-assign-table-data",
		API_URN_PAYROLL_SALARY_ASSIGN_EDIT: "payroll-salary-assign-edit",
		API_URN_PAYROLL_SALARY_ASSIGN_UPDATE: "payroll-salary-assign-update",
		API_URN_PAYROLL_SALARY_ASSIGN_DETAIL_SHOW: "payroll-salary-assign-show",
		API_URN_PAYROLL_SALARY_DEDUCTION_UPDATE: "payroll-salary-deduction-update",
		API_URN_PAYROLL_SALARY_DEDUCTION_DESTROY: "payroll-salary-deduction-destroy",
		API_URN_PAYROLL_SALARY_BULK_ASSIGN: "payroll-salary-assign-bulk-store",

		API_URN_PAYROLL_SALARY_COMPONENT_STORE: "payroll-salary-component-store",
		API_URN_PAYROLL_SALARY_COMPONENT_EDIT: "payroll-salary-component-edit",
		API_URN_PAYROLL_SALARY_COMPONENT_UPDATE: "payroll-salary-component-update",
		API_URN_PAYROLL_SALARY_COMPONENT_DELETE: "payroll-salary-component-destroy",
		API_URN_PAYROLL_SALARY_COMPONENT_EARNING_TABLE_DATA_LIST: "payroll-salary-earning-component-table-data",
		API_URN_PAYROLL_SALARY_COMPONENT_DEDUCTION_TABLE_DATA_LIST: "payroll-salary-deduction-component-table-data",
		API_URN_PAYROLL_SALARY_COMPONENT_DROPDOWN: "payroll-salary-component-dropdown",
		API_URN_PAYROLL_SALARY_COMPONENT_CHANGE_STATUS: "payroll-salary-component-change-status",

		API_URN_PAYROLL_SALARY_OVERVIEW_DATA: "payroll-salary-overview"
	};

	const config_gallery = {
		API_URN_GET_IMAGE_ADMIN: "get-gallery-image",
		API_URN_ADD_IMAGE_ADMIN: "gallery-image-upload",
		API_URN_DELETE_IMAGE_ADMIN: "delete-gallery-image",
		API_URN_UPDATE_IMAGE_ADMIN: "update-gallery-image-status",
		API_URN_GET_ALBUM_LIST_ADMIN: "gallery-table-data",
		API_URN_DELETE_ALBUM_ADMIN: "gallery-destroy",
		API_URN_EDIT_ALBUM_ADMIN: "gallery-edit",
		API_URN_UPDATE_ALBUM_ADMIN: "gallery-update",
		API_URN_ADD_ALBUM_ADMIN: "gallery-store",

		API_URN_GET_IMAGE_LIST_PARENT: "student/gallery-list",
		API_URN_GET_IMAGE_DETAILS_PARENT: "student/gallery-details",
	};

	const config_staff = {
		API_URN_GET_STAFF_LIST_ADMIN: "staff-table-data",
		API_URN_DELETE_STAFF_ADMIN: "staff-destroy",
		API_URN_EDIT_STAFF_ADMIN: "staff-edit",
		API_URN_UPDATE_STAFF_ADMIN: "staff-update",
		API_URN_ADD_STAFF_ADMIN: "staff-store",
		API_URN_VIEW_STAFF_ADMIN: "staff-show",
		API_URN_STAFF_IMPORT: "import-staff",
		API_URN_FRANCHISE_STAFF_SHOW_MULTIPLE: "franchise/staff-show-multiple",
		API_URN_STAFF_GENERATE_IMPORT_CSV: "staff-generate-import-csv",
		API_URN_STAFF_GENERATE_QRCODE: "generate-qr-code",
		API_URN_STAFF_CHANGE_PASSWORD: "staff-change-password",
		API_URN_STUDENT_COPY_LIST: "student-table-data",
		API_URN_UPDATE_STAFF_ABSENTEE: "staff-absentee-update",
		API_URN_GET_STAFF_ABSENTEE_LIST: "staff-absentee-table-data",
		API_URN_VIEW_STAFF_ABSENTEE: "staff-absentee-view",
		API_URN_VIEW_STAFF_RIGHTS_ADMIN: "staff-module-right",
		API_URN_UPDATE_STAFF_RIGHTS_ADMIN: "staff-update-module-right",
		API_URN_DELETE_STAFF_DOCUMENT_ADMIN: "staff-destroy-document",
		API_URN_CHANGE_STAFF_STATUS_ADMIN: "staff-change-status",
		API_URN_STAFF_SEND_DETAIL_ADMIN: "staff-send-detail",
		API_URN_STAFF_STATS_OVERVIEW_ADMIN: "staff-stats-overview",
		API_URN_STAFF_STATS_DESIGNATION_WISE_ADMIN: "staff-stats-designationwish",
		API_URN_STAFF_SHOW_MULTIPLE_ADMIN: "staff-show-multiple",

		API_ID_CARD_SIGNATURE_STORE: "id-card-signature-store",
		API_ID_CARD_SIGNATURE_DELETE: "id-card-signature-delete",
		API_ID_CARD_SIGNATURE_VIEW: "id-card-signature-show",
		API_URN_STAFF_CHANGE_VERIFIED: "staff-change-verified",

		API_URN_EX_STAFF_POST_LEAVE_FROM: "staff-leave-form",
		API_URN_EX_STAFF_TABLE_DATA: "ex-staff-table-data",
		API_URN_EX_STAFF_DROPDOWN: "ex-staff-drop-down",

		API_URN_EX_STAFF_ID_CARD_SETTING_STORE: "card-setting-staff-store",
		API_URN_EX_STAFF_ID_CARD_SETTING_SHOW: "card-setting-staff-show",

		API_URN_STAFF_DATE_RESTRICTION_SETTINGS_SHOW: "staff-date-restriction-setting-show",
		API_URN_STAFF_DATE_RESTRICTION_SETTINGS_STORE: "staff-date-restriction-setting-store",
		API_URN_STAFF_EXPORT_ADMIN: "staff-export"
	};

	const config_auth = {
		API_URN_GUEST_LOGIN: "guest-login",
		API_URN_ADD_GUEST_USER: "add-guest",
		API_URN_VERIFY_GUEST_OTP: "verify-guest-otp",
		API_URN_ADMISSION_ENQUIRY: "admission-enquiry",
		API_URN_LOGIN: "login",
		API_URN_GET_USER_DATA: "get-user-data",
		API_URN_LOGOUT: "logout",
		API_URN_SESSION_DESTROY: "session-destroy",
		API_URN_VERIFY_PASSWORD: "verify-password",
		API_URN_MANAGE_SCHOOL: "login-school",
		API_URN_FORGOT_PASSWORD: "forgot-password",
		API_URN_CHANGE_PASSWORD: "school-change-password",
		API_URN_FORGOT_PASSWORD_VERIFY_OTP: "forgot-password-verify-otp",
		API_URN_FORGOT_RESET_PASSWORD: "forgot-reset-password",
		API_URN_STUDENT_KYC_UPDATE: "student-kyc-update",
		API_URN_GET_USERNAME: "get-username",
		API_URN_GET_FRANCHISER_STAFF_SWITCH_BRANCH_LIST: "franchiser-staff-switch-branch-list",
		API_URN_FRANCHISER_STAFF_SWITCH_BRANCH_UPDATE: "franchiser-staff-switch-branch",
		API_URN_USER_TABLE_PREFERENCES: "user-table-preferences",
		API_URN_USER_TABLE_PREFERENCES_LIST: "user-table-preferences-list",
		API_URN_USER_TABLE_PREFERENCES_SINGLE_ID: "user-table-preferences",
		API_URN_FORGOT_USERNAME: "forgot-username",
		API_URN_VERIFY_USERNAME: "verify-username",
		API_URN_SET_SECURITY_PIN: "set-security-pin",
		API_URN_SET_SECURITY_QUESTION: "set-security-question",
		API_URN_SECURITY_QUESTIONS: "security-questions",
		API_URN_PUBLIC_SECURITY_QUESTIONS: "public/security-questions",
		API_URN_VERIFY_SECURITY_CREDENTIAL: "verify-security-credential",
		API_URN_RESET_PASSWORD: "reset-password",
		API_URN_SEND_STAFF_OTP: "send-staff-otp",
		API_URN_VERIFY_STAFF_OTP: "verify-staff-otp",
	};

	// Set Configration for Shared Module
	const config_shared = {
		APP_ID: config_app["APP_ID"], // App ID for application

		API_PROD: config_app["API_PROD"], // Set as true to turn on Production Mode

		// Media Urls
		API_URL_DEFAULT_SB: config_app["API_URL_DEFAULT_SB"],
		API_URL_DEFAULT_PROD: config_app["API_URL_DEFAULT_PROD"],

		// Media Urls
		MEDIA_URL_SB: config_app["MEDIA_URL_SB"],
		MEDIA_URL_PROD: config_app["MEDIA_URL_PROD"],

		// Api Urls
		API_URL_SB: config_app["API_URL_SB"],
		API_URL_PROD: config_app["API_URL_PROD"],

		// Node Api Urls
		API_URL_NODEJS_SB: config_app["API_URL_NODEJS_SB"],
		API_URL_NODEJS_PROD: config_app["API_URL_NODEJS_PROD"],

		//App platform
		APP_PLATFORM: config_app["APP_PLATFORM"],
	};

	const config_our_program = {
		API_PROGRAM_STORE: "our-program-store",
		API_PROGRAM_EDIT: "our-program-edit",
		API_PROGRAM_UPDATE: "our-program-update",
		API_PROGRAM_DESTROY: "our-program-destroy",
		API_PROGRAM_TABLE_DATA: "our-program-table-data",
	};

	const config_aboutus_section = {
		API_ABOUTUS_SECTION_STORE: "aboutus-section-store",
		API_ABOUTUS_SECTION_EDIT: "aboutus-section-edit",
		API_ABOUTUS_SECTION_UPDATE: "aboutus-section-update",
		API_ABOUTUS_SECTION_DESTROY: "aboutus-section-destroy",
		API_ABOUTUS_SECTION_TABLE_DATA: "aboutus-section-table-data",
	};

	const config_testimonial = {
		API_TESTIMONIAL_STORE: "testimonial-store",
		API_TESTIMONIAL_EDIT: "testimonial-edit",
		API_TESTIMONIAL_UPDATE: "testimonial-update",
		API_TESTIMONIAL_DESTROY: "testimonial-destroy",
		API_TESTIMONIAL_TABLE_DATA: "testimonial-table-data",
	};

	const config_seo = {
		API_SEO_STORE: "seo-store",
		API_SEO_SHOW: "seo-show",
		API_GET_PAGE_SEO: "/app/get-page-seo",

	};

	const config_setting_account = {
		API_UPDATE_PROFILE: "update-my-profile",
		API_CHANGE_PASSWORD: "change-password",
		API_GET_MY_PROFILE: "get-my-profile",
	};

	const config_mobile_slider = {
		API_URN_ADD_MOBILE_SLIDER: "mobile-slider-store",
		API_URN_EDIT_MOBILE_SLIDER: "mobile-slider-edit",
		API_URN_UPDATE_MOBILE_SLIDER: "mobile-slider-update",
		API_URN_DESTROY_MOBILE_SLIDER: "mobile-slider-destroy",
		API_URN_TABLE_DATA_MOBILE_SLIDER: "mobile-slider-table-data",
	}

	const config_website_setting = {
		API_WEBSITE_SETTING_STORE: "website-setting-store",
		API_WEBSITE_SETTING_SHOW: "website-setting-show",
	};

	const config_offer = {
		API_OFFER_STORE: "offer-store",
		API_OFFER_EDIT: "offer-edit",
		API_OFFER_UPDATE: "offer-update",
		API_OFFER_DESTROY: "offer-destroy",
		API_OFFER_TABLE_DATA: "offer-table-data",
	};

	const config_profile_change_request = {
		API_PROFILE_CHANGE_REQUEST_TABLE_DATA: "profile-change-request-table-data",
		API_PROFILE_CHANGE_REQUEST_PENDING_TABLE_DATA: "profile-change-request-panding-table-data",
		API_PROFILE_CHANGE_REQUEST_EDIT: "profile-change-request-edit",
		API_PROFILE_CHANGE_REQUEST_STATUS: "profile-change-request-status",
		API_PROFILE_CHANGE_REQUEST_DESTROY: "profile-change-request-destroy",

		API_PROFILE_CHANGE_REQUEST_STAFF_TABLE_DATA: "profile-change-request-staff-table-data",
		API_PROFILE_CHANGE_REQUEST_STAFF_PENDING_TABLE_DATA: "profile-change-request-staff-pending-table-data",
		API_PROFILE_CHANGE_REQUEST_STAFF_EDIT: "profile-change-request-staff-edit",
		API_PROFILE_CHANGE_REQUEST_STAFF_STATUS: "profile-change-request-staff-status",
		API_PROFILE_CHANGE_REQUEST_STAFF_DESTROY: "profile-change-request-staff-destroy",

		API_USER_KYC_UPDATE: "staff-kyc-update"
	};

	const config_page_content = {
		API_URN_ADD_HOME_CONTENT: "home-content-store",
		API_URN_GET_HOME_CONTENT: "home-content-show",

		API_URN_ADD_ABOUTUS_CONTENT: "aboutus-content-store",
		API_URN_GET_ABOUTUS_CONTENT: "aboutus-content-show",

		API_URN_ADD_OUR_PROGRAM_CONTENT: "program-content-store",
		API_URN_GET_OUR_PROGRAM_CONTENT: "program-content-show",

		API_URN_GET_PAGE_CONTENT: "/app/get-page-content",
	};

	const config_sms_email = {
		API_URN_REGISTRATION_STUDENT_TABLE_DATA_ADMIN:
			"registration-student-table-data",
		API_URN_SEND_SMS_REGISTER_STUDENT_ADMIN: "send-sms-register-student",
		API_URN_REGISTER_STUDENT_TABLE_DATA_ADMIN: "register-student-table-data",

		API_URN_SEND_SMS_EMAIL_ANY_ADMIN: "send-sms-email-any",
		API_URN_SEND_SMS_EMAIL_STUDENT_ADMIN: "send-sms-email-student",
		API_URN_SEND_SMS_EMAIL_STAFF_ADMIN: "send-sms-email-staff",

		API_URN_EMAIL_SETTING_STORE_UPDATE_ADMIN: "email-setting-store-update",
		API_URN_EMAIL_SETTING_SHOW_ADMIN: "email-setting-show",

		API_URN_SMS_LOG_TABLE_DATA_ADMIN: "sms-log-table-data",
		API_URN_EMAIL_LOG_TABLE_DATA_ADMIN: "email-log-table-data",

		API_URN_SMS_SETTING_STORE_UPDATE_ADMIN: "sms-setting-store-update",
		API_URN_SMS_SETTING_SHOW_ADMIN: "sms-setting-show",

		API_URN_SMS_MODULE_LIST_ADMIN: "sms-module-list",
		API_URN_SMS_MODULE_STORE_UPDATE_ADMIN: "sms-module-store-update",
		API_URN_EMAIL_MODULE_STORE_UPDATE_ADMIN: "email-module-store-update",

		API_URN_REGISTRATION_STUDENT_UPDATE_ADMIN: "registration-student-update",

		API_URN_GET_SMS_PACKAGE_ADMIN: "get-sms-package",

		API_URN_BUY_SMS_PACKAGE_ADMIN: "buy-sms-package",

		API_URN_SMS_PAYMENT_FAIL_ADMIN: "sms-payment-fail",
		API_URN_SMS_PAYMENT_SUCCESS_ADMIN: "sms-payment-success",

		API_URN_SEND_SMS_EMAIL_ENQUIRY_ADMIN: "send-sms-email-enquiry",
		API_URN_SMS_TEMPLATE_DROPDOWN_ADMIN: "sms-template-dropdown",
		API_URN_SMS_TEMPLATE_DATA_ADMIN: "sms-template-data",

		API_URN_SEND_EMAIL_STUDENT: "send-email-student",
		API_URN_SEND_EMAIL_STUDENT_DRAFT: "send-email-draft",
		API_URN_GET_EMAIL_LOG_TABLE_DATA: "student-email-log-table-data",
		API_URN_GET_EMAIL_DETAIL_STUDENT: "get-email-detail-student",

		API_URN_MANAGE_SCHOOL_SMS_STORE_FRANCHISE: "franchise/manage-school-sms-store",
		API_URN_GET_MANAGE_SCHOOL_SMS_STORE_LIST_FRANCHISE: "franchise/manage-school-sms-list",
		API_URN_MANAGE_BLUK_SMS_STORE_FRANCHISE: "franchise/manage-bulk-school-sms-store",
		API_URN_MANAGE_SMS_FRANCHISE_DEALLOCATION: "franchise/manage-deallocate-school-sms-store",
		API_URN_MANAGE_SMS_FRANCHISE_SETTINGS_STORE: "franchise/sms-setting-store-update",
		API_URN_MANAGE_SMS_FRANCHISE_SETTINGS_SHOW: "franchise/sms-setting-show",
		API_URN_MANAGE_SMS_FRANCHISE_MODULE_LIST_SHOW: "franchise/sms-module-list",
		API_URN_MANAGE_SMS_MODULE_LIST_STORE: "franchise/sms-module-store-update",

		API_URN_CREATE_WHATSAPP_TEMPLATE_ADMIN: "whatsapp-template-store",
		API_URN_DELETE_WHATSAPP_TEMPLATE_ADMIN: "whatsapp-template-destroy",
		API_URN_GET_WHATSAPP_TEMPLATE_LIST_ADMIN: "whatsapp-template-table-data",
		API_URN_GET_WHATSAPP_TEMPLATE_SYNC_ADMIN: "whatsapp-template-sync",

		API_URN__WHATSAPP_SETTING_STORE_ADMIN: "whatsapp-setting-store",
		API_URN__WHATSAPP_SETTING_SHOW_ADMIN: "whatsapp-setting-get",

		API_URN__WHATSAPP_BROADCAST_TABLE_LIST_ADMIN: "whatsapp-broadcast-table-data",
		API_URN__WHATSAPP_BROADCAST_CVS_GENERATE_ADMIN: "whatsapp-broadcast-csv-generate",
		API_URN__WHATSAPP_BROADCAST_CVS_IMPORT_ADMIN: "whatsapp-broadcast-csv-import",
		API_URN__WHATSAPP_BROADCAST_STATS_ADMIN: "whatsapp-broadcast-stats",
		API_URN__WHATSAPP_BROADCAST_EXPORT_ADMIN: "whatsapp-broadcast-export-details",

		API_URN__WHATSAPP_PHONE_VERIFY_CODE_ADMIN: "whatsapp-phone-verify-code",
		API_URN__WHATSAPP_PHONE_REQUEST_CODE_ADMIN: "whatsapp-phone-request-code",

		API_URN__WHATSAPP_MODULES_STORE_ADMIN: "whatsapp-module-store",
		API_URN__WHATSAPP_MODULES_SHOW_ADMIN: "whatsapp-module-show",
		API_URN__WHATSAPP_MODULES_LIBRARY_SHOW_ADMIN: "whatsapp-library-show",

		API_URN__WHATSAPP_LOG_LIST_SHOW_ADMIN: "whatsapp-log-list",

		API_URN_ENQUIRY_WHATSAPP_AUTOMATION_STORE: "enquiry-automation-store",
		API_URN_ENQUIRY_WHATSAPP_AUTOMATION_EDIT: "enquiry-automation-edit",
		API_URN_ENQUIRY_WHATSAPP_AUTOMATION_TEMPLATE_DROPDOWN: "enquiry-automation-template-dropdown",
		API_URN_ENQUIRY_WHATSAPP_AUTOMATION_UPDATE: "enquiry-automation-update",
		API_URN_ENQUIRY_WHATSAPP_AUTOMATION_TABLE_DATA: "enquiry-automation-table-data",
		API_URN_ENQUIRY_WHATSAPP_AUTOMATION_DELETE: "enquiry-automation-destroy",

		API_URN_WHATSAPP_CONVERSATION_LIST: "whatsapp-conversation-list",
		API_URN_WHATSAPP_CONVERSATION_DETAIL: "whatsapp-conversation-detail",
		API_URN_WHATSAPP_CONVERSATION_SEND_MESSAGE: "whatsapp-conversation-send-message",
		API_URN_WHATSAPP_CONVERSATION_SEND_TEMPLATE: "whatsapp-conversation-send-template",

		API_URN_WHATSAPP_USER_STORE: "whatsapp-user-store",
		API_URN_WHATSAPP_USER_UPDATE: "whatsapp-user-update",
		API_URN_WHATSAPP_USER_EDIT: "whatsapp-user-edit",

		//Franchise WhatsApp
		API_URN_CREATE_WHATSAPP_TEMPLATE_FRANCHISE: "franchise/whatsapp-template-store",
		API_URN_DELETE_WHATSAPP_TEMPLATE_FRANCHISE: "franchise/whatsapp-template-destroy",
		API_URN_GET_WHATSAPP_TEMPLATE_LIST_FRANCHISE: "franchise/whatsapp-template-table-data",
		API_URN_GET_WHATSAPP_TEMPLATE_SYNC_FRANCHISE: "franchise/whatsapp-template-sync",
		API_URN_GET_WHATSAPP_TEMPLATE_SYNC_TEMPLATE_COPY_FRANCHISE: "franchise/whatsapp-media-upload",
		API_URN_GET_WHATSAPP_TEMPLATE_FB_TABLE_DATA_FRANCHISE: "franchise/whatsapp-template-fb-table-data",
		//Module Dropdown
		API_URN_GET_WHATSAPP_TEMPLATE_MODULE_DROPDOWN_FRANCHISE: "franchise/whatsapp-module-dropdown",
		API_URN_GET_WHATSAPP_TEMPLATE_SUB_MODULE_DROPDOWN_FRANCHISE: "franchise/whatsapp-submodule-dropdown",

		//SETTINGS
		//SETTING CONFIGURATION 
		API_URN__WHATSAPP_PHONE_VERIFY_CODE_FRANCHISE: "franchise/whatsapp-phone-verify-code",
		API_URN__WHATSAPP_PHONE_REQUEST_CODE_FRANCHISE: "franchise/whatsapp-phone-request-code",
		API_URN__WHATSAPP_SETTING_STORE_FRANCHISE: "franchise/whatsapp-setting-store",
		API_URN__WHATSAPP_SETTING_SHOW_FRANCHISE: "franchise/whatsapp-setting-get",
		API_URN__WHATSAPP_SETTING_GET_PHONEID_FRANCHISE: "franchise/whatsapp-phone-id",
		API_URN__WHATSAPP_SETTING_REGISTER_PHONE_FRANCHISE: "franchise/whatsapp-phone-register",
		API_URN__WHATSAPP_SETTING_PHONE_SET_VERIFY_FRANCHISE: "franchise/whatsapp-phone-set-verify",
		//SETTING MODULES
		API_URN__WHATSAPP_MODULES_STORE_FRANCHISE: "franchise/whatsapp-module-store",
		API_URN__WHATSAPP_MODULES_SHOW_FRANCHISE: "franchise/whatsapp-module-show",

		//BRODCAST
		API_URN__WHATSAPP_BROADCAST_CVS_GENERATE_FRANCHISE: "franchise/whatsapp-broadcast-csv-generate",
		API_URN__WHATSAPP_BROADCAST_STATS_FRANCHISE: "franchise/whatsapp-broadcast-stats",
		API_URN__WHATSAPP_BROADCAST_TABLE_LIST_FRANCHISE: "franchise/whatsapp-broadcast-table-data",
		API_URN__WHATSAPP_BROADCAST_CVS_IMPORT_FRANCHISE: "franchise/whatsapp-broadcast-csv-import",
		API_URN__WHATSAPP_BROADCAST_EXPORT_FRANCHISE: "franchise/whatsapp-broadcast-export-details",

		//CONVERSATION 
		API_URN_WHATSAPP_CONVERSATION_LIST_FRANCHISE: "franchise/whatsapp-conversation-list",
		API_URN_WHATSAPP_CONVERSATION_DETAIL_FRANCHISE: "franchise/whatsapp-conversation-detail",
		API_URN_WHATSAPP_CONVERSATION_ASSIGN_CHAT_FRANCHISE: "franchise/whatsapp-conversation-assign",
		API_URN_WHATSAPP_CONVERSATION_SEND_MESSAGE_FRANCHISE: "franchise/whatsapp-conversation-send-message",
		API_URN_WHATSAPP_CONVERSATION_SEND_TEMPLATE_FRANCHISE: "franchise/whatsapp-conversation-send-template",
		//LIBRARY
		API_URN__WHATSAPP_MODULES_LIBRARY_SHOW_FRANCHISE: "franchise/whatsapp-library-show",
		//LOG
		API_URN__WHATSAPP_LOG_LIST_SHOW_FRANCHISE: "franchise/whatsapp-log-list",
		//USER
		API_URN_WHATSAPP_USER_STORE_FRANCHISE: "franchise/whatsapp-user-store",
		API_URN_WHATSAPP_USER_UPDATE_FRANCHISE: "franchise/whatsapp-user-update",
		API_URN_WHATSAPP_USER_EDIT_FRANCHISE: "franchise/whatsapp-user-edit",
		API_URN_WHATSAPP_USER_LIST_FRANCHISE: "franchise/whatsapp-user-list",

		// API_URN_ENQUIRY_WHATSAPP_AUTOMATION_STORE_FRANCHISE: "/franchise/enquiry-automation-store",
		// API_URN_ENQUIRY_WHATSAPP_AUTOMATION_EDIT_FRANCHISE: "/franchise/enquiry-automation-edit",
		// API_URN_ENQUIRY_WHATSAPP_AUTOMATION_TEMPLATE_DROPDOWN_FRANCHISE: "/franchise/enquiry-automation-template-dropdown",
		// API_URN_ENQUIRY_WHATSAPP_AUTOMATION_UPDATE_FRANCHISE: "/franchise/enquiry-automation-update",
		// API_URN_ENQUIRY_WHATSAPP_AUTOMATION_TABLE_DATA_FRANCHISE: "/franchise/enquiry-automation-table-data",
		// API_URN_ENQUIRY_WHATSAPP_AUTOMATION_DELETE_FRANCHISE: "/franchise/enquiry-automation-destroy",

	};

	const config_year_management = {
		API_URN_ACADEMIC_YEAR_SHOW_ADMIN: "change-academic-year-show",
		API_URN_CHANGE_ACADEMIC_YEAR_UPDATE_ADMIN: "change-academic-year-update",

		API_URN_ACADEMIC_YEAR_LIST_ADMIN: "academic-year-table-data",
		API_URN_ACADEMIC_YEAR_STORE_ADMIN: "academic-year-store",
		API_URN_ACADEMIC_YEAR_EDIT_ADMIN: "academic-year-edit",
		API_URN_ACADEMIC_YEAR_UPDATE_ADMIN: "academic-year-update",
		API_URN_ACADEMIC_YEAR_DESTROY_ADMIN: "academic-year-destroy",

		API_URN_ACADEMIC_YEAR_DROPDOWN_ADMIN: "academic-year-drop-down",
		API_URN_NEXT_ACADEMIC_YEAR_ADMIN: "get-next-academic-year",

		API_URN_MOVE_STUDENT_LIST_ADMIN: "move-student-list",
		API_URN_MOVE_STUDENT_UPDATE_ADMIN: "move-student-update",
	};

	const config_time_table = {
		API_URN_TIME_TABLE_STORE_ADMIN: "time-table-store",
		API_URN_TIME_TABLE_TABLE_DATA_ADMIN: "time-table-table-data",
		API_URN_TIME_TABLE_SHOW_ADMIN: "time-table-show",
		API_URN_TIME_TABLE_EDIT_ADMIN: "time-table-edit",
		API_URN_TIME_TABLE_UPDATE_ADMIN: "time-table-update",
		API_URN_TIME_TABLE_DESTROY_ADMIN: "time-table-destroy",

		API_URN_TIME_TABLE_TEMPLATE_BY_ID: "time-table-template-by-id",
		API_URN_TIME_TABLE_TEMPLATE_STORE_ADMIN: "time-table-template-store",
		API_URN_TIME_TABLE_TEMPLATE_EDIT_ADMIN: "time-table-template-edit",
		API_URN_TIME_TABLE_TEMPLATE_UPDATE_ADMIN: "time-table-template-update",
		API_URN_TIME_TABLE_TEMPLATE_DESTROY_ADMIN: "time-table-template-destroy",
		API_URN_TIME_TABLE_TEMPLATE_TABLE_DATA_ADMIN: "time-table-template-table-data",
		API_URN_TIME_TABLE_TEMPLATE_DROPDOWN_ADMIN: "time-table-template-drop-down",
		API_URN_TIME_TABLE_CALENDAR_DATA_ADMIN: "time-table-calendar-data",

		API_URN_TIME_TABLE_CALENDAR_DATA_STAFF: "staff/time-table-calendar-data",

		API_URN_TIME_TABLE_DATA_ADMIN: "student/time-table-data",
		API_URN_TIME_TABLE_DATA_ADMIN_MOB: "student/time-table-data-mobile",

		// Timetable V2: terms and school timings (Node only)
		API_URN_TIMETABLE_TERM_LIST_ADMIN: "timetable-term-list",
		API_URN_TIMETABLE_TERM_STORE_ADMIN: "timetable-term-store",
		API_URN_TIMETABLE_TERM_UPDATE_ADMIN: "timetable-term-update",
		API_URN_TIMETABLE_TERM_DESTROY_ADMIN: "timetable-term-destroy",
		API_URN_TIMETABLE_TIMING_SHOW_ADMIN: "timetable-timing-show",
		API_URN_TIMETABLE_TIMING_UPDATE_ADMIN: "timetable-timing-update",
		API_URN_TIMETABLE_BOARD_PRESET_LIST_ADMIN: "timetable-board-preset-list",
		// Timetable V2 Setup step 3: periods a week and teacher limits (Node only)
		API_URN_TIMETABLE_PERIOD_SHOW_ADMIN: "timetable-period-show",
		API_URN_TIMETABLE_PERIOD_UPDATE_ADMIN: "timetable-period-update",
		API_URN_TIMETABLE_TEACHER_LIMIT_SHOW_ADMIN: "timetable-teacher-limit-show",
		API_URN_TIMETABLE_TEACHER_LIMIT_UPDATE_ADMIN: "timetable-teacher-limit-update",
		// Timetable V2 Setup step 5: checks, preferences, creating the timetable (a background run) (Node only)
		API_URN_TIMETABLE_CHECK_LIST_ADMIN: "timetable-check-list",
		API_URN_TIMETABLE_PREFERENCE_SHOW_ADMIN: "timetable-preference-show",
		API_URN_TIMETABLE_PREFERENCE_UPDATE_ADMIN: "timetable-preference-update",
		API_URN_TIMETABLE_GENERATE_ADMIN: "timetable-generate",
		API_URN_TIMETABLE_RUN_SHOW_ADMIN: "timetable-run-show",
		API_URN_TIMETABLE_RUN_CANCEL_ADMIN: "timetable-run-cancel",
		API_URN_TIMETABLE_ISSUE_LIST_ADMIN: "timetable-issue-list",
		API_URN_TIMETABLE_ISSUE_FIX_ADMIN: "timetable-issue-fix",
		API_URN_TIMETABLE_ISSUE_UNDO_ADMIN: "timetable-issue-undo",
		API_URN_TIMETABLE_PUBLISH_ADMIN: "timetable-publish",
		API_URN_TIMETABLE_CLASS_LIST_ADMIN: "timetable-class-list",
		API_URN_TIMETABLE_SLOT_LIST_ADMIN: "timetable-slot-list",
		API_URN_TIMETABLE_SLOT_MOVE_ADMIN: "timetable-slot-move",
		API_URN_TIMETABLE_SLOT_TEACHER_UPDATE_ADMIN: "timetable-slot-teacher-update",
		API_URN_TIMETABLE_ISSUE_PLACE_ADMIN: "timetable-issue-place",
		// Timetable V2 special timetables (some classes, some dates, other timings)
		API_URN_TIMETABLE_SPECIAL_LIST_ADMIN: "timetable-special-list",
		API_URN_TIMETABLE_SPECIAL_STORE_ADMIN: "timetable-special-store",
		API_URN_TIMETABLE_SPECIAL_SLOT_LIST_ADMIN: "timetable-special-slot-list",
		API_URN_TIMETABLE_SPECIAL_PLACE_ADMIN: "timetable-special-place",
		API_URN_TIMETABLE_SPECIAL_PUBLISH_ADMIN: "timetable-special-publish",
		API_URN_TIMETABLE_SPECIAL_DESTROY_ADMIN: "timetable-special-destroy",
		API_URN_TIMETABLE_SUBSTITUTION_LIST_ADMIN: "timetable-substitution-list",
		API_URN_TIMETABLE_SUBSTITUTION_APPROVE_ADMIN: "timetable-substitution-approve",
		API_URN_TIMETABLE_SUBSTITUTION_UPDATE_ADMIN: "timetable-substitution-update",
		API_URN_TIMETABLE_SUBSTITUTION_DESTROY_ADMIN: "timetable-substitution-destroy",
		API_URN_TIMETABLE_ABSENCE_PREVIEW_ADMIN: "timetable-absence-preview",
		API_URN_TIMETABLE_ABSENCE_STORE_ADMIN: "timetable-absence-store",
		API_URN_TIMETABLE_ABSENCE_DESTROY_ADMIN: "timetable-absence-destroy",
		API_URN_TIMETABLE_SETTING_SHOW_ADMIN: "timetable-setting-show",
		API_URN_TIMETABLE_SETTING_UPDATE_ADMIN: "timetable-setting-update",
		API_URN_TIMETABLE_ACTIVATION_SHOW: "timetable-activation-show",
		API_URN_TIMETABLE_ACTIVATION_UPDATE_ADMIN: "timetable-activation-update",
		API_URN_TIMETABLE_CHANGE_TABLE_DATA_ADMIN: "timetable-change-table-data",
		API_URN_TIMETABLE_EVENT_LIST_ADMIN: "timetable-event-list",
		API_URN_TIMETABLE_EVENT_STORE_ADMIN: "timetable-event-store",
		API_URN_TIMETABLE_EVENT_DESTROY_ADMIN: "timetable-event-destroy",
		API_URN_TIMETABLE_TERM_STEP_OPEN_ADMIN: "timetable-term-step-open",
		API_URN_TIMETABLE_PERIOD_REQUEST_TABLE_DATA_ADMIN: "timetable-period-request-table-data",
		API_URN_TIMETABLE_PERIOD_REQUEST_APPROVE_ADMIN: "timetable-period-request-approve",
		API_URN_TIMETABLE_PERIOD_REQUEST_REJECT_ADMIN: "timetable-period-request-reject",
		API_URN_TIMETABLE_PERIOD_REQUEST_UNDO_ADMIN: "timetable-period-request-undo",
		API_URN_TIMETABLE_PERIOD_REQUEST_OPTION_LIST_STAFF: "staff/timetable-period-request-option-list",
		API_URN_TIMETABLE_PERIOD_REQUEST_STORE_STAFF: "staff/timetable-period-request-store",
		API_URN_TIMETABLE_PERIOD_REQUEST_LIST_STAFF: "staff/timetable-period-request-list",
		API_URN_TIMETABLE_PERIOD_REQUEST_WITHDRAW_STAFF: "staff/timetable-period-request-withdraw",
		API_URN_TIMETABLE_OVERVIEW_STAFF: "staff/timetable-overview",
		API_URN_TIMETABLE_SHOW_STAFF: "staff/timetable-show",
		API_URN_TIMETABLE_CALENDAR_LIST_STAFF: "staff/timetable-calendar-list",
		API_URN_TIMETABLE_SUBSTITUTION_LIST_STAFF: "staff/timetable-substitution-list",
		API_URN_TIMETABLE_SHOW_STUDENT: "student/timetable-show",
		API_URN_TIMETABLE_CALENDAR_LIST_STUDENT: "student/timetable-calendar-list"
	};

	const config_public = {
		API_URN_PUBLIC_GET_APP_DATA_ADMIN: "get-app-data",
		API_URN_GET_APP_MODULE_LIST: "get-app-module",
		API_URN_APP_SCHOOL_SEARCH: "app/school-search",
		API_URN_APP_UPDATE_INFO: "app/update-info",
		API_URN_PUBLIC_GET_APP_NEWS_ADMIN: "app/get-news",
		API_URN_PUBLIC_GET_APP_ALBUMS_ADMIN: "app/get-albums",
		API_URN_PUBLIC_GET_ABOUT_US_SECTION_ADMIN: "app/get-about-us-section",
		API_URN_PUBLIC_GET_TESTIMONIAL_ADMIN: "app/get-testimonials",
		API_URN_PUBLIC_GET_SLIDER_ADMIN: "app/get-slider",
		API_URN_PUBLIC_GET_OUR_PROGRAMS_ADMIN: "app/get-our-programs",
		API_URN_PUBLIC_CONTACTUS_FORM_ADMIN: "app/contactus-form",
		API_URN_PUBLIC_ENROLL_FORM_ADMIN: "app/enrol-form",
		API_URN_GET_NEWS_DETAIL_ADMIN: "app/get-news-detail",
		API_URN_GET_OUR_PROGRAM_DETAIL_ADMIN: "app/get-our-programs-detail",
		API_URN_GET_EVENT_ADMIN: "app/get-event",
		API_URN_GET_EVENT_DETAIL_ADMIN: "app/get-event-detail",
		API_URN_GET_SCHOOL_LIST_ADMIN: "app/school-list",
		API_URN_GET_SCHOOL_DETAIL_ADMIN: "app/school-detail",
		API_URN_GET_PAGE_WEBSITE: "page",

		API_URN_WEBSITE_TC_SCHOOL: "website-tc-school",
		API_URN_WEBSITE_TC_ACADEMIC_YEAR: "website-tc-academic-year",
		API_URN_WEBSITE_TC_CLASS: "website-tc-class",
		API_URN_WEBSITE_TC_SECTION: "website-tc-section",
		API_URN_WEBSITE_TC_STUDENT: "website-tc-student",
		API_URN_WEBSITE_TC_DETAIL: "website-tc-detail"
	};

	const config_our_centers = {
		API_URN_OUR_CENTERS_STATE_DROPDOWN: "our-centers-state-dropdown",
		API_URN_OUR_CENTERS_CITY_DROPDOWN: "our-centers-city-dropdown",
		API_URN_OUR_CENTERS_SCHOOL_DROPDOWN: "our-centers-school-dropdown",
		API_URN_OUR_CENTERS_SCHOOL_DETAILS: "our-centers-school-details",
		API_URN_OUR_CENTERS_SCHOOL_STATE_CITY_DETAILS: "school-dropdown",
	}

	const config_test_report = {
		API_URN_TESTS_STORE_ADMIN: "tests-store",
		API_URN_TESTS_SHOW_ADMIN: "tests-show",
		API_URN_TESTS_EDIT_ADMIN: "tests-edit",
		API_URN_TESTS_UPDATE_ADMIN: "tests-update",
		API_URN_TESTS_DESTROY_ADMIN: "tests-destroy",
		API_URN_TEST_REPORT_CHANGE_LEADERBOARD_STATUS_ADMIN: "test-report-change-leaderboard-status",
		API_URN_TESTS_TABLE_DATA_ADMIN: "tests-table-data",
		API_URN_TESTS_REPORT_DATA_UPDATE_ADMIN: "test-report-data-update",
		API_URN_STUDENT_TESTS_TABLE_DATA: "student/test-table-data",
		API_URN_STUDENT_TEST_LEADERBOARD_PARENT: "student/test-leaderboard",
		API_URN_TEST_REPORT_DROPDOWN_ADMIN: "test-report-dropdown",

		API_URN_EXAM_TYPE_STORE_ADMIN: "exam-type-store",
		API_URN_EXAM_TYPE_EDIT_ADMIN: "exam-type-edit",
		API_URN_EXAM_TYPE_UPDATE_ADMIN: "exam-type-update",
		API_URN_EXAM_TYPE_DESTROY_ADMIN: "exam-type-destroy",
		API_URN_EXAM_TYPE_TABLE_DATA_ADMIN: "exam-type-table-data",
		API_URN_TEST_REPORT_CHANGE_STATUS_ADMIN: "test-report-change-status",
		API_URN_TEST_REPORT_EXAM_TYPE_CHANGE_STATUS_ADMIN: "exam-type-change-status",

		API_URN_TEST_REPORT_RESULT_SETTING_STORE_ADMIN: "test-report-result-setting-store",
		API_URN_TEST_REPORT_RESULT_SETTING_EDIT_ADMIN: "test-report-result-setting-edit",
		API_URN_TEST_REPORT_RESULT_SETTING_UPDATE_ADMIN: "test-report-result-setting-update",
		API_URN_TEST_REPORT_RESULT_SETTING_DESTROY_ADMIN: "test-report-result-setting-destroy",
		API_URN_TEST_REPORT_RESULT_SETTING_TABLE_DATA_ADMIN: "test-report-result-setting-table-data"
	};

	const config_notification = {
		API_URN_SEND_STUDENT_NOTIFICATION: "send-student-notification"
	};

	const config_dashboard = {
		API_URN_GET_DASHBOARD_DATA: "dashboard",
		API_URN_GET_STAFF_DASHBOARD: "staff-dashboard",
		API_URN_GET_DASHBOARD_DATA_PARENT: "parent/dashboard",
		API_URN_FEE_DEFAULTER_LIST: "fee-defaulter-list",
		API_URN_EXPORT_FEE_DEFAULTER_LIST: "export-fee-defaulter",
		API_URN_FRANCHISE_DASHBOARD: "franchise-dashboard",
		API_URN_FRANCHISE_DASHBOARD_CLASS_STUDENT_COUNT: "franchise-dashboard-class-student-count",
		API_URN_FRANCHISE_DASHBOARD_FEE_TYPE_SHOW_LIST: "franchise-feeFranchiseDashboard",
		API_URN_FRANCHISE_DASHBOARD_STUDENT_CATEGORY_COUNT: "franchise-dashboard-student-category-count"
	};

	const config_cctv = {
		API_URN_GET_CCTV_TABLE_DATA_PARENT: "parent-cctv-table-data/list",

		API_URN_CCTV_STORE_ADMIN: "cctv-store",
		API_URN_CCTV_EDIT_ADMIN: "cctv-edit",
		API_URN_CCTV_SHOW_ADMIN: "cctv-show",
		API_URN_CCTV_UPDATE_ADMIN: "cctv-update",
		API_URN_CCTV_DESTROY_ADMIN: "cctv-destroy",
		API_URN_CCTV_TABLE_DATA_ADMIN: "cctv-table-data",

		API_URN_CCTV_ASSIGN_STORE_ADMIN: "cctv-assign-store",
		API_URN_CCTV_ASSIGN_EDIT_ADMIN: "cctv-assign-edit",
		API_URN_CCTV_ASSIGN_SHOW_ADMIN: "cctv-assign-show",
		API_URN_CCTV_ASSIGN_UPDATE_ADMIN: "cctv-assign-update",
		API_URN_CCTV_ASSIGN_DESTROY_ADMIN: "cctv-assign-destroy",
		API_URN_CCTV_ASSIGN_TABLE_DATA_ADMIN: "cctv-assign-table-data",

		API_URN_CCTV_PACK_TABLE_DATA_PARENT: 'parent-pack-table-data',
		API_URN_CCTV_PROCESS_CCTV_PAYMENT_PARENT: "process-cctv-payment",

		API_URN_CCTV_PACK_TABLE_DATA_ADMIN: 'pack-table-data',
		API_URN_CCTV_ADD_PACK_ADMIN: 'pack-store',
		API_URN_CCTV_EDIT_PACK_ADMIN: 'pack-edit',
		API_URN_CCTV_UPDATE_PACK_ADMIN: 'pack-update',
		API_URN_CCTV_DELETE_PACK_ADMIN: 'pack-destroy',

		API_URN_CCTV_SETTINGS_UPDATE: 'cctv-access-setting',
		API_URN_CCTV_SETTINGS_GET: 'cctv-assign-setting-show',
		API_URN_CCTV_ACCESS_SIGNATURE_DELETE: 'cctv-access-destroy-signature',
		API_URN_CCTV_ACCESS_LOGO_DELETE: 'cctv-access-destroy-logo',

		API_URN_CCTV_INVOICE_TABLE_DATA_GET: 'invoice-table-data',
		API_URN_CCTV_INVOICE_SHOW_ADMIN: "invoice-show",
		API_URN_CCTV_INVOICE_CAMNCLOUD_LIST_ADMIN: "invoice-camncloud-list",
		API_URN_CCTV_INVOICE_GENERATE_CCTV_RECEIPT_ADMIN: "genrate-cctv-receipt",

		API_URN_CCTV_ACCESS_TABLE_DATA_GET: 'cctv-assign-students-list',
		API_URN_CCTV_ACCESS_DATA_UPDATE: 'cctv-assign-student-store-update',

		API_URN_CCTV_WATCH_LOG: 'cctv-watch-store',
		API_URN_CCTV_DETAIL: 'parent-cctv-detail',

		API_URN_CCTV_DAYCARE_ASSIGN_STORE_ADMIN: "cctv-daycare-assign-store",
		API_URN_CCTV_DAYCARE_ASSIGN_EDIT_ADMIN: "cctv-daycare-assign-edit",
		API_URN_CCTV_DAYCARE_ASSIGN_SHOW_ADMIN: "cctv-daycare-assign-show",
		API_URN_CCTV_DAYCARE_ASSIGN_UPDATE_ADMIN: "cctv-daycare-assign-update",
		API_URN_CCTV_DAYCARE_ASSIGN_DESTROY_ADMIN: "cctv-daycare-assign-destroy",
		API_URN_CCTV_DAYCARE_ASSIGN_TABLE_DATA_ADMIN: "cctv-daycare-assign-table-data",

		API_URN_CCTV_DAYCARE_ASSIGN_LIST: 'cctv-daycare-assign-students-list',
		API_URN_CCTV_UPDATE_DAYCARE_ASSIGN_LIST: 'cctv-daycare-assign-student-store-update',

		API_URN_PARENT_CCTV_DAYCARE_TABLE_DATA_PARENT: "parent-cctv-daycare-table-data/list",
		API_URN_PARENT_CCTV_DAYCARE_DETAIL_PARENT: "parent-cctv-daycare-detail",

		API_URN_ADMIN_CCTV_PROVIDER_LIST: 'cctv-provider-list',
		API_URN_ADMIN_CCTV_PROVIDER_ADD: 'cctv-provider-store',
		API_URN_ADMIN_CCTV_PROVIDER_DROPDOWN: 'cctv-provider-drop-down',

		API_URN_CCTV_CREATE_USER_ADMIN: "cctv-create-user",
		API_URN_CCTV_CREATE_CHANNEL_ADMIN: "cctv-create-channel",
		API_URN_CCTV_CREATE_ORDER_ADMIN: "cctv-create-order",
		API_URN_CCTV_ORDER_PAYMENT_FAIL_ADMIN: "cctv-order-payment-fail",
		API_URN_CCTV_ORDER_PAYMENT_SUCCESS_ADMIN: "cctv-order-payment-success",
		API_URN_CCTV_CAMSLOT_PRICE_ADMIN: "cctv-camslot-price",
		API_URN_CCTV_PACKAGE_ADMIN: "cctv-package"
	};
	const config_student_transfer = {
		API_URN_FRANCHISE_STUDENT_TRANSFER_TABLE_DATA: "franchise/student-transfer-table-data",
		API_URN_FRANCHISE_STUDENT_TRANSFER_SHOW: "franchise/student-transfer-show",
		API_URN_FRANCHISE_STUDENT_TRANSFER_ACCEPT: "franchise/student-transfer-accept",
		API_URN_FRANCHISE_STUDENT_TRANSFER_REJECT: "franchise/student-transfer-reject",
		API_URN_FRANCHISE_STUDENT_TRANSFER_DUES_SHOW: "franchise/student-transfer-dues-show",
		API_URN_FRANCHISE_STUDENT_TRANSFER_POLICY_TERMS_LIST: "franchise/student-transfer-policy-terms-list",
		API_URN_FRANCHISE_STUDENT_TRANSFER_STORE: "franchise/student-transfer-store",
		API_URN_FRANCHISE_STUDENT_TRANSFER_UPDATE: "franchise/student-transfer-update",
		API_URN_FRANCHISE_STUDENT_TRANSFER_DESTROY: "franchise/student-transfer-destroy",
		API_URN_FRANCHISE_STUDENT_TRANSFER_FEE_SCHEDULE_FORM_DATA: "franchise/student-transfer-fee-schedule-form-data",
		API_URN_FRANCHISE_STUDENT_TRANSFER_CUSTOMIZE_SCHEDULE_FEE: "franchise/student-transfer-customize-schedule-fee",
		API_URN_FRANCHISE_STUDENT_TRANSFER_CUSTOMIZE_SCHEDULE_FEE_DESTROY: "franchise/student-transfer-customize-schedule-fee-destroy",
		API_URN_FRANCHISE_STUDENT_TRANSFER_INSTALLMENT_ACTION_STATUS_UPDATE: "franchise/student-transfer-installment-action-status-update",

		API_URN_FRANCHISE_STUDENT_TRANSFER_SETTING_STORE: "franchise/student-transfer-setting-store",
		API_URN_FRANCHISE_STUDENT_TRANSFER_SETTING_UPDATE: "franchise/student-transfer-setting-update",
		API_URN_FRANCHISE_STUDENT_TRANSFER_SETTING_DETAILS: "franchise/student-transfer-setting-show",

		API_URN_FRANCHISE_STUDENT_TRANSFER_POLICY_TABLE_DATA: "franchise/student-transfer-policy-table-data",
		API_URN_FRANCHISE_STUDENT_TRANSFER_POLICY_SHOW: "franchise/student-transfer-policy-show",
		API_URN_FRANCHISE_STUDENT_TRANSFER_POLICY_STORE: "franchise/student-transfer-policy-store",
		API_URN_FRANCHISE_STUDENT_TRANSFER_POLICY_UPDATE: "franchise/student-transfer-policy-update",
		API_URN_FRANCHISE_STUDENT_TRANSFER_POLICY_DELETE: "franchise/student-transfer-policy-destroy",
		API_URN_FRANCHISE_STUDENT_TRANSFER_POLICY_ADD_TERMS: "franchise/student-transfer-policy-terms-store",
		API_URN_FRANCHISE_STUDENT_TRANSFER_POLICY_DELETE_TERMS: "franchise/student-transfer-policy-terms-destroy",

		API_URN_ADMIN_STUDENT_TRANSFER_TABLE_DATA: "student-transfer-table-data",
		API_URN_ADMIN_STUDENT_TRANSFER_SHOW: "student-transfer-show",
		API_URN_ADMIN_STUDENT_TRANSFER_DUES_SHOW: "student-transfer-dues-show",
		API_URN_ADMIN_STUDENT_TRANSFER_POLICY_TERMS_LIST: "student-transfer-policy-terms-list",
		API_URN_ADMIN_STUDENT_TRANSFER_STORE: "student-transfer-store",
		API_URN_ADMIN_STUDENT_TRANSFER_DESTROY: "student-transfer-destroy",
		API_URN_ADMIN_STUDENT_TRANSFER_UPDATE: "student-transfer-update",
	}
	const config_franchise = {
		API_URN_FRANCHISE_SCHOOL_STORE: "school-store",
		API_URN_FRANCHISE_SCHOOL_TABLE_DATA: "school-table-data",
		API_URN_FRANCHISE_SCHOOL_CHANGE_STATUS: "school-change-status",
		API_URN_FRANCHISE_SCHOOL_EDIT_DATA: "school-edit",
		API_URN_FRANCHISE_SCHOOL_UPDATE_DATA: "school-update",
		API_URN_FRANCHISE_GET_CATEGORY_TABLE_DATA: "category-table-data",
		API_URN_FRANCHISE_EDIT_CATEGORY_DATA: "category-edit",
		API_URN_FRANCHISE_ADD_CATEGORY_DATA: "category-store",
		API_URN_FRANCHISE_UPDATE_CATEGORY_DATA: "category-update",
		API_URN_FRANCHISE_DELETE_CATEGORY_DATA: "category-destroy",
		API_URN_FRANCHISE_GET_VARIANT_TABLE_DATA: "variants-table-data",
		API_URN_FRANCHISE_EDIT_VARIANT_DATA: "variants-edit",
		API_URN_FRANCHISE_ADD_VARIANT_DATA: "variants-store",
		API_URN_FRANCHISE_UPDATE_VARIANT_DATA: "variants-update",
		API_URN_FRANCHISE_DELETE_VARIANT_DATA: "variants-destroy",
		API_URN_FRANCHISE_GET_OPTIONS_TABLE: "option-table-data",
		API_URN_FRANCHISE_EDIT_OPTIONS: "option-edit",
		API_URN_FRANCHISE_ADD_OPTIONS: "option-store",
		API_URN_FRANCHISE_UPDATE_OPTIONS: "option-update",
		API_URN_FRANCHISE_DELETE_OPTIONS: "option-destroy",
		API_URN_FRANCHISE_GET_PRODUCT_TABLE: "product-table-data",
		API_URN_FRANCHISE_EDIT_PRODUCT: "product-edit",
		API_URN_FRANCHISE_ADD_PRODUCT: "product-store",
		API_URN_FRANCHISE_UPDATE_PRODUCT: "product-update",
		API_URN_FRANCHISE_DELETE_PRODUCT: "product-destroy",
		API_URN_FRANCHISE_GET_PRODUCT_DETAILS: "product-show",
		API_URN_FRANCHISE_IMAGE_DESTROY_PRODUCT: "product-image-destroy",
		API_URN_FRANCHISE_VARIANT_DESTROY_PRODUCT: "product-variant-destroy",
		API_URN_FRANCHISE_GET_ORDER_TABLE: "order-request-table-data",
		API_URN_FRANCHISE_GET_ORDER_DETAILS: "order-request-show",
		API_URN_FRANCHISE_ORDER_REQUEST_CANCEL: "order-request-cancel",
		API_URN_FRANCHISE_UPDATE_ORDER_DETAIL: "delivery-store",
		API_URN_FRANCHISE_ORDER_LOT_DELIVERED: "order-lot-delivered",
		API_URN_FRANCHISE_ORDER_LOT_DISPATCH: "order-lot-dispatch",
		API_URN_FRANCHISE_ORDER_REQUEST_DESTROY: "order-request-destroy",
		API_URN_FRANCHISE_GET_GENERAL_SETTINGS: "franchise-general-edit",
		API_URN_FRANCHISE_DELETE_GENERAL_SETTINGS_LOGO: "franchise-general-destroy-logo",
		API_URN_FRANCHISE_UPDATE_GENERAL_SETTINGS: "franchise-general-update",
		API_URN_FRANCHISE_PRODUCT_UPDATE_INVENTORY: "product-update-inventory",
		API_URN_FRANCHISE_POSTER_COVER_DESTROY: "franchise-general-destroy",

		API_URN_FRANCHISE_GET_KYC_EDIT: "franchise/configuration/kyc-setting-edit",
		API_URN_FRANCHISE_GET_KYC_UPDATE: "franchise/configuration/kyc-setting-update",

		API_URN_FRANCHISE_GET_PROGRAM_TYPE_TABLE_DATA: "franchise/program-type-table-data",
		API_URN_FRANCHISE_GET_PROGRAM_TYPE_STATUS_CHANGE: "franchise/program-type-status-change",
		API_URN_FRANCHISE_GET_PROGRAM_TYPE_UPDATE: "franchise/program-type-update",
		API_URN_FRANCHISE_GET_PROGRAM_TYPE_DROPDOWN: "get-program-type",

		API_URN_FRANCHISE_GET_ENQUIRY_SOURCES_TABLE: "enquiry-source-table-data",
		API_URN_FRANCHISE_ADD_ENQUIRY_SOURCES: "enquiry-source-store",
		API_URN_FRANCHISE_UPDATE_ENQUIRY_SOURCES: "enquiry-source-update",
		API_URN_FRANCHISE_DELETE_ENQUIRY_SOURCES: "enquiry-source-destroy",
		API_URN_FRANCHISE_CHANGE_STATUS_ENQUIRY_SOURCES: "enquiry-source-change-status",

		API_URN_FRANCHISE_GET_ENQUIRY_CLASS_TABLE: "franchise-enquiry-class-table-data",
		API_URN_FRANCHISE_DELETE_ENQUIRY_CLASS: "franchise-enquiry-class-destroy",
		API_URN_FRANCHISE_ADD_ENQUIRY_CLASS: "franchise-enquiry-class-store",
		API_URN_FRANCHISE_UPDATE_ENQUIRY_CLASS: "franchise-enquiry-class-update",

		API_URN_FRANCHISE_STORE_LEAD_STAGE: "franchise/enquiry-lead-store",
		API_URN_FRANCHISE_UPDATE_LEAD_STAGE: "franchise/enquiry-lead-update",
		API_URN_FRANCHISE_DELETE_LEAD_STAGE: "franchise/enquiry-lead-destroy",
		API_URN_FRANCHISE_EDIT_LEAD_STAGE: "franchise/enquiry-lead-edit",
		API_URN_FRANCHISE_GET_ALL_LEAD_STAGE: "franchise/enquiry-lead-all-edit",
		API_URN_FRANCHISE_GET_LEAD_STAGE_TABLE: "franchise/enquiry-lead-table-data",
		API_URN_FRANCHISE_STORE_LEAD_STAGE_DROPDOWN: "franchise/enquiry-lead-dropdown",
		API_URN_FRANCHISE_STORE_LEAD_STAGE_FOLLOW_UP_UPDATE: "franchise-enquiry-followUp-trans",

		API_URN_FRANCHISE_GET_STUDENT_ENQUIRY_TABLE: "franchise-student-enquiry-table-data",
		API_URN_FRANCHISE_GET_EDIT_STUDENT_ENQUIRY: "franchise-student-enquiry-edit",
		API_URN_FRANCHISE_UPDATE_STUDENT_ENQUIRY: "franchise-student-enquiry-update",
		API_URN_FRANCHISE_VIEW_STUDENT_ENQUIRY: "franchise-student-enquiry-show",
		API_URN_FRANCHISE_ADD_STUDENT_ENQUIRY: "franchise-student-enquiry-store",
		API_URN_FRANCHISE_STUDENT_ENQUIRY_PRE_ADMISSION_STORE: "franchise/enquiry-admission-setting-store",
		API_URN_FRANCHISE_STUDENT_ENQUIRY_PRE_ADMISSION_EDIT: "franchise/enquiry-admission-setting-edit",
		API_URN_FRANCHISE_STUDENT_ENQUIRY_SETTING_EDIT: "franchise/enquiry-setting-franchise-edit",
		API_URN_FRANCHISE_STUDENT_ENQUIRY_SETTING_STORE: "franchise/enquiry-setting-franchise-store",
		API_URN_FRANCHISE_DELETE_STUDENT_ENQUIRY: "franchise-student-enquiry-destroy",

		API_URN_FRANCHISE_GET_FEETYPE_TABLE: "royalty-feetype-table-data",
		API_URN_FRANCHISE_GET_EDIT_FEETYPE: "royalty-feetype-edit",
		API_URN_FRANCHISE_UPDATE_FEETYPE: "royalty-feetype-update",
		API_URN_FRANCHISE_ADD_FEETYPE: "royalty-feetype-store",
		API_URN_FRANCHISE_DELETE_FEETYPE: "royalty-feetype-destroy",

		API_URN_FRANCHISE_GET_ROYALTY_SETUP_TABLE: "royalty-setup-table-data",
		API_URN_FRANCHISE_GET_EDIT_ROYALTY_SETUP: "royalty-setup-edit",
		API_URN_FRANCHISE_UPDATE_ROYALTY_SETUP: "royalty-setup-update",
		API_URN_FRANCHISE_ADD_ROYALTY_SETUP: "royalty-setup-store",
		API_URN_FRANCHISE_GET_ROYALTY_SETUP_DETAIL: "royalty-setup-show",
		API_URN_FRANCHISE_DELETE_ROYALTY_SETUP: "royalty-setup-destroy",


		API_URN_FRANCHISE_GET_ROYALTY_COLLECTION_TABLE: "royalty-collection-table-data",
		API_URN_FRANCHISE_GET_EDIT_ROYALTY_COLLECTION: "royalty-collection-edit",
		API_URN_FRANCHISE_UPDATE_ROYALTY_COLLECTION: "royalty-collection-update",
		API_URN_FRANCHISE_ADD_ROYALTY_COLLECTION: "royalty-collection-store",
		API_URN_FRANCHISE_GET_ROYALTY_COLLECTION_DETAIL: "royalty-collection-show",
		API_URN_FRANCHISE_DELETE_ROYALTY_COLLECTION: "royalty-collection-destroy",

		API_URN_FRANCHISE_GET_SCHOOL_ROYALTY_TABLE: "royalty-configuration-table-data",

		API_URN_FRANCHISE_GET_CURRICULLUM_CATEGORY_TABLE: 'curriculum-category-table-data',
		API_URN_FRANCHISE_ADD_CURRICULLUM_CATEGORY: 'curriculum-category-store',
		API_URN_FRANCHISE_GET_EDIT_CURRICULLUM_CATEGORY: 'curriculum-category-edit',
		API_URN_FRANCHISE_UPDATE_CURRICULLUM_CATEGORY: 'curriculum-category-update',
		API_URN_FRANCHISE_DELETE_CURRICULLUM_CATEGORY: 'curriculum-category-destroy',

		API_URN_FRANCHISE_GET_CURRICULLUM_TOPIC_TABLE: 'curriculum-topic-table-data',
		API_URN_FRANCHISE_ADD_CURRICULLUM_TOPIC: 'curriculum-topic-store',
		API_URN_FRANCHISE_GET_EDIT_CURRICULLUM_TOPIC: 'curriculum-topic-edit',
		API_URN_FRANCHISE_UPDATE_CURRICULLUM_TOPIC: 'curriculum-topic-update',
		API_URN_FRANCHISE_DELETE_CURRICULLUM_TOPIC: 'curriculum-topic-destroy',

		API_URN_FRANCHISE_GET_CURRICULLUM_TABLE: 'curriculum-table-data',
		API_URN_FRANCHISE_SHOW_CURRICULLUM: 'curriculum-show',
		API_URN_FRANCHISE_ADD_CURRICULLUM: 'curriculum-store',
		API_URN_FRANCHISE_GET_EDIT_CURRICULLUM: 'curriculum-edit',
		API_URN_FRANCHISE_UPDATE_CURRICULLUM: 'curriculum-update',
		API_URN_FRANCHISE_DELETE_CURRICULLUM: 'curriculum-destroy',
		API_URN_FRANCHISE_PDF_CURRICULLUM_UPDATE_STATUS: 'curriculum-change-status',


		API_URN_FRANCHISE_GET_ACCESS_CURRICULLUM_TABLE: 'curriculum-access-table-data',
		API_URN_FRANCHISE_CURRICULUM_ACCESS_UPDATE_END_DATE: "curriculum-access-update-end-date",

		API_URN_FRANCHISE_CURRICULUM_PROVIDER_TABLE_DATA: "franchise/curriculum-provider-table-data",
		API_URN_FRANCHISE_CURRICULUM_PROVIDER_CONTENT: "franchise/curriculum-provider-content",
		API_URN_FRANCHISE_CURRICULUM_PROVIDER_CHECK_DEMO_DATE: "franchise/curriculum-provider-check-demo-date",
		API_URN_FRANCHISE_CURRICULUM_PROVIDER_DEMO_REQUEST: "franchise/curriculum-provider-demo-request",
		API_URN_FRANCHISE_CURRICULUM_INTEGRATE_TABLE_DATA: "franchise/curriculum-integrate-table-data",
		API_URN_FRANCHISE_CURRICULUM_INTEGRATE_REQUEST: "franchise/curriculum-integrate-request",

		API_URN_FRANCHISE_CURRICULUM_LESSON_PLAN_TEMPLATE_STORE: "franchise/curriculum-lesson-plan-template",
		API_URN_FRANCHISE_CURRICULUM_LESSON_PLAN_TEMPLATE_LIST: "franchise/curriculum-lesson-plan-template-list",
		API_URN_FRANCHISE_CURRICULUM_LESSON_PLAN_TEMPLATE_SHOW_EDIT: "franchise/curriculum-lesson-plan-template",
		API_URN_FRANCHISE_CURRICULUM_LESSON_PLAN_TEMPLATE_UPDATE: "franchise/curriculum-lesson-plan-template",
		API_URN_FRANCHISE_CURRICULUM_LESSON_PLAN_TEMPLATE_DELETE: "franchise/curriculum-lesson-plan-template",
		API_URN_FRANCHISE_CURRICULUM_LESSON_PLAN_TEMPLATE_DROPDOWN: "franchise/curriculum-lesson-plan-template-dropdown",
		API_URN_FRANCHISE_CURRICULUM_LESSON_PLAN: "franchise/curriculum-lesson-plan",
		API_URN_FRANCHISE_CURRICULUM_LESSON_PLAN_EDIT: "franchise/curriculum-lesson-plan-edit",
		API_URN_FRANCHISE_CURRICULUM_LESSON_PLAN_UPDATE: "franchise/curriculum-lesson-plan",
		API_URN_FRANCHISE_CURRICULUM_LESSON_PLAN_LIST: "franchise/curriculum-lesson-plan-list",
		API_URN_FRANCHISE_CURRICULUM_LESSON_PLAN_CHAPTER_DROPDOWN: "franchise/curriculum-lesson-plan-chapter-dropdown",
		API_URN_FRANCHISE_CURRICULUM_LESSON_PLAN_SHOW: "franchise/curriculum-lesson-plan",
		API_URN_FRANCHISE_CURRICULUM_LESSON_PLAN_DELETE: "franchise/curriculum-lesson-plan",
		API_URN_FRANCHISE_CURRICULUM_LESSON_PLAN_CHANGE_STATUS: "franchise/curriculum-lesson-plan-change-status",

		API_URN_FRANCHISE_CURRICULUM_LESSON_PLAN_CHAPTER: "franchise/curriculum-lesson-plan-chapter",
		API_URN_FRANCHISE_CURRICULUM_LESSON_PLAN_CHAPTER_RENAME: "franchise/curriculum-lesson-plan-chapter",
		API_URN_FRANCHISE_CURRICULUM_LESSON_PLAN_CHAPTER_DELETE: "franchise/curriculum-lesson-plan-chapter",

		API_URN_FRANCHISE_CURRICULUM_LESSON_PLAN_TOPIC: "franchise/curriculum-lesson-plan-topic",
		API_URN_FRANCHISE_CURRICULUM_LESSON_PLAN_TOPIC_RENAME: "franchise/curriculum-lesson-plan-topic",
		API_URN_FRANCHISE_CURRICULUM_LESSON_PLAN_TOPIC_SHOW_EDIT: "franchise/curriculum-lesson-plan-topic",
		API_URN_FRANCHISE_CURRICULUM_LESSON_PLAN_TOPIC_DELETE: "franchise/curriculum-lesson-plan-topic",

		API_URN_FRANCHISE_CURRICULUM_LESSON_PLAN_SUB_TOPIC_STORE: "franchise/curriculum-lesson-plan-sub-topic",
		API_URN_FRANCHISE_CURRICULUM_LESSON_PLAN_SUB_TOPIC_UPDATE: "franchise/curriculum-lesson-plan-sub-topic",
		API_URN_FRANCHISE_CURRICULUM_LESSON_PLAN_SUB_TOPIC_DELETE: "franchise/curriculum-lesson-plan-sub-topic",
		API_URN_FRANCHISE_CURRICULUM_LESSON_PLAN_SUB_TOPIC_SHOW_EDIT: "franchise/curriculum-lesson-plan-sub-topic",

		API_URN_FRANCHISE_CURRICULUM_LESSON_PLAN_SUB_TOPIC_RESOURCE_STORE: "franchise/curriculum-lesson-plan-sub-topic-resource",
		API_URN_FRANCHISE_CURRICULUM_LESSON_PLAN_SUB_TOPIC_RESOURCE_DELETE: "franchise/curriculum-lesson-plan-sub-topic-resource",
		API_URN_FRANCHISE_CURRICULUM_LESSON_PLAN_SUB_TOPIC_RESOURCE_RENAME: "franchise/curriculum-lesson-plan-sub-topic-resource",

		API_URN_FRANCHISE_CURRICULUM_LESSON_PLAN_ALLOCATE_BRANCH_LIST: "franchise/curriculum-lesson-plan-allocated-branch-list",
		API_URN_FRANCHISE_CURRICULUM_LESSON_PLAN_ALLOCATE_BRANCH_DROPDOWN: "franchise/curriculum-lesson-plan-allocate-branch-dropdown",
		API_URN_FRANCHISE_CURRICULUM_LESSON_PLAN_DE_ALLOCATE: "franchise/curriculum-lesson-plan-de-allocate",
		API_URN_FRANCHISE_CURRICULUM_LESSON_PLAN_ALLOCATE: "franchise/curriculum-lesson-plan-allocate",
		API_URN_FRANCHISE_CURRICULUM_LESSON_PLAN_ALLOCATED_STAFF_LIST: "franchise/curriculum-lesson-plan-allocated-staff-list",
		API_URN_FRANCHISE_CURRICULUM_LESSON_PLAN_ALLOCATE_DEALLOCATE_STAFF: "franchise/curriculum-lesson-plan-allocate-deallocate-staff",
		API_URN_FRANCHISE_CURRICULUM_LESSON_PLAN_ALLOCATE_STAFF_DROPDOWN: "franchise/curriculum-lesson-plan-allocate-staff-dropdown",
		API_URN_FRANCHISE_CURRICULUM_LESSON_PLAN_SETTING_STORE: "franchise/curriculum-lesson-plan-setting",
		API_URN_FRANCHISE_CURRICULUM_LESSON_PLAN_SETTING_EDIT: "franchise/curriculum-lesson-plan-setting",

		API_URN_FRANCHISE_CURRICULUM_ASSIGN_TABLE_DATA: "franchise/curriculum-assign-table-data",
		API_URN_FRANCHISE_CURRICULUM_ASSIGN_STORE: "franchise/curriculum-assign-school",
		API_URN_FRANCHISE_CURRICULUM_ASSIGN_SCHOOL_DROPDOWN: "franchise/curriculum-assign-school-dropdown",
		API_URN_FRANCHISE_CURRICULUM_ASSIGN_CLASS: "franchise/curriculum-assign-class",


		API_URN_FRANCHISE_GET_STAFF_TABLE: 'franchiser-staff-table-data',
		API_URN_FRANCHISE_SHOW_STAFF: 'franchiser-staff-show',
		API_URN_FRANCHISE_ADD_STAFF: 'franchiser-staff-store',
		API_URN_FRANCHISE_GET_EDIT_STAFF: 'franchiser-staff-edit',
		API_URN_FRANCHISE_DELETE_STAFF_DOCUMENT: 'franchiser-staff-document-destroy',
		API_URN_FRANCHISE_UPDATE_STAFF: 'franchiser-staff-update',
		API_URN_FRANCHISE_DELETE_STAFF: 'franchiser-staff-destroy',
		API_URN_FRANCHISE_STAFF_DROPDOWN: "franchiser-staff-dropdown",
		API_URN_FRANCHISE_STAFF_BRANCH_DESIGNATION_DROPDOWN: "franchise/designation-dropdown",

		API_URN_FRANCHISE_OVERVIEW_GET_STAFF_TABLE: 'franchise/staff-table-data',
		API_URN_FRANCHISE_OVERVIEW_SHOW_STAFF: 'franchise/staff-show',
		API_URN_FRANCHISE_OVERVIEW_ADD_STAFF: 'franchise/staff-store',
		API_URN_FRANCHISE_OVERVIEW_GET_EDIT_STAFF: 'franchise/staff-edit',
		API_URN_FRANCHISE_OVERVIEW_UPDATE_STAFF: 'franchise/staff-update',
		API_URN_FRANCHISE_OVERVIEW_DELETE_STAFF: 'franchise/staff-destroy',
		API_URN_FRANCHISE_OVERVIEW_CHANGE_STATUS_STAFF: 'franchise/staff-change-status',
		API_URN_FRANCHISE_EXPORT_STAFF: 'franchise/staff-export',
		API_URN_FRANCHISE_EXCEL_IMPORT_STAFF: 'franchise/staff-excel-import',
		API_URN_FRANCHISE_EXCEL_EXPORT_STAFF: 'franchise/staff-excel-export',

		API_URN_FRANCHISE_OVERVIEW_GET_STUDENT_TABLE: 'franchise/student-table-data',
		API_URN_FRANCHISE_OVERVIEW_SHOW_STUDENT: 'franchise/student-show',
		API_URN_FRANCHISE_OVERVIEW_SHOW_STUDENT_MULTIPLE: 'franchise/student-show-multiple',
		API_URN_FRANCHISE_OVERVIEW_ADD_STUDENT: 'franchise/student-store',
		API_URN_FRANCHISE_OVERVIEW_GET_EDIT_STUDENT: 'franchise/student-edit',
		API_URN_FRANCHISE_OVERVIEW_UPDATE_STUDENT: 'franchise/student-update',
		API_URN_FRANCHISE_OVERVIEW_DELETE_STUDENT: 'franchise/student-destroy',
		API_URN_FRANCHISE_OVERVIEW_CHANGE_STATUS_STUDENT: 'franchise/student-change-status',
		API_URN_FRANCHISE_EXPORT_STUDENT: 'franchise/student-export',
		API_URN_FRANCHISE_EXCEL_EXPORT_STUDENT: 'franchise/student-export-excel',
		API_URN_FRANCHISE_EXCEL_IMPORT_STUDENT: 'franchise/student-import-excel',

		API_URN_FRANCHISE_ENQUIRY_STORE: "franchise-enquiry-store",
		API_URN_STUDENT_ENQUIRY_EXPORT: "franchise-export-enquiry-csv",
		API_URN_FRANCHISE_ENQUIRY_EDIT: "franchise-enquiry-edit",
		API_URN_FRANCHISE_ENQUIRY_UPDATE: "franchise-enquiry-update",
		API_URN_FRANCHISE_ENQUIRY_DELETE: "franchise-enquiry-destroy",
		API_URN_FRANCHISE_ENQUIRY_SHOW: "franchise-enquiry-show",
		API_URN_FRANCHISE_ENQUIRY_TABLE_DATA: "franchise-enquiry-table-data",
		API_URN_FRANCHISE_ENQUIRY_CONVERT: "franchise-enquiry-convert-update",
		API_URN_FRANCHISE_ENQUIRY_FOLLOWUP_UPDATE: "franchise-enquiry-followup-update",
		API_URN_FRANCHISE_ENQUIRY_DROP: "franchise-enquiry-drop-update",
		API_URN_FRANCHISE_GUEST_ENQUIRY_STORE: "guest-franchise-enquiry",
		API_URN_FRANCHISE_GUEST_ENQUIRY_INVESTMENT_DROPDOWN: "get-franchise-investment-dropdown",
		API_URN_FRANCHISE_ENQUIRY_DOWNLOAD_TEMPLATE: "franchise-enquiry-download-template",
		API_URN_FRANCHISE_ENQUIRY_IMPORT_EXCEL: "franchise-enquiry-import-excel",
		API_URN_FRANCHISE_ENQUIRY_EXPORT_EXCEL: "franchise-enquiry-export-excel",

		API_URN_FRANCHISE_ENQUIRY_INVESTMENT_TYPE_STORE: "investment-type-store",
		API_URN_FRANCHISE_ENQUIRY_INVESTMENT_TYPE_EDIT: "investment-type-edit",
		API_URN_FRANCHISE_ENQUIRY_INVESTMENT_TYPE_UPDATE: "investment-type-update",
		API_URN_FRANCHISE_ENQUIRY_INVESTMENT_TYPE_DELETE: "investment-type-destroy",
		API_URN_FRANCHISE_ENQUIRY_INVESTMENT_TYPE_TABLE_DATA: "investment-type-table-data",
		API_URN_FRANCHISE_ENQUIRY_INVESTMENT_TYPE_DROPDOWN: "investment-type-dropdown",

		API_URN_FRANCHISE_ENQUIRY_DROP_REASON_STORE: "franchise-enquiry-reason-store",
		API_URN_FRANCHISE_ENQUIRY_DROP_REASON_EDIT: "franchise-enquiry-reason-edit",
		API_URN_FRANCHISE_ENQUIRY_DROP_REASON_UPDATE: "franchise-enquiry-reason-update",
		API_URN_FRANCHISE_ENQUIRY_DROP_REASON_DESTORY: "franchise-enquiry-reason-destroy",
		API_URN_FRANCHISE_ENQUIRY_DROP_REASON_SHOW: "franchise-enquiry-reason-show",
		API_URN_FRANCHISE_ENQUIRY_DROP_REASON_TABLE_DATA: "franchise-enquiry-reason-table-data",
		API_URN_FRANCHISE_ENQUIRY_DROP_REASON_DROPDOWN: "franchise-enquiry-reason-dropdown",

		API_URN_FRANCHISE_ENQUIRY_LEAD_STORE: "franchise-enquiry-lead-store",
		API_URN_FRANCHISE_ENQUIRY_LEAD_EDIT: "franchise-enquiry-lead-edit",
		API_URN_FRANCHISE_ENQUIRY_LEAD_ALL_EDIT: "franchise-enquiry-lead-all-edit",
		API_URN_FRANCHISE_ENQUIRY_LEAD_UPDATE: "franchise-enquiry-lead-update",
		API_URN_FRANCHISE_ENQUIRY_LEAD_DESTROY: "franchise-enquiry-lead-destroy",
		API_URN_FRANCHISE_ENQUIRY_LEAD_TABLE_DATA: "franchise-enquiry-lead-table-data",
		API_URN_FRANCHISE_ENQUIRY_LEAD_DROPDOWN: "franchise-enquiry-lead-dropdown",


		API_URN_FRANCHISE_OVERVIEW_GET_EX_STUDENT_TABLE: 'franchise/ex-student-table-data',
		API_URN_FRANCHISE_OVERVIEW_ADD_EX_STUDENT: 'franchise/ex-student-store',

		API_URN_FRANCHISE_OVERVIEW_GET_STUDENT_HISTORY_TABLE: 'franchise/student-delete-history',
		API_URN_FRANCHISE_OVERVIEW_RESTORE_STUDENT: 'franchise/student-restore',

		API_URN_FRANCHISE_STUDENT_COLLECTION_FEE_REPORT: "franchise/student-collection-fee-report",
		API_URN_FRANCHISE_STUDENT_PENDING_FEE_REPORT: "franchise/student-pending-fee-report",
		API_URN_FRANCHISE_COLLECT_FEE_REPORT_DATA: "franchise/collect-fee-report-data",
		API_URN_FRANCHISE_EXPORT_COLLECT_FEE_REPORT_DATA: "franchise/export-collect-fee-report-data",
		API_URN_FRANCHISE_EXPORT_PENDING_FEE_REPORT_DATA: "franchise/student-pending-installment-export",
		API_URN_FRANCHISE_DELETE_FEE_REPORT_DATA: "franchise/delete-fee-report-data",
		API_URN_FRANCHISE_STUDENT_FEE_TABLE_DATA: "franchise/student-fee-table-data",
		API_URN_FRANCHISE_STUDENT_FEE_PRINT_LIST: "franchise/student-fee-print-list",
		API_URN_FRANCHISE_STUDENT_PRINT_CLASS_FEE_CONFIG: "franchise/student-print-class-fee-config",
		API_URN_FRANCHISE_STUDENT_FEE_DISCOUNT_TABLE_DATA: "franchise/student-fee-discount-table-data",
		API_URN_FRANCHISE_STUDENT_FEE_STATES: "franchise/student-fee-states",
		API_URN_FRANCHISE_STUDENT_FEE_DATA_EXPORT: "franchise/export-student-fee-data",
		API_URN_FRANCHISE_OVERALL_COLLECTION_DATA_EXPORT: "franchise/export-overall-collection",
		API_URN_FRANCHISE_STUDENT_FEE_DATA_DAYCARE_EXPORT: "franchise/export-daycare-fee-data",
		API_URN_FRANCHISE_EASEBUZZ_REPORT: "franchise/payment-settlement-list",
		API_URN_FRANCHISE_EASEBUZZ_REPORT_FETCH: "franchise/sync-payment--settlement-transaction",
		API_URN_FRANCHISE_EASEBUZZ_BRANCHWISE_REPORT: "franchise/payment-settlement-transaction-list",
		API_URN_FRANCHISE_EASEBUZZ_REPORT_STUDENT_WISE: "franchise/payment-settlement-transaction-detail",
		//**************************** Fee Management Module API's in Franchise Side  ************************************//

		/*************************
			 * Fee Type
			 * ***********************/

		API_URN_FRANCHISE_STUDENT_FEE_TYPE_STORE: "franchise/configration/fee-type-store",
		API_URN_FRANCHISE_STUDENT_FEE_TYPE_VIEW_LIST: "franchise/configration/fee-type-show",
		API_URN_FRANCHISE_STUDENT_FEE_TYPE_EDIT: "franchise/configration/fee-type-edit",
		API_URN_FRANCHISE_STUDENT_FEE_TYPE_UPDATE: "franchise/configration/fee-type-update",
		API_URN_FRANCHISE_STUDENT_FEE_TYPE_DESTROY: "franchise/configration/fee-type-destroy",
		API_URN_FRANCHISE_STUDENT_FEE_TYPE_CHANGE: "franchise/configration/fee-type-change-status",
		API_URN_FRANCHISE_STUDENT_FEE_TYPE_LIST: "franchise/configration/fee-type-table-data",
		API_URN_FRANCHISE_STUDENT_FEE_TYPE_DROPDOWN_LIST: "franchise/configration/fee-type-dropdown",

		/*************************
			 * Class Configuration Type
			 * ***********************/

		API_URN_FRANCHISE_STUDENT_FEE_CONFIGURATION_TYPE_STORE: "franchise/configration/class-config-type-store",
		API_URN_FRANCHISE_STUDENT_FEE_CONFIGURATION_TYPE_VIEW_LIST: "franchise/configration/class-config-type-show",
		API_URN_FRANCHISE_STUDENT_FEE_CONFIGURATION_TYPE_EDIT: "franchise/configration/class-config-type-edit",
		API_URN_FRANCHISE_STUDENT_FEE_CONFIGURATION_TYPE_UPDATE: "franchise/configration/class-config-type-update",
		API_URN_FRANCHISE_STUDENT_FEE_CONFIGURATION_TYPE_DESTROY: "franchise/configration/class-config-type-destroy",
		API_URN_FRANCHISE_STUDENT_FEE_CONFIGURATION_TYPE_MARK_DEFAULT: "franchise/configration/class-config-type-mark-default",
		API_URN_FRANCHISE_STUDENT_FEE_CONFIGURATION_TYPE_LIST: "franchise/configration/class-config-type-table-data",
		API_URN_FRANCHISE_STUDENT_FEE_CONFIGURATION_TYPE_DROPDOWN_LIST: "franchise/configration/class-config-type-drop-down",


		/*************************
			 * Class Fee Template
			 * ***********************/

		API_URN_FRANCHISE_STUDENT_FEE_TEMPLATE_STORE: "franchise/configration/fee-template-store",
		API_URN_FRANCHISE_STUDENT_FEE_TEMPLATE_VIEW_LIST: "franchise/configration/fee-template-show",
		API_URN_FRANCHISE_STUDENT_FEE_TEMPLATE_EDIT: "franchise/configration/fee-template-edit",
		API_URN_FRANCHISE_STUDENT_FEE_TEMPLATE_UPDATE: "franchise/configration/fee-template-update",
		API_URN_FRANCHISE_STUDENT_FEE_TEMPLATE_DESTROY: "franchise/configration/fee-template-destroy",
		API_URN_FRANCHISE_STUDENT_FEE_TEMPLATE_LIST: "franchise/configration/fee-template-table-data",
		API_URN_FRANCHISE_STUDENT_FEE_TEMPLATE_DROPDOWN_LIST: "franchise/configration/fee-template-dropdown",
		API_URN_FRANCHISE_STUDENT_FEE_TEMPLATE_STATUS_CHANGE: "franchise/configration/fee-template-change-status",
		API_URN_FRANCHISE_STUDENT_FEE_TEMPLATE_COPY: "franchise/configuration/copy-template",
		API_URN_FRANCHISE_STUDENT_FEE_TEMPLATE_TIER_WISE_BRANCH: "franchise/configration/fee-template-school-dropdown",

		/*************************
			 * Fee Configuration
			 * ***********************/

		API_URN_FRANCHISE_STUDENT_FEE_CONFIGURATION_STORE: "franchise/configration/fee-configuration-store",
		API_URN_FRANCHISE_STUDENT_FEE_CONFIGURATION_EDIT: "franchise/configration/fee-configuration-edit",
		API_URN_FRANCHISE_STUDENT_FEE_CONFIGURATION_UPDATE: "franchise/configration/fee-configuration-update",
		API_URN_FRANCHISE_STUDENT_FEE_CONFIGURATION_DESTROY: "franchise/configration/fee-configuration-destroy",
		API_URN_FRANCHISE_STUDENT_FEE_CONFIGURATION_LIST: "franchise/configration/fee-configuration-table-data",
		API_URN_FRANCHISE_STUDENT_FEE_COPY_CONFIGURATION: "franchise/configration/copy-school-fee-configuration",

		/*************************
			 * Fee General Settings
			 * ***********************/

		API_URN_FRANCHISE_STUDENT_FEE_MANAGEMENT_SETTINGS_ADD: "franchise/configration/fee-setting-update",
		API_URN_FRANCHISE_STUDENT_FEE_MANAGEMENT_SETTINGS_VIEW: "franchise/configration/fee-setting-show",

		/*************************
			 * Fee Branch Settings
			 * ***********************/

		API_URN_FRANCHISE_STUDENT_FEE_MANAGEMENT_BRANCH_SETTINGS_ADD: "franchise/configration/fee-customize-setting-update",
		API_URN_FRANCHISE_STUDENT_FEE_MANAGEMENT_BRANCH_SETTINGS_VIEW: "franchise/configration/fee-customize-setting-table-data",

		/*************************
			 * Fee Customize Settings
			 * ***********************/

		API_URN_FRANCHISE_STUDENT_FEE_MANAGEMENT_BRANCH_CUSTOMIZE_SETTINGS_ADD: "franchise/configration/fee-configuration-setting-update",
		API_URN_FRANCHISE_STUDENT_FEE_MANAGEMENT_BRANCH_CUSTOMIZE_SETTINGS_VIEW: "franchise/configration/fee-configuration-setting-show",

		/*************************
			 * Discount Category
			 * ***********************/

		API_URN_FRANCHISE_STUDENT_FEE_DISCOUNT_STORE: "franchise/configration/fee-discount-store",
		API_URN_FRANCHISE_STUDENT_FEE_DISCOUNT_VIEW: "franchise/configration/fee-discount-show",
		API_URN_FRANCHISE_STUDENT_FEE_DISCOUNT_EDIT: "franchise/configration/fee-discount-edit",
		API_URN_FRANCHISE_STUDENT_FEE_DISCOUNT_UPDATE: "franchise/configration/fee-discount-update",
		API_URN_FRANCHISE_STUDENT_FEE_DISCOUNT_DESTROY: "franchise/configration/fee-discount-destroy",
		API_URN_FRANCHISE_STUDENT_FEE_DISCOUNT_LIST: "franchise/configration/fee-discount-table-data",
		API_URN_FRANCHISE_STUDENT_FEE_DISCOUNT_DROPDOWN_LIST: "franchise/configration/fee-discount-drop-down",
		//**************************** End ***************************************//

		//**************************** Fee Reconcilation Module API's in Franchise Side  ************************************//

		/*************************
			 * Fee Reconcilation
			 * ***********************/
		API_URN_FRANCHISE_FEE_REPORT_RECONCILATION_VERIFIED_LIST: "franchise/feereconcilation/verified-table-data",
		API_URN_FRANCHISE_FEE_REPORT_RECONCILATION_UNVERIFIED_LIST: "franchise/feereconcilation/unverified-table-data",
		API_URN_FRANCHISE_FEE_REPORT_RECONCILATION_OVERALL_LIST: "franchise/feereconcilation/overall-table-data",
		API_URN_FRANCHISE_FEE_REPORT_RECONCILATION_STATUS_CHANGE: "franchise/feereconcilation/changes-status",
		API_URN_FRANCHISE_FEE_REPORT_RECONCILATION_SETTINGS_EDIT: "franchise/feereconcilation/setting-edit",
		API_URN_FRANCHISE_FEE_REPORT_RECONCILATION_SETTINGS_UPDATE: "franchise/feereconcilation/setting-update",
		API_URN_FRANCHISE_FEE_REPORT_RECONCILATION_EXPORT: "franchise/feereconcilation/report-export",


		//**************************** End ***************************************//
		API_URN_FRANCHISE_HOLIDAY_CALENDAR_STORE: "franchise/holiday-calendar-store",
		API_URN_FRANCHISE_HOLIDAY_CALENDAR_EDIT: "franchise/holiday-calendar-edit",
		API_URN_FRANCHISE_HOLIDAY_CALENDAR_UPDATE: "franchise/holiday-calendar-update",
		API_URN_FRANCHISE_HOLIDAY_CALENDAR_DESTROY: "franchise/holiday-calendar-destroy",
		API_URN_FRANCHISE_HOLIDAY_CALENDAR_TABLE_DATA: "franchise/holiday-calendar-table-data",
		API_URN_FRANCHISE_HOLIDAY_CALENDAR_DATA: "franchise/holiday-calendar-data",
		API_URN_FRANCHISE_HOLIDAY_CALENDAR_IMPORT: "franchise/holiday-calendar-import",

		API_URN_FRANCHISE_STUDENT_ENQUIRY_TYPE_STORE: "enquiry-type-store",
		API_URN_FRANCHISE_STUDENT_ENQUIRY_TYPE_SHOW: "enquiry-type-show",
		API_URN_FRANCHISE_STUDENT_ENQUIRY_TYPE_EDIT: "enquiry-type-edit",
		API_URN_FRANCHISE_STUDENT_ENQUIRY_TYPE_UPDATE: "enquiry-type-update",
		API_URN_FRANCHISE_STUDENT_ENQUIRY_TYPE_DESTROY: "enquiry-type-destroy",
		API_URN_FRANCHISE_STUDENT_ENQUIRY_TYPE_CHANGE_STATUS: "enquiry-type-change-status",
		API_URN_FRANCHISE_STUDENT_ENQUIRY_TYPE_TABLE_DATA: "enquiry-type-table-data",
		API_URN_FRANCHISE_STUDENT_ENQUIRY_TYPE_DROPDOWN: "enquiry-type-dropdown",

		API_URN_FRANCHISE_SCHOOL_TIER_STORE: "school-tier-store",
		API_URN_FRANCHISE_SCHOOL_TIER_SHOW: "school-tier-show",
		API_URN_FRANCHISE_SCHOOL_TIER_DESTROY: "school-tier-destroy",
		API_URN_FRANCHISE_SCHOOL_TIER_EDIT: "school-tier-edit",
		API_URN_FRANCHISE_SCHOOL_TIER_DROPDOWN: "school-tier-dropdown",
		API_URN_FRANCHISE_SCHOOL_TIER_DROPDOWN_NEW: "school-tier-dropdown-new",
		API_URN_FRANCHISE_SCHOOL_TIMEZONE: "timezone",
		API_URN_FRANCHISE_SCHOOL_TIER_UPDATE: "school-tier-update",
		API_URN_FRANCHISE_SCHOOL_TIER_TABLE_DATA: "school-tier-table-data",
		// --------------------------------- Branch Group API's --------------------------------- //
		API_URN_FRANCHISE_BRANCH_GROUP_STORE: "school-group-store",
		API_URN_FRANCHISE_BRANCH_GROUP_DESTROY: "school-group-destroy",
		API_URN_FRANCHISE_BRANCH_GROUP_EDIT: "school-group-edit",
		API_URN_FRANCHISE_BRANCH_GROUP_DROPDOWN: "school-group-dropdown",
		API_URN_FRANCHISE_BRANCH_GROUP_UPDATE: "school-group-update",
		API_URN_FRANCHISE_GET_BRANCH_FROM_GROUP: "get-school-group-dropdown",
		API_URN_FRANCHISE_BRANCH_GROUP_TABLE_DATA: "school-group-table-data",

		// --------------------------------- School Restrict Setting API's --------------------------------- //
		API_URN_FRANCHISE_SCHOOL_CHANGE_RESTRICT_SETTING_STATUS: "school-change-restrict-setting-status",
		API_URN_FRANCHISE_SCHOOL_CHANGE_RESTRICT_ACCOUNT_STATUS: "school-change-restrict-account-status",

		API_URN_FRANCHISE_COMMUNICATION_CATEGORY_STORE: "franchise/communication-category-store",
		API_URN_FRANCHISE_COMMUNICATION_CATEGORY_EDIT: "franchise/communication-category-edit",
		API_URN_FRANCHISE_COMMUNICATION_CATEGORY_UPDATE: "franchise/communication-category-update",
		API_URN_FRANCHISE_COMMUNICATION_CATEGORY_DESTROY: "franchise/communication-category-destroy",
		API_URN_FRANCHISE_COMMUNICATION_CATEGORY_TABLE_DATA: "franchise/communication-category-table-data",
		API_URN_FRANCHISE_COMMUNICATION_CATEGORY_DROPDOWN: "franchise/communication-category-dropdown",

		API_URN_FRANCHISE_COMMUNICATION_SUB_CATEGORY_STORE: "franchise/communication-sub-category-store",
		API_URN_FRANCHISE_COMMUNICATION_SUB_CATEGORY_EDIT: "franchise/communication-sub-category-edit",
		API_URN_FRANCHISE_COMMUNICATION_SUB_CATEGORY_UPDATE: "franchise/communication-sub-category-update",
		API_URN_FRANCHISE_COMMUNICATION_SUB_CATEGORY_DESTROY: "franchise/communication-sub-category-destroy",
		API_URN_FRANCHISE_COMMUNICATION_SUB_CATEGORY_TABLE_DATA: "franchise/communication-sub-category-table-data",
		API_URN_FRANCHISE_COMMUNICATION_SUB_CATEGORY_DROPDOWN: "franchise/communication-sub-category-dropdown",

		API_URN_FRANCHISE_COMMUNICATION_STORE: "franchise/communication-store",
		API_URN_FRANCHISE_COMMUNICATION_EDIT: "franchise/communication-edit",
		API_URN_FRANCHISE_COMMUNICATION_SHOW: "franchise/communication-show",
		API_URN_FRANCHISE_COMMUNICATION_TABLE_DATA: "franchise/communication-table-data",
		API_URN_FRANCHISE_COMMUNICATION_CHANGE_STATUS: "franchise/communication-change-status",
		API_URN_FRANCHISE_COMMUNICATION_DESTROY: "franchise/communication-destroy",
		API_URN_FRANCHISE_COMMUNICATION_DESTROY_ATTACHMENT: "franchise/communication-destroy-attachment",
		API_URN_FRANCHISE_COMMUNICATION_DESTROY_SINGLE_BRANCH: "franchise/communication-destroy-single-branch",
		API_URN_FRANCHISE_COMMUNICATION_UPDATE: "franchise/communication-update",
		API_URN_FRANCHISE_COMMUNICATION_CATEGORY_SUBCATEGORY: "franchise/communication-category-subcategory",
		API_URN_FRANCHISE_COMMUNICATION_SETTING_STORE_GET: "franchise/communication-setting-store-get",
		API_URN_FRANCHISE_COMMUNICATION_ASSIGN_BRANCHES: "franchise/communication-assign-branches",
		API_URN_FRANCHISE_COMMUNICATION_EXTEND_EXPIRY: "franchise/communication-extend-expiry",

		API_URN_FRANCHISE_GET_STAFF_MODULE_RIGHT: 'franchiser-staff-module-right',
		API_URN_FRANCHISE_GET_STAFF_UPDATE_MODULE_RIGHT: 'franchiser-staff-update-module-right',

		API_URN_FRANCHISE_ADD_STAFF_DESIGNATION: 'franchiser-staff-designation-store',
		API_URN_FRANCHISE_EDIT_STAFF_DESIGNATION: 'franchiser-staff-designation-edit',
		API_URN_FRANCHISE_UPDATE_STAFF_DESIGNATION: 'franchiser-staff-designation-update',
		API_URN_FRANCHISE_DELETE_STAFF_DESIGNATION: "franchiser-staff-designation-destroy",
		API_URN_FRANCHISE_STAFF_DESIGNATION_TABLE_DATA: "franchiser-staff-designation-table-data",
		API_URN_FRANCHISE_STAFF_DESIGNATION_DROPDOWN: "franchiser-staff-designation-dropdown",

		API_URN_FRANCHISE_GET_ACADEMIC_YEAR_LIST: "franchise-academic-year-table-data",
		API_URN_FRANCHISE_EDIT_ACADEMIC_YEAR: "franchise-academic-year-edit",
		API_URN_FRANCHISE_UPDATE_ACADEMIC_YEAR: "franchise-academic-year-update",
		API_URN_FRANCHISE_DELETE_ACADEMIC_YEAR: "franchise-academic-year-destroy",
		API_URN_FRANCHISE_ADD_ACADEMIC_YEAR: "franchise-academic-year-store",
		API_URN_FRANCHISE_ACADEMIC_YEAR_DROPDOWN_LIST: "franchise-academic-year-drop-down",

		API_URN_FRANCHISE_NEXT_ACADEMIC_YEAR: "franchise-get-next-academic-year",

		API_URN_FRANCHISE_GET_CURRENT_USER_YEAR: "get-current-franchiser-user-year",
		API_URN_FRANCHISE_UPDATE_CURRENT_USER_YEAR: "update-current-franchiser-user-year",

		API_URN_FRANCHISE_GET_ACADEMIC_YEAR: "change-franchiser-academic-year-show",
		API_URN_FRANCHISE_CHANGE_ACADEMIC_YEAR: "change-franchiser-academic-year-update",

		API_URN_FRANCHISE_INVENTORY_VENDOR_ADD: "franchise/inventory-vendor-add",
		API_URN_FRANCHISE_INVENTORY_VENDOR_UPDATE: "franchise/inventory-vendor-update",
		API_URN_FRANCHISE_INVENTORY_VENDOR_DELETE: "franchise/inventory-vendor-destroy",
		API_URN_FRANCHISE_INVENTORY_GET_VENDOR: "franchise/inventory-vendor-view",
		API_URN_FRANCHISE_INVENTORY_EDIT_VENDOR: "franchise/inventory-vendor-edit",
		API_URN_FRANCHISE_INVENTORY_VENDOR_DROPDOWN: "franchise/inventory-vendor-dropdown",
		API_URN_FRANCHISE_INVENTORY_GET_VENDOR_LIST: "franchise/inventory-vendor-list",

		API_URN_FRANCHISE_INVENTORY_ADD_PRODUCT: "franchise/inventory-product-add",
		API_URN_FRANCHISE_INVENTORY_EDIT_PRODUCT: "franchise/inventory-product-edit",
		API_URN_FRANCHISE_INVENTORY_UPDATE_PRODUCT: "franchise/inventory-product-update",
		API_URN_FRANCHISE_INVENTORY_PRODUCT_LIST: "franchise/inventory-product-list",

		API_URN_FRANCHISE_INVENTORY_STORE_ADD: "franchise/inventory-store-add",
		API_URN_FRANCHISE_INVENTORY_STORE_EDIT: "franchise/inventory-store-edit",
		API_URN_FRANCHISE_INVENTORY_GET_STORE_LIST: "franchise/inventory-store-list",
		API_URN_FRANCHISE_INVENTORY_DELETE_STORE: "franchise/inventory-store-destroy",
		API_URN_FRANCHISE_INVENTORY_UPDATE_STORE: "franchise/inventory-store-update",

		API_URN_FRANCHISE_INVENTORY_STORE_MANAGE_ADD_PRODUCT: "franchise/inventory-manage-product-add",
		API_URN_FRANCHISE_INVENTORY_STORE_MANAGE_EDIT_PRODUCT: "franchise/inventory-manage-product-edit",
		API_URN_FRANCHISE_INVENTORY_STORE_MANAGE_DELETE_PRODUCT: "franchise/inventory-manage-product-destroy",
		API_URN_FRANCHISE_INVENTORY_STORE_MANAGE_UPDATE_PRODUCT: "franchise/inventory-manage-product-update",
		API_URN_FRANCHISE_INVENTORY_STORE_MANAGE_LIST_PRODUCT: "franchise/inventory-manage-product-list",
		API_URN_FRANCHISE_INVENTORY_PRODUCT_DROPDOWN: "product-dropdown",
		API_URN_FRANCHISE_INVENTORY_STORE_DROPDOWN: "franchise/inventory-store-dropdown",

		API_URN_FRANCHISE_INVENTORY_PRODUCT_STORE_ADD: "franchise/product-store",
		API_URN_FRANCHISE_INVENTORY_PRODUCT_STORE_EDIT: "franchise/product-edit",
		API_URN_FRANCHISE_INVENTORY_PRODUCT_STORE_UPDATE: "franchise/product-update",
		API_URN_FRANCHISE_INVENTORY_PRODUCT_DELETE: "franchise/product-destroy",
		API_URN_FRANCHISE_INVENTORY_PRODUCT_IMAGE_DELETE: "franchise/product-image-destroy",
		API_URN_FRANCHISE_INVENTORY_PRODUCT_VARIANT_DELETE: "franchise/product-variant-destroy",
		API_URN_FRANCHISE_INVENTORY_PRODUCT_UPDATE_INVENTORY: "franchise/product-update-inventory",
		API_URN_FRANCHISE_INVENTORY_PRODUCT_SHOW: "franchise/product-show",
		API_URN_FRANCHISE_INVENTORY_PRODUCT_TABLE_DATA: "franchise/product-table-data",
		API_URN_FRANCHISE_INVENTORY_PRODUCT_DROPDOWN_LIST: "franchise/product-dropdown",
		API_URN_FRANCHISE_INVENTORY_PRODUCT_CHANGE_STATUS: "franchise/product-change-status",
		API_URN_FRANCHISE_INVENTORY_PRODUCT_PARENT_SIDE_VISIBILITY_UPDATE: "franchise/change-parent-status",
		API_URN_FRANCHISE_INVENTORY_PRODUCT_GET_STOCK_DETAIL: "franchise/get-product-stock-detail",
		API_URN_FRANCHISE_INVENTORY_PRODUCT_UPDATE_STOCK_DETAIL: "franchise/update-product-stock-detail",
		//**************************************************** Inventory Shipping Rule API's ****************************************************//
		API_URN_FRANCHISE_INVENTORY_SHIPPING_RULE_STORE: "franchise/inv/shipping-rule-store",
		API_URN_FRANCHISE_INVENTORY_SHIPPING_RULE_UPDATE: "franchise/inv/shipping-rule-update",
		API_URN_FRANCHISE_INVENTORY_SHIPPING_RULE_DESTROY: "franchise/inv/shipping-rule-destroy",
		API_URN_FRANCHISE_INVENTORY_SHIPPING_RULE_EDIT: "franchise/inv/shipping-rule-edit",
		API_URN_FRANCHISE_INVENTORY_SHIPPING_RULE_TABLE_DATA: "franchise/inv/shipping-rule-table-data",
		API_URN_FRANCHISE_INVENTORY_SHIPPING_RULE_STATUS_UPDATE: "franchise/inv/shipping-rule-status-update",

		API_URN_FRANCHISE_INVENTORY_PRODUCT_KIT_STORE: "franchise/product-kit-store",
		API_URN_FRANCHISE_INVENTORY_PRODUCT_KIT_EDIT: "franchise/product-kit-edit",
		API_URN_FRANCHISE_INVENTORY_PRODUCT_KIT_UPDATE: "franchise/product-kit-update",
		API_URN_FRANCHISE_INVENTORY_PRODUCT_KIT_DESTROY: "franchise/product-kit-destroy",
		API_URN_FRANCHISE_INVENTORY_PRODUCT_KIT_IMAGE_DESTROY: "franchise/product-kit-image-destroy",
		API_URN_FRANCHISE_INVENTORY_PRODUCT_KIT_ITEM_DESTORY: "franchise/product-kit-item-destroy",
		API_URN_FRANCHISE_INVENTORY_PRODUCT_KIT_SHOW: "franchise/product-kit-show",
		API_URN_FRANCHISE_INVENTORY_PRODUCT_KIT_TABLE_DATA: "franchise/product-kit-table-data",
		API_URN_FRANCHISE_INVENTORY_PRODUCT_KIT_DROPDOWN: "franchise/product-kit-dropdown",
		API_URN_FRANCHISE_INVENTORY_PRODUCT_KIT_CHANGE_STATUS: "franchise/product-kit-change-status",
		//**************************************************** Inventory Warehouse API's ****************************************************//
		API_URN_FRANCHISE_INVENTORY_WAREHOUSE_STORE: "franchise/inv/warehouse-store",
		API_URN_FRANCHISE_INVENTORY_WAREHOUSE_UPDATE: "franchise/inv/warehouse-update",
		API_URN_FRANCHISE_INVENTORY_WAREHOUSE_DESTROY: "franchise/inv/warehouse-destroy",
		API_URN_FRANCHISE_INVENTORY_WAREHOUSE_STATUS_UPDATE: "franchise/inv/warehouse-status-update",
		API_URN_FRANCHISE_INVENTORY_WAREHOUSE_EDIT: "franchise/inv/warehouse-edit",
		API_URN_FRANCHISE_INVENTORY_WAREHOUSE_SHOW: "franchise/inv/warehouse-show",
		API_URN_FRANCHISE_INVENTORY_WAREHOUSE_TABLE_DATA: "franchise/inv/warehouse-table-data",
		API_URN_FRANCHISE_INVENTORY_WAREHOUSE_DROPDOWN: "franchise/inv/warehouse-dropdown",
		API_URN_FRANCHISE_INVENTORY_WAREHOUSE_ADD_STOCK: "franchise/inv/warehouse-add-stock",
		API_URN_FRANCHISE_INVENTORY_WAREHOUSE_PRODUCT_TABLE_DATA: "franchise/inv/warehouse-product-table-data",
		API_URN_FRANCHISE_INVENTORY_WAREHOUSE_PRODUCT_STOCK_HISTORY: "franchise/inv/warehouse-product-stock-history",
		API_URN_FRANCHISE_INVENTORY_WAREHOUSE_MAKE_PRIMARY: "franchise/inv/warehouse-make-primary",

		//**************************************************** Service Charge API's ****************************************************//
		API_URN_FRANCHISER_SERVICE_CHARGE_TABLE_DATA: "franchiser/service-charge-table-data",
		API_URN_FRANCHISER_SERVICE_CHARGE_SHOW: "franchiser/service-charge-show",
		API_URN_FRANCHISER_SERVICE_CHARGE_STORE: "franchiser/service-charge-store",
		API_URN_FRANCHISER_SERVICE_CHARGE_UPDATE: "franchiser/service-charge-update",
		API_URN_FRANCHISER_SERVICE_CHARGE_DESTROY: "franchiser/service-charge-destroy",
		API_URN_FRANCHISER_SERVICE_CHARGE_SETTING_SHOW: "franchiser/service-charge-setting-show",
		API_URN_FRANCHISER_SERVICE_CHARGE_SETTING_STORE: "franchiser/service-charge-setting-store",
		API_URN_FRANCHISER_SERVICE_CHARGE_COLLECTION_TABLE: "franchiser/service-charge-school-collection",
		API_URN_FRANCHISER_KIT_APPLY_SERVICE_CHARGE_DISCOUNT: "admin/kit-apply-service-charge-discount",
		API_URN_FRANCHISER_KIT_SERVICE_CHARGE_SCHOOL_LIST: "franchiser/service-charge-school-list",
		API_URN_FRANCHISER_KIT_SERVICE_CHARGE_DISCOUNT_APPLY: "franchiser/service-charge-discount-apply",

		// Franchiser Service Charge Class Fee Setting
		API_URN_FRANCHISER_SERVICE_CHARGE_CLASS_FEE_SETTING_TABLE_DATA: "franchiser/service-charge-class-fee-setting-table-data",
		API_URN_FRANCHISER_SERVICE_CHARGE_CLASS_FEE_SETTING_SHOW: "franchiser/service-charge-class-fee-setting-show",
		API_URN_FRANCHISER_SERVICE_CHARGE_CLASS_FEE_SETTING_STORE: "franchiser/service-charge-class-fee-setting-store",
		API_URN_FRANCHISER_SERVICE_CHARGE_CLASS_FEE_SETTING_UPDATE: "franchiser/service-charge-class-fee-setting-update",
		API_URN_FRANCHISER_SERVICE_CHARGE_CLASS_FEE_SETTING_DESTROY: "franchiser/service-charge-class-fee-setting-destroy",


		API_URN_FRANCHISE_MASK_SETTING_SHOW: "franchise/mask-setting-show",
		API_URN_FRANCHISE_MASK_SETTING_STORE: "franchise/mask-setting-store",

		API_URN_FRANCHISE_COMMUNICATION_TEMPLATE_STORE: "franchise/communication-template-store",
		API_URN_FRANCHISE_COMMUNICATION_TEMPLATE_EDIT: "franchise/communication-template-edit",
		API_URN_FRANCHISE_COMMUNICATION_TEMPLATE_UPDATE: "franchise/communication-template-update",
		API_URN_FRANCHISE_COMMUNICATION_TEMPLATE_DELETE: "franchise/communication-template-destroy",
		API_URN_FRANCHISE_COMMUNICATION_TEMPLATE_TABLE_DATA: "franchise/communication-template-table-data",
		API_URN_FRANCHISE_COMMUNICATION_TEMPLATE_DROPDOWN: "franchise/communication-template-dropdown",

		API_URN_FRANCHISE_PRODUCT_ORDER_TABLE_DATA: "franchise/order-table-data",
		API_URN_FRANCHISE_PRODUCT_ORDER_SHOW: "franchise/order-show",
		API_URN_FRANCHISE_PRODUCT_BULK_ORDER_ACCEPT: "franchise/order-bulk-accept",
		API_URN_FRANCHISE_PRODUCT_BULK_ORDER_DISPATCH: "franchise/order-bulk-dispatch",
		API_URN_FRANCHISE_PRODUCT_BULK_ORDER_DELIVERED: "franchise/order-bulk-delivered",
		API_URN_FRANCHISE_PRODUCT_ORDER_LOT_DELIVERED: "franchise/order-lot-delivered",
		API_URN_FRANCHISE_PRODUCT_ORDER_LOT_DISPATCH: "franchise/order-lot-dispatch",
		API_URN_FRANCHISE_PRODUCT_ORDER_DESTORY_DISPATCH: "franchise/order-destroy",

		API_URN_FRANCHISE_PRODUCT_ORDER_DELIVERY_STORE: "franchise/delivery-store",
		API_URN_FRANCHISE_PRODUCT_ORDER_LOT_STATUS_UPDATE: "franchise/order-lot-status-update",
		API_URN_FRANCHISE_PRODUCT_DELIVERY_SHOW: "franchise/delivery-show",
		API_URN_FRANCHISE_PRODUCT_ACCEPT_ORDER_SHOW: "franchise/accept-order-show",

		API_URN_FRANCHISE_KIT_ORDER_CANCEL_ORDER: "franchise/order-cancel",

		API_URN_FRANCHISE_KIT_PRODUCT_INVOICE_TABLE_DATA: "franchise/product-invoice-table-data",
		API_URN_FRANCHISE_KIT_PRODUCT_INVOICE_DETAIL_SHOW: "franchise/product-invoice-show",
		API_URN_FRANCHISE_KIT_PRODUCT_INVOICE_DELETE: "franchise/product-invoice-destroy",
		API_URN_FRANCHISE_KIT_PRODUCT_INVOICE_STORE: "franchise/product-invoice-store",
		API_URN_FRANCHISE_KIT_PRODUCT_INVOICE_ORDER_MANUAL_STORE: "franchise/order-manual-store",
		API_URN_FRANCHISE_KIT_PRODUCT_INVOICE_NEXT_NO: "franchise/order-next-invoice-no",
		API_URN_FRANCHISE_KIT_PRODUCT_INVOICE_COLLECTION_STORE: "franchise/product-invoice-collection-store",
		API_URN_FRANCHISE_KIT_PRODUCT_VARIANT_DROPDOWN: "franchise/get-product-variant-dropdown",

		API_URN_FRANCHISE_KIT_PRODUCT_GET_DETAIL: "franchise/get-product-detail-kit",
		API_URN_FRANCHISE_KIT_PRODUCT_DESTORY: "franchise/product-kit-destroy",

		API_URN_FRANCHISE_KIT_PRODUCT_GENERATE_SKU: "franchise/generate-product-unique-sku",
		API_URN_FRANCHISE_KIT_ORDER_EXPORT: "franchise/order-export",

		API_URN_FRANCHISE_GST_SETTING_UPDATE: "franchise/gst-setting-update",
		API_URN_FRANCHISE_GST_SETTING_SHOW: "franchise/gst-setting-show",
		API_URN_FRANCHISE_GST_SETTINGS_DELETE_LOGO: "franchise/gst-setting-delete-logo",

		API_URN_FRANCHISE_CLASS_MANAGEMENT_CLASS_STORE: "franchise/class-store",
		API_URN_FRANCHISE_CLASS_MANAGEMENT_CLASS_SHOW: "franchise/class-show",
		API_URN_FRANCHISE_CLASS_MANAGEMENT_CLASS_EDIT: "franchise/class-edit",
		API_URN_FRANCHISE_CLASS_MANAGEMENT_CLASS_UPDATE: "franchise/class-update",
		API_URN_FRANCHISE_CLASS_MANAGEMENT_CLASS_DELETE: "franchise/class-destroy",
		API_URN_FRANCHISE_CLASS_MANAGEMENT_CLASS_TABLE_DATA: "franchise/class-table-data",
		API_URN_FRANCHISE_CLASS_MANAGEMENT_CLASS_CHANGE_STATUS: "franchise/class-change-status",

		API_URN_FRANCHISE_CLASS_MANAGEMENT_CLASS_CATEGORY_STORE: "franchise/class-category-store",
		API_URN_FRANCHISE_CLASS_MANAGEMENT_CLASS_CATEGORY_EDIT: "franchise/class-category-edit",
		API_URN_FRANCHISE_CLASS_MANAGEMENT_CLASS_CATEGORY_UPDATE: "franchise/class-category-update",
		API_URN_FRANCHISE_CLASS_MANAGEMENT_CLASS_CATEGORY_DESTORY: "franchise/class-category-destroy",
		API_URN_FRANCHISE_CLASS_MANAGEMENT_CLASS_CATEGORY_TABLE_DATA: "franchise/class-category-table-data",
		API_URN_FRANCHISE_CLASS_MANAGEMENT_CLASS_CATEGORY_CHANGE_STATUS: "franchise/class-category-change-status",
		API_URN_FRANCHISE_CLASS_MANAGEMENT_CLASS_CATEGORY_DROP_DOWN: "franchise/class-category-drop-down",
		API_URN_FRANCHISE_CLASS_MANAGEMENT_SCHOOL_CLASS_CATEGORY_UPDATE: "franchise/school-class-category-update",

		//Franchise subject management API's
		// --------------------------------- Subject API's --------------------------------- //
		API_URN_FRANCHISE_SUBJECT_MANAGEMENT_SUBJECT_STORE: "franchise/subject-store",
		API_URN_FRANCHISE_SUBJECT_MANAGEMENT_SUBJECT_EDIT: "franchise/subject-edit",
		API_URN_FRANCHISE_SUBJECT_MANAGEMENT_SUBJECT_UPDATE: "franchise/subject-update",
		API_URN_FRANCHISE_SUBJECT_MANAGEMENT_SUBJECT_DESTROY: "franchise/subject-destroy",
		API_URN_FRANCHISE_SUBJECT_MANAGEMENT_SUBJECT_TABLE_DATA: "franchise/subject-table-data",
		API_URN_FRANCHISE_SUBJECT_MANAGEMENT_SUBJECT_CHANGE_STATUS: "franchise/subject-status-change",


		API_URN_FRANCHISE_GLOBAL_RIGHTS_STAFF_RIGHT_VIEW: "staff-module-right-global",
		API_URN_FRANCHISE_GLOBAL_RIGHTS_STAFF_RIGHT_UPDATE: "staff-update-module-right-global",

		API_URN_FRANCHISE_GLOBAL_RIGHTS_STUDENT_RIGHT_VIEW: "student-rights-global",
		API_URN_FRANCHISE_GLOBAL_RIGHTS_STUDENT_RIGHT_UPDATE: "student-rights-global-update",

		API_URN_FRANCHISE_DESIGNATION_STORE: "franchise/designation-store",
		API_URN_FRANCHISE_DESIGNATION_EDIT: "franchise/designation-edit",
		API_URN_FRANCHISE_DESIGNATION_UPDATE: "franchise/designation-update",
		API_URN_FRANCHISE_DESIGNATION_DESTROY: "franchise/designation-destroy",
		API_URN_FRANCHISE_DESIGNATION_TABLE_LIST_DATA: "franchise/designation-table-data",
		API_URN_FRANCHISE_DESIGNATION_STATUS_CHANGE: "franchise/designation-status-change",
		API_URN_FRANCHISE_DESIGNATION_DROPDOWN: "franchise/designation-dropdown",
		API_URN_FRANCHISE_NOTIFICATION_SETTINGS_GET: "notification-module-list",
		API_URN_FRANCHISE_NOTIFICATION_SETTINGS_POST: "notification-module-store-update",

		// Fee Management Fee Type Section
		API_URN_FRANCHISE_FEE_MANAGEMENT_ADD_FEE_TYPE_STORE: "franchise/fee-type-store",
		API_URN_FRANCHISE_FEE_MANAGEMENT_VIEW_FEE_TYPE: "franchise/fee-type-show?id",
		API_URN_FRANCHISE_FEE_MANAGEMENT_EDIT_FEE_TYPE: "franchise/fee-type-edit?id=&school_id=",
		API_URN_FRANCHISE_FEE_MANAGEMENT_UPDATE_FEE_TYPE: "franchise/fee-type-update",
		API_URN_FRANCHISE_FEE_MANAGEMENT_DELETE_FEE_TYPE: "franchise/fee-type-destroy",
		API_URN_FRANCHISE_FEE_MANAGEMENT_CHANGES_FEE_TYPE: "franchise/fee-type-change-status",
		API_URN_FRANCHISE_FEE_MANAGEMENT_FEE_TYPE_LIST: "franchise/fee-type-table-data",
		API_URN_FRANCHISE_FEE_MANAGEMENT_DROPDOWN_FEE_TYPE: "franchise/fee-type-dropdown",

		// Fee Management ClassConfiguration
		API_URN_FRANCHISE_FEE_MANAGEMENT_CLASS_CONFIGURATION_ADD: "franchise/class-config-type-store",
		API_URN_FRANCHISE_FEE_MANAGEMENT_CLASS_CONFIGURATION_VIEW: "/franchise/class-config-type-show",
		API_URN_FRANCHISE_FEE_MANAGEMENT_CLASS_CONFIGURATION_EDIT: "franchise/class-config-type-edit",
		API_URN_FRANCHISE_FEE_MANAGEMENT_CLASS_CONFIGURATION_UPDATE: "franchise/class-config-type-update",
		API_URN_FRANCHISE_FEE_MANAGEMENT_CLASS_CONFIGURATION_DELETE: "franchise/class-config-type-destroy",
		API_URN_FRANCHISE_FEE_MANAGEMENT_CLASS_CONFIGURATION_LIST: "franchise/class-config-type-table-data",
		API_URN_FRANCHISE_FEE_MANAGEMENT_CLASS_CONFIGURATION_DEFAULT_SET: "franchise/class-config-type-mark-default",
		API_URN_FRANCHISE_FEE_MANAGEMENT_CLASS_CONFIGURATION_DROPDOWN_MENU: "franchise/class-config-type-drop-down",

		// Fee Management FeeConfiguration
		API_URN_FRANCHISE_FEE_MANAGEMENT_FEE_CONFIGURATION_ADD: "franchise/fee-configuration-store",
		API_URN_FRANCHISE_FEE_MANAGEMENT_FEE_CONFIGURATION_VIEW: "franchise/fee-configuration-edit",
		API_URN_FRANCHISE_FEE_MANAGEMENT_FEE_CONFIGURATION_UPDATE: "franchise/fee-configuration-update",
		API_URN_FRANCHISE_FEE_MANAGEMENT_FEE_CONFIGURATION_DELETE: "franchise/fee-configuration-destroy",
		API_URN_FRANCHISE_FEE_MANAGEMENT_FEE_CONFIGURATION_LIST: "franchise/fee-configuration-table-data",
		API_URN_FRANCHISE_FEE_MANAGEMENT_FEE_CONFIGURATION_COPY: "franchise/copy-school-fee-configuration",

		//**************************** Franchise Staff Attendence Module API's  ************************************//

		/*************************
				 * Day Setting API's 
				 * ***********************/

		API_URN_FRANCHISE_STAFF_ATTENDANCE_WEEKLY_HOLIDAY_STORE_ADD: "franchise/weekly-holidays-store",
		API_URN_FRANCHISE_STAFF_ATTENDANCE_WEEKLY_HOLIDAY_STORE_EDIT: "franchise/weekly-holidays-edit",
		API_URN_FRANCHISE_STAFF_ATTENDANCE_WEEKLY_HOLIDAY_STORE_UPDATE: "franchise/weekly-holidays-update",
		API_URN_FRANCHISE_STAFF_ATTENDANCE_WEEKLY_HOLIDAY_STORE_DESTROY: "franchise/weekly-holidays-destroy",
		API_URN_FRANCHISE_STAFF_ATTENDANCE_WEEKLY_HOLIDAY_STORE_LIST: "franchise/weekly-holidays-table-data",

		/*************************
				 * Weekly Holiday Removal Setting API's 
				 * ***********************/

		API_URN_FRANCHISE_STAFF_ATTENDANCE_WEEKLY_HOLIDAY_REMOVAL_STORE_ADD: "franchise/weekly-holiday-removal-store",
		API_URN_FRANCHISE_STAFF_ATTENDANCE_WEEKLY_HOLIDAY_REMOVAL_STORE_EDIT: "franchise/weekly-holiday-removal-edit",
		API_URN_FRANCHISE_STAFF_ATTENDANCE_WEEKLY_HOLIDAY_REMOVAL_STORE_DESTROY: "franchise/weekly-holiday-removal-destroy",
		API_URN_FRANCHISE_STAFF_ATTENDANCE_WEEKLY_HOLIDAY_REMOVAL_STORE_LIST: "franchise/weekly-holiday-removal-table-data",

		/*************************
				 * Hour Setting API's 
				 * ***********************/

		API_URN_FRANCHISE_STAFF_ATTENDANCE_HOUR_SETTING_STORE_ADD: "franchise/hour-setting-store",
		API_URN_FRANCHISE_STAFF_ATTENDANCE_HOUR_SETTING_STORE_EDIT: "franchise/hour-setting-edit",
		API_URN_FRANCHISE_STAFF_ATTENDANCE_HOUR_SETTING_STORE_UPDATE: "franchise/hour-setting-update",
		API_URN_FRANCHISE_STAFF_ATTENDANCE_HOUR_SETTING_STORE_LIST: "franchise/hour-setting-table-data",
		API_URN_FRANCHISE_STAFF_ATTENDANCE_HOUR_SETTING_STORE_DESTROY: "franchise/hour-setting-destroy",

		/*************************
				 * Attendance Setting API's 
				 * ***********************/

		API_URN_FRANCHISE_STAFF_ATTENDANCE_SETTING_STORE_ADD: "franchise/staff-attendance-setting-update",
		API_URN_FRANCHISE_STAFF_ATTENDANCE_SETTING_STORE_EDIT: "franchise/staff-attendance-setting-show",

		/*************************
				 * Attendance History API's 
				 * ***********************/

		API_URN_FRANCHISE_STAFF_ATTENDANCE_HISTORY_VIEW: "franchise/history-staff-attendance-table-data",
		API_URN_FRANCHISE_STAFF_ATTENDANCE_ACADEMIC_YEAR: "franchise-year",

		/*************************
						 * Attendance Report API's 
						 * ***********************/

		API_URN_FRANCHISE_STAFF_ATTENDANCE_REPORT_VIEW: "franchise/staff-attendance-report",
		API_URN_FRANCHISE_STAFF_ATTENDANCE_REPORT_OVERVIEW: "franchise/staff-attendance-overview",
		API_URN_FRANCHISE_STAFF_ATTENDANCE_REPORT_OVERVIEW_PIE_CHART: "franchise/staff-attendance-show",

		/*************************
						 * Attendance RFID API's 
						 * ***********************/

		API_URN_FRANCHISE_STAFF_ATTENDANCE_RFID_ADD: "franchise/rfid-staff-store",
		API_URN_FRANCHISE_STAFF_ATTENDANCE_RFID_MULTIPLE_ADD: "franchise/rfid-staff-multiple-store",
		API_URN_FRANCHISE_STAFF_ATTENDANCE_RFID_DESTROY: "franchise/rfid-staff-destroy",
		API_URN_FRANCHISE_STAFF_ATTENDANCE_RFID_TABLE_DATA: "franchise/rfid-staff-table-data",
		API_URN_FRANCHISE_STAFF_ATTENDANCE_RFID_DROPDOWN: "franchise/rfid-device-dropdown",

		/*************************
						 * Attendance Manage API's 
						 * ***********************/

		API_URN_FRANCHISE_STAFF_ATTENDANCE_MANAGE_STAFF_SHOW: "franchise/staff-attendance-show",
		API_URN_FRANCHISE_STAFF_ATTENDANCE_MANAGE_STAFF_ADD: "franchise/staff-attendance-store",


		//**************************** End ***************************************//

		//**************************** Branch Staff Attendence Module API's in Franchise Side  ************************************//

		/*************************
						 * Attendance Report Overall API's 
						 * ***********************/

		API_URN_BRANCH_STAFF_ATTENDANCE_REPORT_STAFF_SHOW: "franchise/school-staff-attendance-show",
		API_URN_BRANCH_STAFF_ATTENDANCE_REPORT_BRANCH_WISE_STAFF: "franchise/school-staff-attendance-report",

		/*************************
						 * Attendance Report History API's 
						 * ***********************/

		API_URN_BRANCH_STAFF_ATTENDANCE_HISTORY_STAFF_SHOW: "franchise/school-history-staff-attendance-table-data",
		API_URN_BRANCH_STAFF_ATTENDANCE_HISTORY_EXPORT: "franchise/staff-attendance-export",

		/*************************
						 * Day Settings API's 
						 * ***********************/

		API_URN_SCHOOL_STAFF_ATTENDANCE_WEEKLY_HOLIDAY_STORE_ADD: "franchise/global/weekly-holidays-store",
		API_URN_SCHOOL_STAFF_ATTENDANCE_WEEKLY_HOLIDAY_STORE_EDIT: "franchise/global/weekly-holidays-edit",
		API_URN_SCHOOL_STAFF_ATTENDANCE_WEEKLY_HOLIDAY_STORE_UPDATE: "franchise/global/weekly-holidays-update",
		API_URN_SCHOOL_STAFF_ATTENDANCE_WEEKLY_HOLIDAY_STORE_DESTROY: "franchise/global/weekly-holidays-destroy",
		API_URN_SCHOOL_STAFF_ATTENDANCE_WEEKLY_HOLIDAY_STORE_LIST: "franchise/global/weekly-holidays-table-data",

		/*************************
						 * Weekly Holiday Removal Setting API's 
						 * ***********************/

		API_URN_SCHOOL_STAFF_ATTENDANCE_WEEKLY_HOLIDAY_REMOVAL_STORE_ADD: "franchise/global/weekly-holiday-removal-store",
		API_URN_SCHOOL_STAFF_ATTENDANCE_WEEKLY_HOLIDAY_REMOVAL_STORE_EDIT: "franchise/global/weekly-holiday-removal-edit",
		API_URN_SCHOOL_STAFF_ATTENDANCE_WEEKLY_HOLIDAY_REMOVAL_STORE_DESTROY: "franchise/global/weekly-holiday-removal-destroy",
		API_URN_SCHOOL_STAFF_ATTENDANCE_WEEKLY_HOLIDAY_REMOVAL_STORE_LIST: "franchise/global/weekly-holiday-removal-table-data",

		/*************************
				 * Attendance Setting API's 
				 * ***********************/

		API_URN_SCHOOL_STAFF_ATTENDANCE_SETTING_STORE_ADD: "franchise/global/staff-attendance-setting-update",
		API_URN_SCHOOL_STAFF_ATTENDANCE_SETTING_STORE_EDIT: "franchise/global/staff-attendance-setting-show",
		API_URN_SCHOOL_STAFF_BRANCH_ATTENDANCE_DROPDOWN: "franchise/global/attendance-school-dropdown",

		/*************************
				 * Franchise Progress Report Template API's 
				 * ***********************/

		API_URN_FRANCHISE_PROGRESS_REPORT_TEMPLATE_STORE: "franchise/progress-report-template-store",
		API_URN_FRANCHISE_PROGRESS_REPORT_TEMPLATE_EDIT: "franchise/progress-report-template-edit",
		API_URN_FRANCHISE_PROGRESS_REPORT_TEMPLATE_UPDATE: "franchise/progress-report-template-update",
		API_URN_FRANCHISE_PROGRESS_REPORT_TEMPLATE_LIST: "franchise/progress-report-template-table-data",
		API_URN_FRANCHISE_PROGRESS_REPORT_TEMPLATE_DROPDOWN: "franchise/progress-report-template-dropdown",
		API_URN_FRANCHISE_PROGRESS_REPORT_TEMPLATE_DESTROY: "franchise/progress-report-template-destroy",
		API_URN_FRANCHISE_PROGRESS_REPORT_TEMPLATE_COPY: "franchise/progress-report-template-copy",
		API_URN_FRANCHISE_PROGRESS_REPORT_TEMPLATE_STATUS: "franchise/progress-report-template-change-status",

		/*************************
				 *  Franchise Progress Report Result Settings API's 
				 * ***********************/

		API_URN_FRANCHISE_PROGRESS_REPORT_RESULT_SETTINGS_STORE: "franchise/report-result-setting-store",
		API_URN_FRANCHISE_PROGRESS_REPORT_RESULT_SETTINGS_SHOW: "franchise/report-result-setting-show",
		API_URN_FRANCHISE_PROGRESS_REPORT_RESULT_SETTINGS_EDIT: "franchise/report-result-setting-edit",
		API_URN_FRANCHISE_PROGRESS_REPORT_RESULT_SETTINGS_LIST: "franchise/report-result-setting-table-data",
		API_URN_FRANCHISE_PROGRESS_REPORT_RESULT_SETTINGS_UPDATE: "franchise/report-result-setting-update",
		API_URN_FRANCHISE_PROGRESS_REPORT_RESULT_SETTINGS_DESTROY: "franchise/report-result-setting-destroy",

		/*************************
				 *  Franchise Progress Report Settings API's 
				 * ***********************/
		API_URN_FRANCHISE_PROGRESS_REPORT_SETTINGS_STORE: "franchise/progress-report-setting-add",
		API_URN_FRANCHISE_PROGRESS_REPORT_SETTINGS_SHOW: "franchise/progress-report-setting-get",
		API_URN_FRANCHISE_PROGRESS_REPORT_SETTINGS_IMAGE_DESTROY: "franchise/progress-report-setting-destroy-file",
		API_URN_PROGRESS_REPORT_SCHOOL_FRANCHISE_TEMPLATE: "franchise/progress-report-template-school-table-data",

		// * Franchise Broadcast Message API's *

		API_URN_FRANCHISE_BROADCAST_TABLE_DATA: "franchise/broadcast-table-data",
		API_URN_FRANCHISE_BROADCAST_STORE: "franchise/broadcast-store",
		API_URN_FRANCHISE_BROADCAST_UPDATE: "franchise/broadcast-update",
		API_URN_FRANCHISE_BROADCAST_DESTROY: "franchise/broadcast-destroy",
		API_URN_FRANCHISE_BROADCAST_EDIT: "franchise/broadcast-edit",
		API_URN_FRANCHISE_BROADCAST_CHANGE_STATUS: "franchise/broadcast-change-status",
		API_URN_FRANCHISE_BROADCAST_CATEGORY_TABLE_DATA: "franchise/broadcast-category-table-data",
		API_URN_FRANCHISE_BROADCAST_CATEGORY_STORE: "franchise/broadcast-category-store",
		API_URN_FRANCHISE_BROADCAST_CATEGORY_UPDATE: "franchise/broadcast-category-update",
		API_URN_FRANCHISE_BROADCAST_CATEGORY_DESTROY: "franchise/broadcast-category-destroy",
		API_URN_FRANCHISE_BROADCAST_CATEGORY_EDIT: "franchise/broadcast-category-edit",
		API_URN_FRANCHISE_BROADCAST_CATEGORY_DROPDOWN: "franchise/broadcast-category-dropdown",
		// Franchise Fee Report (Node server: callers pass serverType: "node" in params)
		API_URN_FRANCHISE_FEE_REPORT_SUMMARY: "franchise/fee-report-summary",
		API_URN_FRANCHISE_FEE_REPORT_BRANCH_TABLE_DATA: "franchise/fee-report-branch-table-data",
		API_URN_FRANCHISE_FEE_REPORT_OVERVIEW: "franchise/fee-report-overview",
		API_URN_FRANCHISE_FEE_REPORT_FEE_COLLECTION: "franchise/fee-report-fee-collection",
		API_URN_FRANCHISE_FEE_REPORT_FEE_COLLECTION_TABLE_DATA: "franchise/fee-report-fee-collection-table-data",
		API_URN_FRANCHISE_FEE_REPORT_TRENDS: "franchise/fee-report-trends",
		API_URN_FRANCHISE_FEE_REPORT_DATE_WISE: "franchise/fee-report-date-wise",
		API_URN_FRANCHISE_FEE_REPORT_STUDENT_COVERAGE: "franchise/fee-report-student-coverage",
		API_URN_FRANCHISE_FEE_REPORT_STUDENT_COVERAGE_TABLE_DATA: "franchise/fee-report-student-coverage-table-data",
		API_URN_FRANCHISE_FEE_REPORT_FEE_TYPE: "franchise/fee-report-fee-type",
		API_URN_FRANCHISE_FEE_REPORT_MODULE: "franchise/fee-report-module",
		API_URN_FRANCHISE_FEE_REPORT_KIT_ORDER_TABLE_DATA: "franchise/fee-report-kit-order-table-data",
		API_URN_FRANCHISE_FEE_REPORT_LIBRARY_FINE_TABLE_DATA: "franchise/fee-report-library-fine-table-data",
		API_URN_FRANCHISE_FEE_REPORT_PENDING: "franchise/fee-report-pending",
		API_URN_FRANCHISE_FEE_REPORT_DEFAULTERS_TABLE_DATA: "franchise/fee-report-defaulters-table-data",
		API_URN_FRANCHISE_FEE_REPORT_RECONCILIATION: "franchise/fee-report-reconciliation",
		API_URN_FRANCHISE_FEE_REPORT_RECONCILIATION_CHANGE_STATUS: "franchise/fee-report-reconciliation-change-status",
		API_URN_FRANCHISE_FEE_REPORT_EXPORT: "franchise/fee-report-export",

	};

	const config_user_activity = {
		// Node base URL already ends with /api/v2, so the URN must not repeat v2.
		API_URN_USER_ACTIVITY_DEVICE_TRACK: "user-activity/device-track",
		API_URN_USER_ACTIVITY_UPDATE: "user-activity/update",
		API_URN_USER_ACTIVITY_LOGOUT: "user-activity/logout",
	};

	const config_fee_approval = {
		API_URN_FRANCHISE_FEE_APPROVAL_APPROVER_DROPDOWN: "franchise/fee-approval/approver-dropdown",
		API_URN_FRANCHISE_FEE_APPROVAL_AUDIT_LIST: "franchise/fee-approval/audit-list",
		API_URN_FRANCHISE_FEE_APPROVAL_CONFIG_PUBLISH: "franchise/fee-approval/config-publish",
		API_URN_FRANCHISE_FEE_APPROVAL_CONFIG_SAVE_DRAFT: "franchise/fee-approval/config-save-draft",
		API_URN_FRANCHISE_FEE_APPROVAL_CONFIG_SHOW: "franchise/fee-approval/config-show",
		API_URN_FRANCHISE_FEE_APPROVAL_OVERVIEW: "franchise/fee-approval/overview",
		API_URN_FRANCHISE_FEE_APPROVAL_REQUEST_ACTION: "franchise/fee-approval/request-action",
		API_URN_FRANCHISE_FEE_APPROVAL_REQUEST_BULK_ACTION: "franchise/fee-approval/request-bulk-action",
		API_URN_FRANCHISE_FEE_APPROVAL_REQUEST_COMMENT_STORE: "franchise/fee-approval/request-comment-store",
		API_URN_FRANCHISE_FEE_APPROVAL_REQUEST_FILTER_OPTIONS: "franchise/fee-approval/request-filter-options",
		API_URN_FRANCHISE_FEE_APPROVAL_REQUEST_LIST: "franchise/fee-approval/request-list",
		API_URN_FRANCHISE_FEE_APPROVAL_REQUEST_SHOW: "franchise/fee-approval/request-show",
		API_URN_FRANCHISE_FEE_APPROVAL_REQUEST_STORE: "franchise/fee-approval/request-store",
		API_URN_FRANCHISE_FEE_APPROVAL_WORKFLOW_DROPDOWN: "franchise/fee-approval/workflow-dropdown",
		API_URN_FRANCHISE_FEE_APPROVAL_CONFIG_BRANCH_UPDATE: "franchise/fee-approval/config-branch-update",
		API_URN_FRANCHISE_FEE_APPROVAL_CONFIG_BRANCH_SHOW: "franchise/fee-approval/config-branch-show",
		API_URN_FRANCHISE_FEE_APPROVAL_CONFIG_ENGINE_UPDATE: "franchise/fee-approval/config-engine-update",
		API_URN_FRANCHISE_FEE_APPROVAL_CONFIG_EVENT_UPDATE: "franchise/fee-approval/config-event-update",
		API_URN_FRANCHISE_FEE_APPROVAL_WORKFLOW_LIST: "franchise/fee-approval/workflow-list",
		API_URN_FRANCHISE_FEE_APPROVAL_WORKFLOW_SHOW: "franchise/fee-approval/workflow-show",
		API_URN_FRANCHISE_FEE_APPROVAL_WORKFLOW_STORE: "franchise/fee-approval/workflow-store",
		API_URN_FRANCHISE_FEE_APPROVAL_WORKFLOW_UPDATE: "franchise/fee-approval/workflow-update",
		API_URN_FRANCHISE_FEE_APPROVAL_WORKFLOW_DELETE: "franchise/fee-approval/workflow-delete",
		API_URN_ADMIN_FEE_APPROVAL_REQUEST_LIST: "school/fee-approval/request-list",
		API_URN_ADMIN_FEE_APPROVAL_REQUEST_WITHDRAW: "fee-approval/request-withdraw",

		// ADMIN (BRANCH) - school/fee-approval/*
		API_URN_ADMIN_FEE_APPROVAL_CONFIG_SHOW: "school/fee-approval/config-show",
		API_URN_ADMIN_FEE_APPROVAL_CONFIG_ENGINE_UPDATE: "school/fee-approval/config-engine-update",
		API_URN_ADMIN_FEE_APPROVAL_CONFIG_EVENT_UPDATE: "school/fee-approval/config-event-update",
		API_URN_ADMIN_FEE_APPROVAL_WORKFLOW_LIST: "school/fee-approval/workflow-list",
		API_URN_ADMIN_FEE_APPROVAL_WORKFLOW_SHOW: "school/fee-approval/workflow-show",
		API_URN_ADMIN_FEE_APPROVAL_WORKFLOW_STORE: "school/fee-approval/workflow-store",
		API_URN_ADMIN_FEE_APPROVAL_WORKFLOW_UPDATE: "school/fee-approval/workflow-update",
		API_URN_ADMIN_FEE_APPROVAL_WORKFLOW_DELETE: "school/fee-approval/workflow-delete",
		API_URN_ADMIN_FEE_APPROVAL_WORKFLOW_DROPDOWN: "school/fee-approval/workflow-dropdown",
		API_URN_ADMIN_FEE_APPROVAL_APPROVER_DROPDOWN: "school/fee-approval/approver-dropdown",
		API_URN_ADMIN_FEE_APPROVAL_SCHOOL_REQUEST_LIST: "school/fee-approval/request-list",
		API_URN_ADMIN_FEE_APPROVAL_REQUEST_SHOW: "school/fee-approval/request-show",
		API_URN_ADMIN_FEE_APPROVAL_REQUEST_FILTER_OPTIONS: "school/fee-approval/request-filter-options",
		API_URN_ADMIN_FEE_APPROVAL_AUDIT_LIST: "school/fee-approval/audit-list",
		API_URN_ADMIN_FEE_APPROVAL_OVERVIEW: "school/fee-approval/overview",
		API_URN_ADMIN_FEE_APPROVAL_REQUEST_STORE: "school/fee-approval/request-store",
		API_URN_ADMIN_FEE_APPROVAL_REQUEST_ACTION: "school/fee-approval/request-action",
		API_URN_ADMIN_FEE_APPROVAL_REQUEST_BULK_ACTION: "school/fee-approval/request-bulk-action",
		API_URN_ADMIN_FEE_APPROVAL_REQUEST_COMMENT_STORE: "school/fee-approval/request-comment-store",
	};

	const config_payroll_salary = {
		// BRANCH - DASHBOARD
		API_URN_PAYROLL_DASHBOARD: "payroll-dashboard",

		// BRANCH - UNIT SETTINGS
		API_URN_PAYROLL_UNIT_SETTINGS_SHOW: "payroll-unit-settings-show",
		API_URN_PAYROLL_UNIT_SETTINGS_UPDATE: "payroll-unit-settings-update",
		API_URN_PAYROLL_UNIT_SETTINGS_ACTIVATE: "payroll-unit-settings-activate",
		API_URN_PAYROLL_UNIT_SETTINGS_DEACTIVATE: "payroll-unit-settings-deactivate",

		// BRANCH - STATUTORY CONFIG
		API_URN_STATUTORY_CONFIG_SHOW: "statutory-config-show",
		API_URN_STATUTORY_CONFIG_UPDATE: "statutory-config-update",
		API_URN_PT_SLAB_TABLE_DATA: "pt-slab-table-data",
		API_URN_PT_SLAB_STORE: "pt-slab-store",
		API_URN_TDS_PRECEDENCE_SHOW: "tds-precedence-show",

		// BRANCH - SALARY COMPONENTS
		API_URN_SALARY_COMPONENT_TABLE_DATA: "salary-component-table-data",
		API_URN_SALARY_COMPONENT_STORE: "salary-component-store",
		API_URN_SALARY_COMPONENT_CHANGE_STATUS: "salary-component-change-status",

		// BRANCH - SALARY STRUCTURES
		API_URN_SALARY_STRUCTURE_TABLE_DATA: "salary-structure-table-data",
		API_URN_SALARY_STRUCTURE_SHOW: "salary-structure-show",
		API_URN_SALARY_STRUCTURE_STORE: "salary-structure-store",
		API_URN_SALARY_STRUCTURE_DUPLICATE: "salary-structure-duplicate",
		API_URN_SALARY_STRUCTURE_PREVIEW: "salary-structure-preview",
		API_URN_SALARY_STRUCTURE_CHANGE_STATUS: "salary-structure-change-status",
		API_URN_SALARY_STRUCTURE_DESTROY: "salary-structure-destroy",
		API_URN_SALARY_STRUCTURE_SCOPE_DESIGNATION_DROPDOWN: "salary-structure-scope-designation-dropdown",
		API_URN_SALARY_STRUCTURE_SCOPE_STAFF_DROPDOWN: "salary-structure-scope-staff-dropdown",

		// BRANCH - STAFF IDENTITY
		API_URN_STAFF_IDENTITY_SHOW: "staff-identity-show",
		API_URN_STAFF_IDENTITY_STORE: "staff-identity-store",
		API_URN_STAFF_IDENTITY_DEPARTMENT_LIST: "staff-identity-department-list",

		// BRANCH - STAFF SALARY
		API_URN_STAFF_SALARY_TABLE_DATA: "staff-salary-table-data",
		API_URN_STAFF_SALARY_SHOW: "staff-salary-show",
		API_URN_STAFF_SALARY_ASSIGN: "staff-salary-assign",
		API_URN_STAFF_SALARY_BULK_ASSIGN: "staff-salary-bulk-assign",
		API_URN_STAFF_SALARY_BULK_PREVIEW: "staff-salary-bulk-preview",
		API_URN_STAFF_SALARY_ARREARS_PREVIEW: "staff-salary-arrears-preview",
		API_URN_STAFF_SALARY_EXPORT: "staff-salary-export",

		// BRANCH - YTD OPENING
		API_URN_YTD_OPENING_TABLE_DATA: "ytd-opening-table-data",
		API_URN_YTD_OPENING_STORE: "ytd-opening-store",

		// BRANCH - SALARY ADVANCE
		API_URN_SALARY_ADVANCE_TABLE_DATA: "salary-advance-table-data",
		API_URN_SALARY_ADVANCE_STORE: "salary-advance-store",
		API_URN_SALARY_ADVANCE_CLOSE: "salary-advance-close",

		// BRANCH - SALARY LOAN (LOANS_2026_11_21)
		API_URN_SALARY_LOAN_PREVIEW: "salary-loan-preview",
		API_URN_SALARY_LOAN_DETAILS: "salary-loan-details",
		API_URN_SALARY_LOAN_DISBURSE: "salary-loan-disburse",
		API_URN_SALARY_LOAN_CANCEL: "salary-loan-cancel",
		API_URN_SALARY_LOAN_SKIP_EMI: "salary-loan-skip-emi",
		API_URN_SALARY_LOAN_MODIFY_TENURE: "salary-loan-modify-tenure",
		API_URN_SALARY_LOAN_RECOVERY: "salary-loan-recovery",

		// BRANCH - SALARY RUN
		API_URN_SALARY_RUN_CREATE: "salary-run-create",
		API_URN_SALARY_RUN_SHOW: "salary-run-show",
		API_URN_SALARY_RUN_COMPUTE: "salary-run-compute",
		API_URN_SALARY_RUN_REVIEW: "salary-run-review",
		API_URN_SALARY_RUN_APPROVE: "salary-run-approve",
		API_URN_SALARY_RUN_SEND_BACK: "salary-run-send-back",
		API_URN_SALARY_RUN_REOPEN: "salary-run-reopen",
		API_URN_SALARY_RUN_MARK_PAID: "salary-run-mark-paid",
		API_URN_SALARY_RUN_INPUT_TABLE_DATA: "salary-run-input-table-data",
		API_URN_SALARY_RUN_INPUT_UPDATE: "salary-run-input-update",
		API_URN_SALARY_RUN_ITEM_TABLE_DATA: "salary-run-item-table-data",
		API_URN_SALARY_RUN_ITEM_SHOW: "salary-run-item-show",
		API_URN_SALARY_RUN_LOP_DAYS: "salary-run-lop-days",
		API_URN_SALARY_RUN_EXCEPTION_RESOLVE: "salary-run-exception-resolve",
		API_URN_SALARY_RUN_VARIANCE_ACKNOWLEDGE: "salary-run-variance-acknowledge",
		API_URN_STAFF_ATTENDANCE_SUMMARY: "staff-attendance-summary",

		// BRANCH - PAYSLIPS
		API_URN_PAYSLIP_TABLE_DATA: "payslip-table-data",
		API_URN_PAYSLIP_SHOW: "payslip-show",
		API_URN_PAYSLIP_DOWNLOAD: "payslip-download",
		API_URN_PAYSLIP_EMAIL: "payslip-email",
		API_URN_PAYSLIP_BULK_EMAIL: "payslip-bulk-email",
		API_URN_PAYSLIP_BULK_ZIP: "payslip-bulk-zip",
		API_URN_PAYSLIP_BULK_ZIP_STATUS: "payslip-bulk-zip-status",

		// BRANCH - SALARY TRANSFER SHEET
		API_URN_SALARY_TRANSFER_SHEET: "salary-transfer-sheet",
		API_URN_SALARY_TRANSFER_SHEET_EXPORT: "salary-transfer-sheet-export",

		// BRANCH - FNF SETTLEMENT
		API_URN_FNF_SETTLEMENT_TABLE_DATA: "fnf-settlement-table-data",
		API_URN_FNF_SETTLEMENT_ELIGIBLE_STAFF: "fnf-settlement-eligible-staff",
		API_URN_FNF_SETTLEMENT_PREVIEW: "fnf-settlement-preview",
		API_URN_FNF_SETTLEMENT_SHOW: "fnf-settlement-show",
		API_URN_FNF_SETTLEMENT_STORE: "fnf-settlement-store",
		API_URN_FNF_SETTLEMENT_APPROVE: "fnf-settlement-approve",
		API_URN_FNF_SETTLEMENT_REOPEN: "fnf-settlement-reopen",
		API_URN_FNF_SETTLEMENT_MARK_PAID: "fnf-settlement-mark-paid",

		// BRANCH - REPORTS
		API_URN_PAYROLL_REPORT_LIST: "payroll-report-list",
		API_URN_PAYROLL_REPORT: "payroll-report",
		API_URN_PAYROLL_REPORT_EXPORT: "payroll-report-export",

		// BRANCH - AUDIT LOG
		API_URN_PAYROLL_AUDIT_LOG_TABLE_DATA: "payroll-audit-log-table-data",
		API_URN_PAYROLL_AUDIT_LOG_FILTER_OPTIONS: "payroll-audit-log-filter-options",
		API_URN_PAYROLL_AUDIT_LOG_EXPORT: "payroll-audit-log-export",

		// REIMBURSEMENT CATEGORIES (master / franchise / unit assignments)
		API_URN_REIMBURSEMENT_CATEGORY_LIST: "reimbursement-category-list",
		API_URN_REIMBURSEMENT_CATEGORY_OPTIONS: "reimbursement-category-options",
		API_URN_REIMBURSEMENT_CATEGORY_STORE: "reimbursement-category-store",
		API_URN_REIMBURSEMENT_CATEGORY_UPDATE: "reimbursement-category-update",
		API_URN_REIMBURSEMENT_CATEGORY_STATUS: "reimbursement-category-status",
		API_URN_REIMBURSEMENT_CATEGORY_REMOVE: "reimbursement-category-remove",
		API_URN_FRANCHISE_REIMBURSEMENT_CATEGORY_LIST: "franchise/reimbursement-category-list",
		API_URN_FRANCHISE_REIMBURSEMENT_CATEGORY_OPTIONS: "franchise/reimbursement-category-options",
		API_URN_FRANCHISE_REIMBURSEMENT_CATEGORY_STORE: "franchise/reimbursement-category-store",
		API_URN_FRANCHISE_REIMBURSEMENT_CATEGORY_UPDATE: "franchise/reimbursement-category-update",
		API_URN_FRANCHISE_REIMBURSEMENT_CATEGORY_STATUS: "franchise/reimbursement-category-status",
		API_URN_FRANCHISE_REIMBURSEMENT_CATEGORY_REMOVE: "franchise/reimbursement-category-remove",
		API_URN_FRANCHISE_REIMBURSEMENT_CATEGORY_FRANCHISE_LIST: "franchise/reimbursement-category-franchise-list",
		API_URN_FRANCHISE_REIMBURSEMENT_CATEGORY_FRANCHISE_STORE: "franchise/reimbursement-category-franchise-store",
		API_URN_FRANCHISE_REIMBURSEMENT_CATEGORY_FRANCHISE_UPDATE: "franchise/reimbursement-category-franchise-update",
		API_URN_FRANCHISE_REIMBURSEMENT_CATEGORY_FRANCHISE_STATUS: "franchise/reimbursement-category-franchise-status",
		API_URN_FRANCHISE_REIMBURSEMENT_CATEGORY_FRANCHISE_REMOVE: "franchise/reimbursement-category-franchise-remove",
		API_URN_STAFF_REIMBURSEMENT_CATEGORY_OPTIONS: "staff/reimbursement-category-options",
		API_URN_REIMBURSEMENT_CATEGORY_MASTER_LIST: "reimbursement-category-master-list",
		API_URN_REIMBURSEMENT_CATEGORY_MASTER_STORE: "reimbursement-category-master-store",
		API_URN_REIMBURSEMENT_CATEGORY_MASTER_UPDATE: "reimbursement-category-master-update",
		API_URN_REIMBURSEMENT_CATEGORY_MASTER_STATUS: "reimbursement-category-master-status",
		API_URN_REIMBURSEMENT_CATEGORY_MASTER_ASSIGN: "reimbursement-category-master-assign",

		// BRANCH - REIMBURSEMENTS
		API_URN_REIMBURSEMENT_TABLE_DATA: "reimbursement-table-data",
		API_URN_REIMBURSEMENT_SHOW: "reimbursement-show",
		API_URN_REIMBURSEMENT_STORE: "reimbursement-store",
		API_URN_REIMBURSEMENT_APPROVE: "reimbursement-approve",
		API_URN_REIMBURSEMENT_REJECT: "reimbursement-reject",
		API_URN_REIMBURSEMENT_SETTING_SHOW: "reimbursement-setting-show",
		API_URN_REIMBURSEMENT_SETTING_UPDATE: "reimbursement-setting-update",
		API_URN_REIMBURSEMENT_STAFF_TABLE_DATA: "reimbursement-staff-table-data",
		API_URN_REIMBURSEMENT_MARK_PAID: "reimbursement-mark-paid",
		API_URN_REIMBURSEMENT_MARK_PAID_BULK: "reimbursement-mark-paid-bulk",
		API_URN_REIMBURSEMENT_UPDATE: "reimbursement-update",

		// FRANCHISE - DASHBOARD
		API_URN_FRANCHISE_PAYROLL_DASHBOARD: "franchise/payroll-dashboard",

		// FRANCHISE - UNIT SETTINGS
		API_URN_FRANCHISE_PAYROLL_UNIT_SETTINGS_SHOW: "franchise/payroll-unit-settings-show",
		API_URN_FRANCHISE_PAYROLL_UNIT_SETTINGS_TABLE_DATA: "franchise/payroll-unit-settings-table-data",
		API_URN_FRANCHISE_PAYROLL_UNIT_SETTINGS_UPDATE: "franchise/payroll-unit-settings-update",
		API_URN_FRANCHISE_PAYROLL_UNIT_SETTINGS_ACTIVATE: "franchise/payroll-unit-settings-activate",
		API_URN_FRANCHISE_PAYROLL_UNIT_SETTINGS_DEACTIVATE: "franchise/payroll-unit-settings-deactivate",
		API_URN_FRANCHISE_PAYROLL_UNIT_SETTINGS_OWNERSHIP_UPDATE: "franchise/payroll-unit-settings-ownership-update",

		// FRANCHISE - STATUTORY CONFIG
		API_URN_FRANCHISE_STATUTORY_CONFIG_SHOW: "franchise/statutory-config-show",
		API_URN_FRANCHISE_STATUTORY_CONFIG_UPDATE: "franchise/statutory-config-update",
		API_URN_FRANCHISE_PT_SLAB_TABLE_DATA: "franchise/pt-slab-table-data",
		API_URN_FRANCHISE_PT_SLAB_STORE: "franchise/pt-slab-store",
		API_URN_FRANCHISE_TDS_PRECEDENCE_SHOW: "franchise/tds-precedence-show",

		// FRANCHISE - SALARY COMPONENTS
		API_URN_FRANCHISE_SALARY_COMPONENT_TABLE_DATA: "franchise/salary-component-table-data",
		API_URN_FRANCHISE_SALARY_COMPONENT_STORE: "franchise/salary-component-store",
		API_URN_FRANCHISE_SALARY_COMPONENT_CHANGE_STATUS: "franchise/salary-component-change-status",

		// FRANCHISE - SALARY STRUCTURES
		API_URN_FRANCHISE_SALARY_STRUCTURE_TABLE_DATA: "franchise/salary-structure-table-data",
		API_URN_FRANCHISE_SALARY_STRUCTURE_SHOW: "franchise/salary-structure-show",
		API_URN_FRANCHISE_SALARY_STRUCTURE_STORE: "franchise/salary-structure-store",
		API_URN_FRANCHISE_SALARY_STRUCTURE_DUPLICATE: "franchise/salary-structure-duplicate",
		API_URN_FRANCHISE_SALARY_STRUCTURE_PREVIEW: "franchise/salary-structure-preview",
		API_URN_FRANCHISE_SALARY_STRUCTURE_CHANGE_STATUS: "franchise/salary-structure-change-status",
		API_URN_FRANCHISE_SALARY_STRUCTURE_DESTROY: "franchise/salary-structure-destroy",
		API_URN_FRANCHISE_SALARY_STRUCTURE_SCOPE_DESIGNATION_DROPDOWN: "franchise/salary-structure-scope-designation-dropdown",
		API_URN_FRANCHISE_SALARY_STRUCTURE_SCOPE_STAFF_DROPDOWN: "franchise/salary-structure-scope-staff-dropdown",

		// FRANCHISE - STAFF IDENTITY
		API_URN_FRANCHISE_STAFF_IDENTITY_SHOW: "franchise/staff-identity-show",
		API_URN_FRANCHISE_STAFF_IDENTITY_STORE: "franchise/staff-identity-store",
		API_URN_FRANCHISE_STAFF_IDENTITY_DEPARTMENT_LIST: "franchise/staff-identity-department-list",

		// FRANCHISE - STAFF SALARY
		API_URN_FRANCHISE_STAFF_SALARY_TABLE_DATA: "franchise/staff-salary-table-data",
		API_URN_FRANCHISE_STAFF_SALARY_SHOW: "franchise/staff-salary-show",
		API_URN_FRANCHISE_STAFF_SALARY_ASSIGN: "franchise/staff-salary-assign",
		API_URN_FRANCHISE_STAFF_SALARY_BULK_ASSIGN: "franchise/staff-salary-bulk-assign",
		API_URN_FRANCHISE_STAFF_SALARY_BULK_PREVIEW: "franchise/staff-salary-bulk-preview",
		API_URN_FRANCHISE_STAFF_SALARY_ARREARS_PREVIEW: "franchise/staff-salary-arrears-preview",
		API_URN_FRANCHISE_STAFF_SALARY_EXPORT: "franchise/staff-salary-export",

		// FRANCHISE - YTD OPENING
		API_URN_FRANCHISE_YTD_OPENING_TABLE_DATA: "franchise/ytd-opening-table-data",
		API_URN_FRANCHISE_YTD_OPENING_STORE: "franchise/ytd-opening-store",

		// FRANCHISE - SALARY ADVANCE
		API_URN_FRANCHISE_SALARY_ADVANCE_TABLE_DATA: "franchise/salary-advance-table-data",
		API_URN_FRANCHISE_SALARY_ADVANCE_STORE: "franchise/salary-advance-store",
		API_URN_FRANCHISE_SALARY_ADVANCE_CLOSE: "franchise/salary-advance-close",

		// FRANCHISE - SALARY LOAN (LOANS_2026_11_21)
		API_URN_FRANCHISE_SALARY_LOAN_PREVIEW: "franchise/salary-loan-preview",
		API_URN_FRANCHISE_SALARY_LOAN_DETAILS: "franchise/salary-loan-details",
		API_URN_FRANCHISE_SALARY_LOAN_DISBURSE: "franchise/salary-loan-disburse",
		API_URN_FRANCHISE_SALARY_LOAN_CANCEL: "franchise/salary-loan-cancel",
		API_URN_FRANCHISE_SALARY_LOAN_SKIP_EMI: "franchise/salary-loan-skip-emi",
		API_URN_FRANCHISE_SALARY_LOAN_MODIFY_TENURE: "franchise/salary-loan-modify-tenure",
		API_URN_FRANCHISE_SALARY_LOAN_RECOVERY: "franchise/salary-loan-recovery",

		// FRANCHISE - SALARY RUN
		API_URN_FRANCHISE_SALARY_RUN_CREATE: "franchise/salary-run-create",
		API_URN_FRANCHISE_SALARY_RUN_SHOW: "franchise/salary-run-show",
		API_URN_FRANCHISE_SALARY_RUN_COMPUTE: "franchise/salary-run-compute",
		API_URN_FRANCHISE_SALARY_RUN_REVIEW: "franchise/salary-run-review",
		API_URN_FRANCHISE_SALARY_RUN_APPROVE: "franchise/salary-run-approve",
		API_URN_FRANCHISE_SALARY_RUN_SEND_BACK: "franchise/salary-run-send-back",
		API_URN_FRANCHISE_SALARY_RUN_REOPEN: "franchise/salary-run-reopen",
		API_URN_FRANCHISE_SALARY_RUN_MARK_PAID: "franchise/salary-run-mark-paid",
		API_URN_FRANCHISE_SALARY_RUN_INPUT_TABLE_DATA: "franchise/salary-run-input-table-data",
		API_URN_FRANCHISE_SALARY_RUN_INPUT_UPDATE: "franchise/salary-run-input-update",
		API_URN_FRANCHISE_SALARY_RUN_ITEM_TABLE_DATA: "franchise/salary-run-item-table-data",
		API_URN_FRANCHISE_SALARY_RUN_ITEM_SHOW: "franchise/salary-run-item-show",
		API_URN_FRANCHISE_SALARY_RUN_LOP_DAYS: "franchise/salary-run-lop-days",
		API_URN_FRANCHISE_SALARY_RUN_EXCEPTION_RESOLVE: "franchise/salary-run-exception-resolve",
		API_URN_FRANCHISE_SALARY_RUN_VARIANCE_ACKNOWLEDGE: "franchise/salary-run-variance-acknowledge",
		API_URN_FRANCHISE_STAFF_ATTENDANCE_SUMMARY: "franchise/staff-attendance-summary",

		// FRANCHISE - PAYSLIPS
		API_URN_FRANCHISE_PAYSLIP_TABLE_DATA: "franchise/payslip-table-data",
		API_URN_FRANCHISE_PAYSLIP_SHOW: "franchise/payslip-show",
		API_URN_FRANCHISE_PAYSLIP_DOWNLOAD: "franchise/payslip-download",
		API_URN_FRANCHISE_PAYSLIP_EMAIL: "franchise/payslip-email",
		API_URN_FRANCHISE_PAYSLIP_BULK_EMAIL: "franchise/payslip-bulk-email",
		API_URN_FRANCHISE_PAYSLIP_BULK_ZIP: "franchise/payslip-bulk-zip",
		API_URN_FRANCHISE_PAYSLIP_BULK_ZIP_STATUS: "franchise/payslip-bulk-zip-status",

		// FRANCHISE - SALARY TRANSFER SHEET
		API_URN_FRANCHISE_SALARY_TRANSFER_SHEET: "franchise/salary-transfer-sheet",
		API_URN_FRANCHISE_SALARY_TRANSFER_SHEET_EXPORT: "franchise/salary-transfer-sheet-export",

		// FRANCHISE - FNF SETTLEMENT
		API_URN_FRANCHISE_FNF_SETTLEMENT_TABLE_DATA: "franchise/fnf-settlement-table-data",
		API_URN_FRANCHISE_FNF_SETTLEMENT_ELIGIBLE_STAFF: "franchise/fnf-settlement-eligible-staff",
		API_URN_FRANCHISE_FNF_SETTLEMENT_PREVIEW: "franchise/fnf-settlement-preview",
		API_URN_FRANCHISE_FNF_SETTLEMENT_SHOW: "franchise/fnf-settlement-show",
		API_URN_FRANCHISE_FNF_SETTLEMENT_STORE: "franchise/fnf-settlement-store",
		API_URN_FRANCHISE_FNF_SETTLEMENT_APPROVE: "franchise/fnf-settlement-approve",
		API_URN_FRANCHISE_FNF_SETTLEMENT_REOPEN: "franchise/fnf-settlement-reopen",
		API_URN_FRANCHISE_FNF_SETTLEMENT_MARK_PAID: "franchise/fnf-settlement-mark-paid",

		// FRANCHISE - REPORTS
		API_URN_FRANCHISE_PAYROLL_REPORT_LIST: "franchise/payroll-report-list",
		API_URN_FRANCHISE_PAYROLL_REPORT: "franchise/payroll-report",
		API_URN_FRANCHISE_PAYROLL_REPORT_EXPORT: "franchise/payroll-report-export",

		// FRANCHISE - AUDIT LOG
		API_URN_FRANCHISE_PAYROLL_AUDIT_LOG_TABLE_DATA: "franchise/payroll-audit-log-table-data",
		API_URN_FRANCHISE_PAYROLL_AUDIT_LOG_FILTER_OPTIONS: "franchise/payroll-audit-log-filter-options",
		API_URN_FRANCHISE_PAYROLL_AUDIT_LOG_EXPORT: "franchise/payroll-audit-log-export",

		// FRANCHISE - REIMBURSEMENTS
		API_URN_FRANCHISE_REIMBURSEMENT_TABLE_DATA: "franchise/reimbursement-table-data",
		API_URN_FRANCHISE_REIMBURSEMENT_SHOW: "franchise/reimbursement-show",
		API_URN_FRANCHISE_REIMBURSEMENT_STORE: "franchise/reimbursement-store",
		API_URN_FRANCHISE_REIMBURSEMENT_APPROVE: "franchise/reimbursement-approve",
		API_URN_FRANCHISE_REIMBURSEMENT_REJECT: "franchise/reimbursement-reject",
		API_URN_FRANCHISE_REIMBURSEMENT_SETTING_SHOW: "franchise/reimbursement-setting-show",
		API_URN_FRANCHISE_REIMBURSEMENT_SETTING_UPDATE: "franchise/reimbursement-setting-update",
		API_URN_FRANCHISE_REIMBURSEMENT_STAFF_TABLE_DATA: "franchise/reimbursement-staff-table-data",
		API_URN_FRANCHISE_REIMBURSEMENT_MARK_PAID: "franchise/reimbursement-mark-paid",
		API_URN_FRANCHISE_REIMBURSEMENT_MARK_PAID_BULK: "franchise/reimbursement-mark-paid-bulk",
		API_URN_FRANCHISE_REIMBURSEMENT_UPDATE: "franchise/reimbursement-update",

		// FRANCHISE STAFF - MY REIMBURSEMENTS
		API_URN_FRANCHISE_MY_REIMBURSEMENT_TABLE_DATA: "franchise/my-reimbursement-table-data",
		API_URN_FRANCHISE_MY_REIMBURSEMENT_SHOW: "franchise/my-reimbursement-show",
		API_URN_FRANCHISE_MY_REIMBURSEMENT_STORE: "franchise/my-reimbursement-store",
		API_URN_FRANCHISE_MY_REIMBURSEMENT_UPDATE: "franchise/my-reimbursement-update",
		API_URN_FRANCHISE_MY_REIMBURSEMENT_DESTROY: "franchise/my-reimbursement-destroy",
		API_URN_FRANCHISE_MY_REIMBURSEMENT_APPROVAL_TABLE_DATA: "franchise/my-reimbursement-approval-table-data",
		API_URN_FRANCHISE_MY_REIMBURSEMENT_APPROVE: "franchise/my-reimbursement-approve",
		API_URN_FRANCHISE_MY_REIMBURSEMENT_REJECT: "franchise/my-reimbursement-reject",

		// STAFF SELF-SERVICE
		API_URN_STAFF_MY_PAYSLIP_TABLE_DATA: "staff/my-payslip-table-data",
		API_URN_STAFF_MY_PAYSLIP_SHOW: "staff/my-payslip-show",
		API_URN_STAFF_MY_PAYSLIP_DOWNLOAD: "staff/my-payslip-download",
		API_URN_STAFF_MY_PAYSLIP_YEAR_SUMMARY: "staff/my-payslip-year-summary",
		API_URN_STAFF_MY_PAYSLIP_YEAR_DOWNLOAD: "staff/my-payslip-year-download",
		API_URN_STAFF_REIMBURSEMENT_TABLE_DATA: "staff/reimbursement-table-data",
		API_URN_STAFF_REIMBURSEMENT_SHOW: "staff/reimbursement-show",
		API_URN_STAFF_REIMBURSEMENT_STORE: "staff/reimbursement-store",
		API_URN_STAFF_REIMBURSEMENT_UPDATE: "staff/reimbursement-update",
		API_URN_STAFF_REIMBURSEMENT_DESTROY: "staff/reimbursement-destroy",
		API_URN_STAFF_REIMBURSEMENT_APPROVAL_TABLE_DATA: "staff/reimbursement-approval-table-data",
		API_URN_STAFF_REIMBURSEMENT_APPROVE: "staff/reimbursement-approve",
		API_URN_STAFF_REIMBURSEMENT_REJECT: "staff/reimbursement-reject",
	};

	const config_attendance_leave_approval = {
		// ADMIN - SETTINGS - GENERAL PREFERENCE
		API_URN_ATTENDANCE_LEAVE_GENERAL_PREFERENCE_SHOW: "attendance-leave-general-preference-show",
		API_URN_ATTENDANCE_LEAVE_GENERAL_PREFERENCE_SET_CUTOVER: "attendance-leave-general-preference-set-cutover",
		API_URN_ATTENDANCE_LEAVE_GENERAL_PREFERENCE_UPDATE: "attendance-leave-general-preference-update",

		// ADMIN - RULES - ATTENDANCE
		API_URN_ATTENDANCE_LEAVE_ATTENDANCE_RULE_TABLE_DATA: "attendance-leave-attendance-rule-table-data",
		API_URN_ATTENDANCE_LEAVE_ATTENDANCE_RULE_SHOW: "attendance-leave-attendance-rule-show",
		API_URN_ATTENDANCE_LEAVE_ATTENDANCE_RULE_STORE: "attendance-leave-attendance-rule-store",
		API_URN_ATTENDANCE_LEAVE_ATTENDANCE_RULE_UPDATE: "attendance-leave-attendance-rule-update",
		API_URN_ATTENDANCE_LEAVE_ATTENDANCE_RULE_CLONE: "attendance-leave-attendance-rule-clone",
		API_URN_ATTENDANCE_LEAVE_ATTENDANCE_RULE_DEACTIVATE: "attendance-leave-attendance-rule-deactivate",
		API_URN_ATTENDANCE_LEAVE_ATTENDANCE_RULE_SET_STATUS: "attendance-leave-attendance-rule-set-status",
		API_URN_ATTENDANCE_LEAVE_ATTENDANCE_RULE_SET_DEFAULT: "attendance-leave-attendance-rule-set-default",
		API_URN_ATTENDANCE_LEAVE_ATTENDANCE_RULE_VERSION_HISTORY: "attendance-leave-attendance-rule-version-history",

		// ADMIN - RULES - LEAVE
		API_URN_ATTENDANCE_LEAVE_LEAVE_RULE_TABLE_DATA: "attendance-leave-leave-rule-table-data",
		API_URN_ATTENDANCE_LEAVE_LEAVE_RULE_SHOW: "attendance-leave-leave-rule-show",
		API_URN_ATTENDANCE_LEAVE_LEAVE_RULE_STORE: "attendance-leave-leave-rule-store",
		API_URN_ATTENDANCE_LEAVE_LEAVE_RULE_UPDATE: "attendance-leave-leave-rule-update",
		API_URN_ATTENDANCE_LEAVE_LEAVE_RULE_DEACTIVATE: "attendance-leave-leave-rule-deactivate",
		API_URN_ATTENDANCE_LEAVE_LEAVE_RULE_SET_STATUS: "attendance-leave-leave-rule-set-status",
		API_URN_ATTENDANCE_LEAVE_LEAVE_RULE_SET_DEFAULT: "attendance-leave-leave-rule-set-default",
		API_URN_ATTENDANCE_LEAVE_LEAVE_RULE_VERSION_HISTORY: "attendance-leave-leave-rule-version-history",
		API_URN_ATTENDANCE_LEAVE_LEAVE_TYPE_OPTIONS: "attendance-leave-leave-type-options",
		API_URN_ATTENDANCE_LEAVE_LEAVE_TYPE_MASTER_LIST: "attendance-leave-leave-type-master-list",
		API_URN_ATTENDANCE_LEAVE_LEAVE_TYPE_MASTER_STORE: "attendance-leave-leave-type-master-store",
		API_URN_ATTENDANCE_LEAVE_LEAVE_TYPE_MASTER_UPDATE: "attendance-leave-leave-type-master-update",
		API_URN_ATTENDANCE_LEAVE_LEAVE_TYPE_MASTER_DESTROY: "attendance-leave-leave-type-master-destroy",

		// ADMIN - RULES - ASSIGNMENT
		API_URN_ATTENDANCE_LEAVE_RULE_ASSIGNMENT_TABLE_DATA: "attendance-leave-rule-assignment-table-data",
		API_URN_ATTENDANCE_LEAVE_RULE_ASSIGNMENT_COVERAGE_COUNTS: "attendance-leave-rule-assignment-coverage-counts",
		API_URN_ATTENDANCE_LEAVE_RULE_OPTIONS: "attendance-leave-rule-options",
		API_URN_ATTENDANCE_LEAVE_RULE_ASSIGNMENT_STORE: "attendance-leave-rule-assignment-store",
		API_URN_ATTENDANCE_LEAVE_RULE_ASSIGNMENT_BULK_STORE: "attendance-leave-rule-assignment-bulk-store",

		// ADMIN - REPORTS - MONTHLY GRID
		API_URN_ATTENDANCE_LEAVE_MONTHLY_GRID: "attendance-leave-monthly-grid",
		API_URN_ATTENDANCE_LEAVE_BULK_UPDATE_STATUS: "attendance-leave-bulk-update-status",

		// ADMIN - REPORTS - MONTH LOCK
		API_URN_ATTENDANCE_LEAVE_MONTH_LOCK_LIST: "attendance-leave-month-lock-list",
		API_URN_ATTENDANCE_LEAVE_MONTH_LOCK_LOCK: "attendance-leave-month-lock-lock",
		API_URN_ATTENDANCE_LEAVE_MONTH_LOCK_UNLOCK: "attendance-leave-month-lock-unlock",
		API_URN_ATTENDANCE_LEAVE_MONTH_OPTIONS: "attendance-leave-month-options",

		// ADMIN - REPORTS - LOP SUMMARY
		API_URN_ATTENDANCE_LEAVE_LOP_SUMMARY: "attendance-leave-lop-summary",
		API_URN_ATTENDANCE_LEAVE_LOP_SUMMARY_EXPORT: "attendance-leave-lop-summary-export",

		// ADMIN - REPORTS - OPENING BALANCES
		API_URN_ATTENDANCE_LEAVE_OPENING_BALANCE_TABLE_DATA: "attendance-leave-opening-balance-table-data",
		API_URN_ATTENDANCE_LEAVE_OPENING_BALANCE_STORE: "attendance-leave-opening-balance-store",
		API_URN_ATTENDANCE_LEAVE_OPENING_BALANCE_BULK_STORE: "attendance-leave-opening-balance-bulk-store",

		// ADMIN - MANAGE - DAILY MARKING
		API_URN_ATTENDANCE_LEAVE_DAILY_ROSTER: "attendance-leave-daily-roster",
		API_URN_ATTENDANCE_LEAVE_MARK_ATTENDANCE: "attendance-leave-mark-attendance",
		API_URN_ATTENDANCE_LEAVE_MARK_ALL_PRESENT: "attendance-leave-mark-all-present",
		API_URN_ATTENDANCE_LEAVE_MARK_REMAINING_PRESENT: "attendance-leave-mark-remaining-present",
		API_URN_ATTENDANCE_LEAVE_ATTENDANCE_CLEAR: "attendance-leave-attendance-clear",

		// ADMIN - MANAGE - REGULARISATION
		API_URN_ATTENDANCE_LEAVE_REGULARISATION_REQUEST_TABLE_DATA: "attendance-leave-regularisation-request-table-data",
		API_URN_ATTENDANCE_LEAVE_REGULARISATION_REQUEST_APPROVE: "attendance-leave-regularisation-request-approve",
		API_URN_ATTENDANCE_LEAVE_REGULARISATION_REQUEST_REJECT: "attendance-leave-regularisation-request-reject",
		API_URN_ATTENDANCE_LEAVE_REGULARISATION_REQUEST_BULK_APPROVE: "attendance-leave-regularisation-request-bulk-approve",
		API_URN_ATTENDANCE_LEAVE_REGULARISATION_REQUEST_STORE: "attendance-leave-regularisation-request-store",

		// ADMIN - MANAGE - LEAVE APPROVAL
		API_URN_ATTENDANCE_LEAVE_LEAVE_APPLICATION_TABLE_DATA: "attendance-leave-leave-application-table-data",
		API_URN_ATTENDANCE_LEAVE_LEAVE_APPLICATION_BULK_APPROVE: "attendance-leave-leave-application-bulk-approve",
		API_URN_ATTENDANCE_LEAVE_LEAVE_APPLICATION_APPROVE: "attendance-leave-leave-application-approve",
		API_URN_ATTENDANCE_LEAVE_LEAVE_APPLICATION_REJECT: "attendance-leave-leave-application-reject",
		API_URN_ATTENDANCE_LEAVE_LEAVE_APPLICATION_STORE: "attendance-leave-leave-application-store",
		API_URN_ATTENDANCE_LEAVE_LEAVE_APPLICATION_CANCEL: "attendance-leave-leave-application-cancel",

		// ADMIN - APPROVAL MATRIX
		API_URN_ATTENDANCE_LEAVE_APPROVAL_RIGHT_TABLE_DATA: "attendance-leave-approval-right-table-data",
		API_URN_ATTENDANCE_LEAVE_APPROVAL_RIGHT_STORE: "attendance-leave-approval-right-store",
		API_URN_ATTENDANCE_LEAVE_APPROVAL_RIGHT_UPDATE: "attendance-leave-approval-right-update",
		API_URN_ATTENDANCE_LEAVE_APPROVAL_RIGHT_ACTIVATE: "attendance-leave-approval-right-activate",
		API_URN_ATTENDANCE_LEAVE_APPROVAL_CONFIG_SHOW: "attendance-leave-approval-config-show",
		API_URN_ATTENDANCE_LEAVE_APPROVAL_CONFIG_UPDATE: "attendance-leave-approval-config-update",
		API_URN_ATTENDANCE_LEAVE_APPROVAL_RIGHT_DESTROY: "attendance-leave-approval-right-destroy",

		// ADMIN - ATTENDANCE IMPORT
		API_URN_ATTENDANCE_LEAVE_IMPORT_TEMPLATE: "attendance-leave-import-template",
		API_URN_ATTENDANCE_LEAVE_IMPORT_PREVIEW: "attendance-leave-import-preview",
		API_URN_ATTENDANCE_LEAVE_IMPORT_COMMIT: "attendance-leave-import-commit",
		// ADMIN - ATTENDANCE LEAVE ACTIVATION
		API_URN_ATTENDANCE_LEAVE_ACTIVATION_START: "attendance-leave-activation-start",
		API_URN_ATTENDANCE_LEAVE_ACTIVATION_STATUS: "attendance-leave-activation-status",

		// FRANCHISE - SETTINGS - GENERAL PREFERENCE
		API_URN_FRANCHISE_ATTENDANCE_LEAVE_GENERAL_PREFERENCE_SHOW: "franchise/attendance-leave-general-preference-show",
		API_URN_FRANCHISE_ATTENDANCE_LEAVE_GENERAL_PREFERENCE_SET_CUTOVER: "franchise/attendance-leave-general-preference-set-cutover",
		API_URN_FRANCHISE_ATTENDANCE_LEAVE_GENERAL_PREFERENCE_UPDATE: "franchise/attendance-leave-general-preference-update",

		// FRANCHISE - RULES - ATTENDANCE
		API_URN_FRANCHISE_ATTENDANCE_LEAVE_ATTENDANCE_RULE_TABLE_DATA: "franchise/attendance-leave-attendance-rule-table-data",
		API_URN_FRANCHISE_ATTENDANCE_LEAVE_ATTENDANCE_RULE_SHOW: "franchise/attendance-leave-attendance-rule-show",
		API_URN_FRANCHISE_ATTENDANCE_LEAVE_ATTENDANCE_RULE_STORE: "franchise/attendance-leave-attendance-rule-store",
		API_URN_FRANCHISE_ATTENDANCE_LEAVE_ATTENDANCE_RULE_UPDATE: "franchise/attendance-leave-attendance-rule-update",
		API_URN_FRANCHISE_ATTENDANCE_LEAVE_ATTENDANCE_RULE_CLONE: "franchise/attendance-leave-attendance-rule-clone",
		API_URN_FRANCHISE_ATTENDANCE_LEAVE_ATTENDANCE_RULE_DEACTIVATE: "franchise/attendance-leave-attendance-rule-deactivate",
		API_URN_FRANCHISE_ATTENDANCE_LEAVE_ATTENDANCE_RULE_SET_STATUS: "franchise/attendance-leave-attendance-rule-set-status",
		API_URN_FRANCHISE_ATTENDANCE_LEAVE_ATTENDANCE_RULE_SET_DEFAULT: "franchise/attendance-leave-attendance-rule-set-default",
		API_URN_FRANCHISE_ATTENDANCE_LEAVE_ATTENDANCE_RULE_VERSION_HISTORY: "franchise/attendance-leave-attendance-rule-version-history",

		// FRANCHISE - RULES - LEAVE
		API_URN_FRANCHISE_ATTENDANCE_LEAVE_LEAVE_RULE_TABLE_DATA: "franchise/attendance-leave-leave-rule-table-data",
		API_URN_FRANCHISE_ATTENDANCE_LEAVE_LEAVE_RULE_SHOW: "franchise/attendance-leave-leave-rule-show",
		API_URN_FRANCHISE_ATTENDANCE_LEAVE_LEAVE_RULE_STORE: "franchise/attendance-leave-leave-rule-store",
		API_URN_FRANCHISE_ATTENDANCE_LEAVE_LEAVE_RULE_UPDATE: "franchise/attendance-leave-leave-rule-update",
		API_URN_FRANCHISE_ATTENDANCE_LEAVE_LEAVE_RULE_DEACTIVATE: "franchise/attendance-leave-leave-rule-deactivate",
		API_URN_FRANCHISE_ATTENDANCE_LEAVE_LEAVE_RULE_SET_STATUS: "franchise/attendance-leave-leave-rule-set-status",
		API_URN_FRANCHISE_ATTENDANCE_LEAVE_LEAVE_RULE_SET_DEFAULT: "franchise/attendance-leave-leave-rule-set-default",
		API_URN_FRANCHISE_ATTENDANCE_LEAVE_LEAVE_RULE_VERSION_HISTORY: "franchise/attendance-leave-leave-rule-version-history",
		API_URN_FRANCHISE_ATTENDANCE_LEAVE_LEAVE_TYPE_OPTIONS: "franchise/attendance-leave-leave-type-options",
		API_URN_FRANCHISE_ATTENDANCE_LEAVE_LEAVE_TYPE_MASTER_LIST: "franchise/attendance-leave-leave-type-master-list",
		API_URN_FRANCHISE_ATTENDANCE_LEAVE_LEAVE_TYPE_MASTER_STORE: "franchise/attendance-leave-leave-type-master-store",
		API_URN_FRANCHISE_ATTENDANCE_LEAVE_LEAVE_TYPE_MASTER_UPDATE: "franchise/attendance-leave-leave-type-master-update",
		API_URN_FRANCHISE_ATTENDANCE_LEAVE_LEAVE_TYPE_MASTER_DESTROY: "franchise/attendance-leave-leave-type-master-destroy",

		// FRANCHISE - RULES - ASSIGNMENT
		API_URN_FRANCHISE_ATTENDANCE_LEAVE_RULE_ASSIGNMENT_TABLE_DATA: "franchise/attendance-leave-rule-assignment-table-data",
		API_URN_FRANCHISE_ATTENDANCE_LEAVE_RULE_ASSIGNMENT_COVERAGE_COUNTS: "franchise/attendance-leave-rule-assignment-coverage-counts",
		API_URN_FRANCHISE_ATTENDANCE_LEAVE_RULE_OPTIONS: "franchise/attendance-leave-rule-options",
		API_URN_FRANCHISE_ATTENDANCE_LEAVE_RULE_ASSIGNMENT_STORE: "franchise/attendance-leave-rule-assignment-store",
		API_URN_FRANCHISE_ATTENDANCE_LEAVE_RULE_ASSIGNMENT_BULK_STORE: "franchise/attendance-leave-rule-assignment-bulk-store",

		// FRANCHISE - REPORTS - MONTHLY GRID
		API_URN_FRANCHISE_ATTENDANCE_LEAVE_MONTHLY_GRID: "franchise/attendance-leave-monthly-grid",
		API_URN_FRANCHISE_ATTENDANCE_LEAVE_BULK_UPDATE_STATUS: "franchise/attendance-leave-bulk-update-status",

		// FRANCHISE - REPORTS - MONTH LOCK
		API_URN_FRANCHISE_ATTENDANCE_LEAVE_MONTH_LOCK_LIST: "franchise/attendance-leave-month-lock-list",
		API_URN_FRANCHISE_ATTENDANCE_LEAVE_MONTH_LOCK_LOCK: "franchise/attendance-leave-month-lock-lock",
		API_URN_FRANCHISE_ATTENDANCE_LEAVE_MONTH_LOCK_UNLOCK: "franchise/attendance-leave-month-lock-unlock",
		API_URN_FRANCHISE_ATTENDANCE_LEAVE_MONTH_OPTIONS: "franchise/attendance-leave-month-options",

		// FRANCHISE - REPORTS - LOP SUMMARY
		API_URN_FRANCHISE_ATTENDANCE_LEAVE_LOP_SUMMARY: "franchise/attendance-leave-lop-summary",
		API_URN_FRANCHISE_ATTENDANCE_LEAVE_LOP_SUMMARY_EXPORT: "franchise/attendance-leave-lop-summary-export",

		// FRANCHISE - REPORTS - OPENING BALANCES
		API_URN_FRANCHISE_ATTENDANCE_LEAVE_OPENING_BALANCE_TABLE_DATA: "franchise/attendance-leave-opening-balance-table-data",
		API_URN_FRANCHISE_ATTENDANCE_LEAVE_OPENING_BALANCE_STORE: "franchise/attendance-leave-opening-balance-store",
		API_URN_FRANCHISE_ATTENDANCE_LEAVE_OPENING_BALANCE_BULK_STORE: "franchise/attendance-leave-opening-balance-bulk-store",

		// FRANCHISE - MANAGE - DAILY MARKING
		API_URN_FRANCHISE_ATTENDANCE_LEAVE_DAILY_ROSTER: "franchise/attendance-leave-daily-roster",
		API_URN_FRANCHISE_ATTENDANCE_LEAVE_MARK_ATTENDANCE: "franchise/attendance-leave-mark-attendance",
		API_URN_FRANCHISE_ATTENDANCE_LEAVE_MARK_ALL_PRESENT: "franchise/attendance-leave-mark-all-present",
		API_URN_FRANCHISE_ATTENDANCE_LEAVE_MARK_REMAINING_PRESENT: "franchise/attendance-leave-mark-remaining-present",
		API_URN_FRANCHISE_ATTENDANCE_LEAVE_ATTENDANCE_CLEAR: "franchise/attendance-leave-attendance-clear",

		// FRANCHISE - MANAGE - REGULARISATION
		API_URN_FRANCHISE_ATTENDANCE_LEAVE_REGULARISATION_REQUEST_TABLE_DATA: "franchise/attendance-leave-regularisation-request-table-data",
		API_URN_FRANCHISE_ATTENDANCE_LEAVE_REGULARISATION_REQUEST_APPROVE: "franchise/attendance-leave-regularisation-request-approve",
		API_URN_FRANCHISE_ATTENDANCE_LEAVE_REGULARISATION_REQUEST_REJECT: "franchise/attendance-leave-regularisation-request-reject",
		API_URN_FRANCHISE_ATTENDANCE_LEAVE_REGULARISATION_REQUEST_BULK_APPROVE: "franchise/attendance-leave-regularisation-request-bulk-approve",
		API_URN_FRANCHISE_ATTENDANCE_LEAVE_REGULARISATION_REQUEST_STORE: "franchise/attendance-leave-regularisation-request-store",

		// FRANCHISE - MANAGE - LEAVE APPROVAL
		API_URN_FRANCHISE_ATTENDANCE_LEAVE_LEAVE_APPLICATION_TABLE_DATA: "franchise/attendance-leave-leave-application-table-data",
		API_URN_FRANCHISE_ATTENDANCE_LEAVE_LEAVE_APPLICATION_BULK_APPROVE: "franchise/attendance-leave-leave-application-bulk-approve",
		API_URN_FRANCHISE_ATTENDANCE_LEAVE_LEAVE_APPLICATION_APPROVE: "franchise/attendance-leave-leave-application-approve",
		API_URN_FRANCHISE_ATTENDANCE_LEAVE_LEAVE_APPLICATION_REJECT: "franchise/attendance-leave-leave-application-reject",
		API_URN_FRANCHISE_ATTENDANCE_LEAVE_LEAVE_APPLICATION_STORE: "franchise/attendance-leave-leave-application-store",
		API_URN_FRANCHISE_ATTENDANCE_LEAVE_LEAVE_APPLICATION_CANCEL: "franchise/attendance-leave-leave-application-cancel",

		// FRANCHISE - APPROVAL MATRIX
		API_URN_FRANCHISE_ATTENDANCE_LEAVE_APPROVAL_RIGHT_TABLE_DATA: "franchise/attendance-leave-approval-right-table-data",
		API_URN_FRANCHISE_ATTENDANCE_LEAVE_APPROVAL_RIGHT_STORE: "franchise/attendance-leave-approval-right-store",
		API_URN_FRANCHISE_ATTENDANCE_LEAVE_APPROVAL_RIGHT_UPDATE: "franchise/attendance-leave-approval-right-update",
		API_URN_FRANCHISE_ATTENDANCE_LEAVE_APPROVAL_RIGHT_ACTIVATE: "franchise/attendance-leave-approval-right-activate",
		API_URN_FRANCHISE_ATTENDANCE_LEAVE_APPROVAL_CONFIG_SHOW: "franchise/attendance-leave-approval-config-show",
		API_URN_FRANCHISE_ATTENDANCE_LEAVE_APPROVAL_CONFIG_UPDATE: "franchise/attendance-leave-approval-config-update",
		API_URN_FRANCHISE_ATTENDANCE_LEAVE_APPROVAL_RIGHT_DESTROY: "franchise/attendance-leave-approval-right-destroy",

		// FRANCHISE - ATTENDANCE IMPORT
		API_URN_FRANCHISE_ATTENDANCE_LEAVE_IMPORT_TEMPLATE: "franchise/attendance-leave-import-template",
		API_URN_FRANCHISE_ATTENDANCE_LEAVE_IMPORT_PREVIEW: "franchise/attendance-leave-import-preview",
		API_URN_FRANCHISE_ATTENDANCE_LEAVE_IMPORT_COMMIT: "franchise/attendance-leave-import-commit",
		API_URN_FRANCHISE_ATTENDANCE_LEAVE_ACTIVATION_START: "franchise/attendance-leave-activation-start",
		API_URN_FRANCHISE_ATTENDANCE_LEAVE_ACTIVATION_STATUS: "franchise/attendance-leave-activation-status",
	};

	const config_dynamic_design = {
		// DESIGN TYPE
		API_URN_DYNAMIC_DESIGN_TYPE_TABLE_DATA: "dynamic-design-type-table-data",
		API_URN_DYNAMIC_DESIGN_TYPE_DROPDOWN: "dynamic-design-type-dropdown",
		API_URN_DYNAMIC_DESIGN_TYPE_STORE: "dynamic-design-type-store",
		API_URN_DYNAMIC_DESIGN_TYPE_UPDATE: "dynamic-design-type-update",
		API_URN_DYNAMIC_DESIGN_TYPE_DESTROY: "dynamic-design-type-destroy",

		// DESIGN TEMPLATE
		API_URN_DYNAMIC_DESIGN_TEMPLATE_TABLE_DATA: "dynamic-design-template-table-data",
		API_URN_DYNAMIC_DESIGN_TEMPLATE_DROPDOWN: "dynamic-design-template-dropdown",
		API_URN_DYNAMIC_DESIGN_TEMPLATE_SHOW: "dynamic-design-template-show",
		API_URN_DYNAMIC_DESIGN_TEMPLATE_STORE: "dynamic-design-template-store",
		API_URN_DYNAMIC_DESIGN_TEMPLATE_UPDATE: "dynamic-design-template-update",
		API_URN_DYNAMIC_DESIGN_TEMPLATE_PUBLISH: "dynamic-design-template-publish",
		API_URN_DYNAMIC_DESIGN_TEMPLATE_DESTROY: "dynamic-design-template-destroy",

		// IMAGE LIBRARY
		API_URN_DYNAMIC_DESIGN_IMAGE_UPLOAD: "dynamic-design-image-upload",
		API_URN_DYNAMIC_DESIGN_IMAGE_TABLE_DATA: "dynamic-design-image-table-data",
		API_URN_DYNAMIC_DESIGN_IMAGE_DESTROY: "dynamic-design-image-destroy",

		// MERGE FIELDS
		API_URN_DYNAMIC_DESIGN_STUDENT_FIELDS: "dynamic-design-student-fields",
		API_URN_DYNAMIC_DESIGN_STAFF_FIELDS: "dynamic-design-staff-fields",

		// SETTINGS
		API_URN_DYNAMIC_DESIGN_SETTING_SHOW: "dynamic-design-setting-show",

		// FRANCHISE - DESIGN TYPE
		API_URN_FRANCHISE_DYNAMIC_DESIGN_TYPE_TABLE_DATA: "franchise/dynamic-design-type-table-data",
		API_URN_FRANCHISE_DYNAMIC_DESIGN_TYPE_DROPDOWN: "franchise/dynamic-design-type-dropdown",
		API_URN_FRANCHISE_DYNAMIC_DESIGN_TYPE_STORE: "franchise/dynamic-design-type-store",
		API_URN_FRANCHISE_DYNAMIC_DESIGN_TYPE_UPDATE: "franchise/dynamic-design-type-update",
		API_URN_FRANCHISE_DYNAMIC_DESIGN_TYPE_PUBLISH: "franchise/dynamic-design-type-publish",
		API_URN_FRANCHISE_DYNAMIC_DESIGN_TYPE_DESTROY: "franchise/dynamic-design-type-destroy",

		// FRANCHISE - DESIGN TEMPLATE
		API_URN_FRANCHISE_DYNAMIC_DESIGN_TEMPLATE_TABLE_DATA: "franchise/dynamic-design-template-table-data",
		API_URN_FRANCHISE_DYNAMIC_DESIGN_TEMPLATE_SHOW: "franchise/dynamic-design-template-show",
		API_URN_FRANCHISE_DYNAMIC_DESIGN_TEMPLATE_STORE: "franchise/dynamic-design-template-store",
		API_URN_FRANCHISE_DYNAMIC_DESIGN_TEMPLATE_UPDATE: "franchise/dynamic-design-template-update",
		API_URN_FRANCHISE_DYNAMIC_DESIGN_TEMPLATE_PUBLISH: "franchise/dynamic-design-template-publish",
		API_URN_FRANCHISE_DYNAMIC_DESIGN_TEMPLATE_CLONE: "franchise/dynamic-design-template-clone",
		API_URN_FRANCHISE_DYNAMIC_DESIGN_TEMPLATE_DESTROY: "franchise/dynamic-design-template-destroy",

		// FRANCHISE - SCOPE & BRANCHES
		API_URN_FRANCHISE_DYNAMIC_DESIGN_BRANCH_DROPDOWN: "franchise/dynamic-design-branch-dropdown",
		API_URN_FRANCHISE_DYNAMIC_DESIGN_TEMPLATE_BRANCH_TABLE_DATA: "franchise/dynamic-design-template-branch-table-data",

		// FRANCHISE - IMAGE LIBRARY
		API_URN_FRANCHISE_DYNAMIC_DESIGN_IMAGE_UPLOAD: "franchise/dynamic-design-image-upload",
		API_URN_FRANCHISE_DYNAMIC_DESIGN_IMAGE_TABLE_DATA: "franchise/dynamic-design-image-table-data",
		API_URN_FRANCHISE_DYNAMIC_DESIGN_IMAGE_DESTROY: "franchise/dynamic-design-image-destroy",

		// FRANCHISE - MERGE FIELDS
		API_URN_FRANCHISE_DYNAMIC_DESIGN_STUDENT_FIELDS: "franchise/dynamic-design-student-fields",
		API_URN_FRANCHISE_DYNAMIC_DESIGN_STAFF_FIELDS: "franchise/dynamic-design-staff-fields",

		// FRANCHISE - SETTINGS
		API_URN_FRANCHISE_DYNAMIC_DESIGN_SETTING_EDIT: "franchise/dynamic-design-setting-edit",
		API_URN_FRANCHISE_DYNAMIC_DESIGN_SETTING_UPDATE: "franchise/dynamic-design-setting-update",
	};

	const config_broadcast = {
		API_URN_BROADCAST_LIST_ADMIN: "admin/broadcast-data",
		API_URN_BROADCAST_LIST_STAFF: "staff/broadcast-data",
		API_URN_BROADCAST_LIST_STUDENT: "student/broadcast-data",
		API_URN_BROADCAST_UNREAD_LIST_ADMIN: "admin/unread-broadcast-data",
		API_URN_BROADCAST_UNREAD_LIST_STAFF: "staff/unread-broadcast-data",
		API_URN_BROADCAST_UNREAD_LIST_STUDENT: "student/unread-broadcast-data",
		API_URN_BROADCAST_SHOW_ADMIN: "admin/broadcast-show",
		API_URN_BROADCAST_STORE_ADMIN: "admin/broadcast-store",
		API_URN_BROADCAST_UPDATE_ADMIN: "admin/broadcast-update",
		API_URN_BROADCAST_DESTROY_ADMIN: "admin/broadcast-destroy",
		API_URN_BROADCAST_MARK_AS_READ: "broadcast/mark-as-read",
	};

	const config_certificate = {
		API_URN_CERTIFICATE_SETTINGS_STORE_ADMIN: "certificate-setting-store",
		API_URN_CERTIFICATE_SETTINGS_SHOW_ADMIN: "certificate-setting-show",
		API_URN_CERTIFICATE_SETTINGS_DELETE_LOGO_ADMIN: "certificate-setting-delete-logo",
	}

	const config_on_boarding = {
		API_URN_ONBOARDING_SETUP_SCHOOL: "setup-school",
		API_URN_ONBOARDING_EDUCASE: "onboarding-educase",
		API_URN_ONBOARDING_SETUP_FRANCHISE_SCHOOL: "setup-franchise-school",
	}

	const config_visitor_register = {
		API_URN_VISITOR_REGISTER_STORE_ADMIN: "visitor-register-store",
		API_URN_VISITOR_REGISTER_EDIT_ADMIN: "visitor-register-edit",
		API_URN_VISITOR_REGISTER_SHOW_ADMIN: "visitor-register-show",
		API_URN_VISITOR_REGISTER_UPDATE_ADMIN: "visitor-register-update",
		API_URN_VISITOR_REGISTER_TABLE_DATA_ADMIN: "visitor-register-table-data",
		API_URN_ALL_VISITOR_REGISTER_EXPORT: "visitor-register-export",
		API_URN_VISITOR_REGISTER_UPDATE_OUT_TIME_ADMIN: "visitor-register-update-out-time",

		API_URN_VISITOR_REGISTER_STORE_GUEST: "visitor-register-store",

		API_URN_VISITOR_REGISTER_SETTING_STORE: "visitor-register-setting-store",
		API_URN_VISITOR_REGISTER_SETTING_SHOW: "visitor-register-setting-show",
		API_URN_VISITOR_REGISTER_TYPE_SHOW: "visitor-register-type-show",
		API_URN_VISITOR_REGISTER_UPDATE_STATUS: "visitor-register-status-update",
		API_URN_VISITOR_REGISTER_PENDING_TABLE_DATA: "visitor-register-pending-table-data",
		API_URN_VISITOR_REGISTER_GUEST_STORE: "guest-visitor-register",
	}

	const config_kit_ordering = {
		API_URN_KIT_ORDERING_PRODUCT_LIST: "kitodering-product-table-data",
		API_URN_KIT_ORDERING_PRODUCT_SHOW: "kitodering-product-show",
		API_URN_KIT_ORDERING_CART_STORE: "cart-detail-store",
		API_URN_KIT_ORDERING_CART_SHOW: "cart-detail-show",
		API_URN_KIT_ORDERING_CART_UPDATE: "cart-detail-update",
		API_URN_KIT_ORDERING_CART_DESTROY: "cart-detail-destroy",
		API_URN_KIT_ORDERING_CART_LIST: "cart-detail-table-data",
		API_URN_KIT_ORDERING_ORDER_LIST: "order-table-data",
		API_URN_KIT_ORDERING_ORDER_STORE: "order-store",
		API_URN_KIT_ORDERING_ORDER_DETAIL: "order-show",
		API_URN_KIT_ORDER_PROPOSAL_DETAIL: "proposal-show",
		API_URN_KIT_ORDER_PROPOSAL_ACCEPT: "order-accept",
		API_URN_KIT_ORDER_PROPOSAL_REJECT: "order-reject",
		API_URN_KIT_ORDER_PROPOSAL_LIST: "proposal-table-data",
		API_URN_KIT_ORDERING_ORDER_CANCEL: "order-cancel",
		API_URN_KIT_ORDERING_ORDER_DESTROY: "order-destroy",
		API_URN_KIT_ORDERING_ASSIGN_STUDENT_ADMIN: "cart-assign-student",
		API_URN_KIT_ORDERING_CART_ASSIGN_STUDENT_DESTROY_ADMIN: "cart-assign-student-destroy",
		API_URN_KIT_ORDERING_CART_ASSIGN_STUDENT_LIST_ADMIN: "cart-assign-student-list",
		API_URN_KIT_PRODUCT_DETAIL_ADMIN: "admin/get-product-kit-detail",

		API_URN_KIT_ORDERING_ORDER_STORE_ADMIN: "admin/order-product-store",

		API_URN_ORDER_PRODUCT_EXPORT_ADMIN: "admin/order-export",
		API_URN_ORDER_PRODUCT_KIT_STORE_ADMIN: "admin/order-product-kit-store",
		API_URN_ORDER_PRODUCT_KIT_SHOW_ADMIN: "admin/order-product-kit-show",
		API_URN_ORDER_PRODUCT_TABLE_DATA_ADMIN: "admin/order-table-data",
		API_URN_ORDER_PRODUCT_KIT_ORDER_CANCEL_ADMIN: "admin/order-cancel",
		API_URN_KIT_ORDERING_CLASS_DROPDOWN_ADMIN: "admin/cart-product-class-dropdown",


		API_URN_CART_ASSIGN_STUDENT_STORE_ADMIN: "admin/cart-assign-student",
		API_URN_CART_ASSIGN_STUDENT_DELETE_ADMIN: "admin/cart-assign-student-destroy",
		API_URN_CART_ASSIGN_STUDENT_LIST_ADMIN: "admin/cart-assign-student-list",

		API_URN_CART_DETAIL_STORE_ADMIN: "admin/cart-detail-store",
		API_URN_CART_DETAIL_SHOW_ADMIN: "admin/cart-detail-show",
		API_URN_CART_DETAIL_UPDATE_ADMIN: "admin/cart-detail-update",
		API_URN_CART_DETAIL_DELETE_ADMIN: "admin/cart-detail-destroy",
		API_URN_CART_DETAIL_TABLE_DATA_ADMIN: "admin/cart-detail-table-data",

		API_URN_PRODUCT_SHOW_ADMIN: "admin/product-show",
		API_URN_PRODUCT_TABLE_DATA_ADMIN: "admin/product-table-data",

		API_URN_PRODUCT_INVOICE_TABLE_DATA_ADMIN: "admin/product-invoice-table-data",

		API_URN_KIT_CART_DETAIL_STORE_ADMIN: "admin/kit-cart-detail-store",
		API_URN_KIT_CART_DETAIL_STORE_TABLE_DATA_ADMIN: "admin/kit-cart-detail-table-data",
		API_URN_KIT_CART_KIT_REMOVE_ADMIN: "admin/kit-cart-destroy",

		API_URN_ORDER_PRODUCT_KIT_STORE_PARENT: "parent/order-product-kit-store",
		API_URN_ORDER_PRODUCT_STORE_PARENT: "parent/order-product-store",
		API_URN_ORDER_PRODUCT_KIT_SHOW_PARENT: "parent/order-product-kit-show",
		API_URN_ORDER_TABLE_DATA_PARENT: "parent/order-table-data",
		API_URN_ORDER_CANCEL_PARENT: "parent/order-cancel",
		API_URN_ORDER_LIST_PARENT: "parent/order-cancel",

		API_URN_CART_DETAIL_STORE_PARENT: "parent/cart-detail-store",
		API_URN_CART_DETAIL_SHOW_PARENT: "parent/cart-detail-show",
		API_URN_CART_DETAIL_UPDATE_PARENT: "parent/cart-detail-update",
		API_URN_CART_DETAIL_DESTORY_PARENT: "parent/cart-detail-destroy",
		API_URN_CART_DETAIL_TABLE_DATA_PARENT: "parent/cart-detail-table-data",

		API_URN_KIT_CART_DETAIL_STORE_PARENT: "parent/kit-cart-detail-store",
		API_URN_KIT_CART_DETAIL_TABLE_DATA_PARENT: "parent/kit-cart-detail-table-data",
		API_URN_KIT_CART_PARENT_DESTROY: "parent/kit-cart-destroy",

		API_URN_PRODUCT_KIT_PRODUCT_SHOW_PARENT: "parent/product-show",
		API_URN_PRODUCT_TABLE_DATA_PARENT: "parent/product-table-data",

		API_URN_GET_PRODUCT_KIT_DETAIL_PARENT: "parent/get-product-kit-detail",
		API_URN_GET_PRODUCT_KIT_TABLE_DATA: "parent/product-kit-table-data",

		API_URN_GET_KIT_SETTING_STORE_FRANCHiSE: "franchise/kit-setting-store",
		API_URN_GET_KIT_SETTING_SHOW_FRANCHiSE: "franchise/kit-setting-show",

		API_URN_INVOICE_STATUS_CHANGE_FRANCHiSE: "franchise/product-invoice-status-change",
	}

	const config_curriculum = {
		API_URN_CURRICULLUM_GET_LIST: "curriculum-school-table-data",
		API_URN_CURRICULLUM_GET_ACCESS_LIST: "curriculum-school-access-table-data",
		API_URN_CURRICULLUM_UPDATE_ACCESS_LIST: "curriculum-school-active",
		API_URN_CURRICULLUM_SHOW: "curriculum-school-show",

		API_URN_CURRICULUM_ASSIGN_SCHOOL_TEACHER_TABLE_DATA: "school/curriculum-assign-table-data",

		API_URN_CURRICULUM_SCHOOL_CURRICULUM_LIST: "school/curriculum-list",
		API_URN_CURRICULUM_SCHOOL_CURRICULUM_CHAPTER_SHOW: "school/curriculum-chapter-show",
		API_URN_CURRICULUM_SCHOOL_CURRICULUM_TOPIC_SHOW: "school/curriculum-topic-show",
		API_URN_CURRICULUM_SCHOOL_CURRICULUM_SUBTOPIC_SHOW: "school/curriculum-subtopic-show",
		API_URN_CURRICULUM_SCHOOL_CURRICULUM_SUBTOPIC_CONTENT: "school/curriculum-subtopic-content",

		API_URN_CURRICULUM_ASSIGN_SCHOOL_TEACHER: "school/curriculum-assign-teacher",
		API_URN_CURRICULUM_ASSIGN_SCHOOL_TEACHER_DROPDOWN: "school/curriculum-assign-teacher-dropdown",
		API_URN_ADMIN_CURRICULUM_ASSIGN_SCHOOL_TABLE_DATA: "school/curriculum-table-data",
		API_URN_STAFF_CURRICULUM_ASSIGN_SCHOOL_TABLE_DATA: "teacher/curriculum-table-data",
		API_URN_CURRICULUM_SHOW_IN_SCHOOL: "school/curriculum-show",

		API_URN_ADMIN_CURRICULUM_LESSON_PLAN_LIST: "admin/curriculum-lesson-plan-list",
		API_URN_ADMIN_CURRICULUM_LESSON_PLAN_DETAIL: "admin/curriculum-lesson-plan-detail",
		API_URN_ADMIN_CURRICULUM_LESSON_PLAN_CHAPTER_DROPDOWN: "admin/curriculum-lesson-plan-chapter-dropdown",
		API_URN_ADMIN_CURRICULUM_LESSON_PLAN_ALLOCATED_STAFF_LIST: "admin/curriculum-lesson-plan-allocated-staff-list",
		API_URN_ADMIN_CURRICULUM_LESSON_PLAN_ALLOCATE_DEALLOCATE_STAFF: "admin/curriculum-lesson-plan-allocate-deallocate-staff",
		API_URN_ADMIN_CURRICULUM_LESSON_PLAN_STAFF_DROPDOWN: "admin/curriculum-lesson-plan-allocate-staff-dropdown",
		API_URN_ADMIN_CURRICULUM_LESSON_PLAN_SHOW: "admin/curriculum-lesson-plan",
		API_URN_ADMIN_CURRICULUM_LESSON_PLAN_SHOW_DATA: "admin/curriculum-lesson-plan-data",
		API_URN_ADMIN_CURRICULUM_LESSON_PLAN_SHOW_SUB_TOPIC_DATA: "admin/curriculum-lesson-plan-sub-topic-data",
		API_URN_STAFF_CURRICULUM_LESSON_PLAN_LIST: "staff/curriculum-lesson-plan-list",
		API_URN_STAFF_CURRICULUM_LESSON_PLAN_SHOW: "staff/curriculum-lesson-plan",
		API_URN_STAFF_CURRICULUM_LESSON_PLAN_SUB_TOPIC_SHOW: "staff/curriculum-lesson-plan-sub-topic-show",
		API_URN_STAFF_CURRICULUM_LESSON_PLAN_CHAPTER_DROPDOWN: "staff/curriculum-lesson-plan-chapter-dropdown",
		API_URN_STAFF_CURRICULUM_LESSON_PLAN_SUB_TOPIC_PROGRESS_UPDATE: "staff/curriculum-lesson-plan-sub-topic-progress-update",
		API_URN_STAFF_CURRICULUM_LESSON_PLAN_TOPIC_SHOW: "staff/curriculum-lesson-plan-topic-show",

		API_URN_TEACHER_CURRICULUM_SESSION_START: "teacher/curriculum-session-start",
		API_URN_TEACHER_CURRICULUM_SESSION_END: "teacher/curriculum-session-end",
		API_URN_TEACHER_CURRICULUM_TABLE_DATA: "teacher/curriculum-table-data",

		API_URN_SCHOOL_CURRICULUM_DETAIL: "school/curriculum-detail",
		API_URN_TEACHER_CURRICULUM_EVALUATION: "teacher/curriculum-evaluate",
		API_URN_TEACHER_CURRICULUM_STUDENT_LIST: "teacher/curriculum-evaluate-student-list",

		//FRANCHISE
		API_URN_FRANCHISE_CURRICULUM_PROVIDER_CATEGORY: "franchise/curriculum-provider-category",
		API_URN_FRANCHISE_CURRICULUM_PROVIDER_CATEGORY_LIST: "franchise/curriculum-provider-category-list",
		API_URN_FRANCHISE_CURRICULUM_ASSIGNED_TEACHERS_DELETE: "school/curriculum-assign-teacher-destroy",
	}

	const curriculum_provider = {
		API_URN_GET_CURRICULLUM_PROVIDER_USER_DATA: "get-provider-user-data",
		// Provider Setting Evaluation Legend API's
		API_URN_PROVIDER_SETTING_EVALUATION_LEGEND_STORE: "provider/setting/evaluation/legend/store",
		API_URN_PROVIDER_SETTING_EVALUATION_LEGEND_EDIT: "provider/setting/evaluation/legend/edit",
		API_URN_PROVIDER_SETTING_EVALUATION_LEGEND_UPDATE: "provider/setting/evaluation/legend/update",
		API_URN_PROVIDER_SETTING_EVALUATION_LEGEND_UPDATE_STATUS: "provider/setting/evaluation/legend/update-status",
		API_URN_PROVIDER_SETTING_EVALUATION_LEGEND_DESTROY: "provider/setting/evaluation/legend/destroy",
		API_URN_PROVIDER_SETTING_EVALUATION_LEGEND_UNDO_DESTROY: "provider/setting/evaluation/legend/undo-destroy",
		API_URN_PROVIDER_SETTING_EVALUATION_LEGEND_TABLE_DATA: "provider/setting/evaluation/legend/table-data",
		API_URN_PROVIDER_SETTING_EVALUATION_LEGEND_DROPDOWN: "provider/setting/evaluation/legend/dropdown",

		// Provider Setting Evaluation Remark API's
		API_URN_PROVIDER_SETTING_EVALUATION_REMARK_STORE: "provider/setting/evaluation/remark/store",
		API_URN_PROVIDER_SETTING_EVALUATION_REMARK_EDIT: "provider/setting/evaluation/remark/edit",
		API_URN_PROVIDER_SETTING_EVALUATION_REMARK_UPDATE: "provider/setting/evaluation/remark/update",
		API_URN_PROVIDER_SETTING_EVALUATION_REMARK_UPDATE_STATUS: "provider/setting/evaluation/remark/update-status",
		API_URN_PROVIDER_SETTING_EVALUATION_REMARK_DESTROY: "provider/setting/evaluation/remark/destroy",
		API_URN_PROVIDER_SETTING_EVALUATION_REMARK_UNDO_DESTROY: "provider/setting/evaluation/remark/undo-destroy",
		API_URN_PROVIDER_SETTING_EVALUATION_REMARK_TABLE_DATA: "provider/setting/evaluation/remark/table-data",
		API_URN_PROVIDER_SETTING_EVALUATION_REMARK_DROPDOWN: "provider/setting/evaluation/remark/dropdown",

		// Provider Setting Subject API's
		API_URN_PROVIDER_SETTING_SUBJECT_STORE: "provider/setting/subject/store",
		API_URN_PROVIDER_SETTING_SUBJECT_EDIT: "provider/setting/subject/edit",
		API_URN_PROVIDER_SETTING_SUBJECT_UPDATE: "provider/setting/subject/update",
		API_URN_PROVIDER_SETTING_SUBJECT_UPDATE_STATUS: "provider/setting/subject/update-status",
		API_URN_PROVIDER_SETTING_SUBJECT_DESTROY: "provider/setting/subject/destroy",
		API_URN_PROVIDER_SETTING_SUBJECT_UNDO_DESTROY: "provider/setting/subject/undo-destroy",
		API_URN_PROVIDER_SETTING_SUBJECT_TABLE_DATA: "provider/setting/subject/table-data",
		API_URN_PROVIDER_SETTING_SUBJECT_DROPDOWN: "provider/setting/subject/dropdown",
		API_URN_PROVIDER_SETTING_SUBJECT_LEARNING_DROPDOWN: "provider/setting/subject/learning-dropdown",
		API_URN_PROVIDER_SETTING_SUBJECT_LEARNING_DESTROY: "provider/setting/subject/learning-destroy",
		API_URN_PROVIDER_SETTING_SUBJECT_LEARNING_UNDO_DESTROY: "provider/setting/subject/learning-undo-destroy",

		// Provider School API's
		API_URN_PROVIDER_SCHOOL_STORE: "provider/curriculum/school/store",
		API_URN_PROVIDER_SCHOOL_TABLE_DATA: "provider/curriculum/school/table-data",

		// Provider Setting Action API's
		API_URN_PROVIDER_SETTING_ACTION_STORE: "provider/setting/action/store",
		API_URN_PROVIDER_SETTING_ACTION_EDIT: "provider/setting/action/edit",
		API_URN_PROVIDER_SETTING_ACTION_UPDATE: "provider/setting/action/update",
		API_URN_PROVIDER_SETTING_ACTION_UPDATE_STATUS: "provider/setting/action/update-status",
		API_URN_PROVIDER_SETTING_ACTION_DESTROY: "provider/setting/action/destroy",
		API_URN_PROVIDER_SETTING_ACTION_UNDO_DESTROY: "provider/setting/action/undo-destroy",
		API_URN_PROVIDER_SETTING_ACTION_TABLE_DATA: "provider/setting/action/table-data",
		API_URN_PROVIDER_SETTING_ACTION_DROPDOWN: "provider/setting/action/dropdown",

		// Provider Setting Curriculum Store API's
		API_URN_PROVIDER_CURRICULUM_STORE: "provider/curriculum/store",
		API_URN_PROVIDER_CURRICULUM_EDIT: "provider/curriculum/edit",
		API_URN_PROVIDER_CURRICULUM_DESTROY_CONTENT: "provider/curriculum/destroy-content",
		API_URN_PROVIDER_CURRICULUM_EDIT_CONTENT: "provider/curriculum/edit-content",
		API_URN_PROVIDER_CURRICULUM_UPDATE: "provider/curriculum/update",
		API_URN_PROVIDER_CURRICULUM_UPDATE_STATUS: "provider/curriculum/update-status",
		API_URN_PROVIDER_CURRICULUM_UPDATE_TOPIC_CONTENT: "provider/curriculum/update-content",

		API_URN_PROVIDER_CURRICULUM_ADD_CHAPTER: "provider/curriculum/add-chapter",
		API_URN_PROVIDER_CURRICULUM_ADD_CHAPTER_TOPIC: "provider/curriculum/add-chapter-topic",
		API_URN_PROVIDER_CURRICULUM_ADD_CHAPTER_TOPIC_SUBTOPIC: "provider/curriculum/add-chapter-sub-topic",
		API_URN_PROVIDER_CURRICULUM_UPDATE_CHAPTER_SUBTOPIC: "provider/curriculum/update-chapter-sub-topic",
		API_URN_PROVIDER_CURRICULUM_EDIT_CHAPTER_SUBTOPIC: "provider/curriculum/edit-chapter-sub-topic",
		API_URN_PROVIDER_CURRICULUM_DESTROY_CHAPTER_SUB_TOPIC_CONTENT: "provider/curriculum/destroy-chapter-sub-topic-content",
		API_URN_PROVIDER_CURRICULUM_DESTROY_CHAPTER_SUB_TOPIC_CONTENT_MEDIA: "provider/curriculum/destroy-chapter-sub-topic-content-media",
		API_URN_PROVIDER_CURRICULUM_ADD_SUBJECT: "provider/curriculum/add-subject",
		API_URN_PROVIDER_CURRICULUM_DIARY_DOCUMENT_DELETE: "provider/curriculum/destroy-chapter-sub-topic-diary-media",

		// Provider Account API's
		API_URN_PROVIDER_ACCOUNT_LOGIN: "provider/account/login",
		API_URN_PROVIDER_ACCOUNT_UPDATE: "provider/account/update",
		API_URN_PROVIDER_ACCOUNT_UPDATE_ORGANIZATION: "provider/account/update-organization",
		API_URN_PROVIDER_ACCOUNT_DETAIL: "provider/account/account-detail",
		API_URN_PROVIDER_ACCOUNT_GET_USER_DATA: "provider/account/me",
		API_URN_PROVIDER_ACCOUNT_MODULES: "provider/account/modules",
		API_URN_PROVIDER_ACCOUNT_LOGOUT: "provider/account/logout",

		// Provider Setting Class API's
		API_URN_PROVIDER_SETTING_CLASS_STORE: "provider/setting/class/store",
		API_URN_PROVIDER_SETTING_CLASS_EDIT: "provider/setting/class/edit",
		API_URN_PROVIDER_SETTING_CLASS_UPDATE: "provider/setting/class/update",
		API_URN_PROVIDER_SETTING_CLASS_UPDATE_STATUS: "provider/setting/class/update-status",
		API_URN_PROVIDER_SETTING_CLASS_DESTROY: "provider/setting/class/destroy",
		API_URN_PROVIDER_SETTING_CLASS_UNDO_DESTROY: "provider/setting/class/undo-destroy",
		API_URN_PROVIDER_SETTING_CLASS_TABLE_DATA: "provider/setting/class/table-data",
		API_URN_PROVIDER_SETTING_CLASS_DROPDOWN: "provider/setting/class/dropdown",

		// Provider Setting Category API's
		API_URN_PROVIDER_SETTING_CATEGORY_STORE: "provider/setting/category/store",
		API_URN_PROVIDER_SETTING_CATEGORY_EDIT: "provider/setting/category/edit",
		API_URN_PROVIDER_SETTING_CATEGORY_UPDATE: "provider/setting/category/update",
		API_URN_PROVIDER_SETTING_CATEGORY_UPDATE_STATUS: "provider/setting/category/update-status",
		API_URN_PROVIDER_SETTING_CATEGORY_DESTROY: "provider/setting/category/destroy",
		API_URN_PROVIDER_SETTING_CATEGORY_UNDO_DESTROY: "provider/setting/category/undo-destroy",
		API_URN_PROVIDER_SETTING_CATEGORY_TABLE_DATA: "provider/setting/category/table-data",
		API_URN_PROVIDER_SETTING_CATEGORY_DROPDOWN: "provider/setting/category/dropdown",

		// Provider Files Curriculum API's
		API_URN_PROVIDER_FILE_STORE: "provider/files/store",
		API_URN_PROVIDER_FILE_RENAME: "provider/files/rename",
		API_URN_PROVIDER_FILE_TABLE_DATA: "provider/files/table-data",
		API_URN_PROVIDER_FILE_FETCH_CONTENT: "provider/files/fetch-content",
		API_URN_PROVIDER_FILE_DESTROY: "provider/files/destroy",
		API_URN_PROVIDER_FILE_RESTORE: "provider/files/restore",

		// Provider Staff API's
		API_URN_PROVIDER_STAFF_STORE: "provider/staff/store",
		API_URN_PROVIDER_STAFF_SHOW: "provider/staff/show",
		API_URN_PROVIDER_STAFF_EDIT: "provider/staff/edit",
		API_URN_PROVIDER_STAFF_UPDATE: "provider/staff/update",
		API_URN_PROVIDER_STAFF_UPDATE_STATUS: "provider/staff/update-status",
		API_URN_PROVIDER_STAFF_DESTROY: "provider/staff/destroy",
		API_URN_PROVIDER_STAFF_UNDO_DESTROY: "provider/staff/undo-destroy",
		API_URN_PROVIDER_STAFF_TABLE_DATA: "provider/staff/table-data",
		API_URN_PROVIDER_STAFF_DROPDOWN: "provider/staff/dropdown",

		// Provider Designation/Roles API's
		API_URN_PROVIDER_STAFF_ROLES_STORE: "provider/staff/roles/store",
		API_URN_PROVIDER_STAFF_ROLES_EDIT: "provider/staff/roles/edit",
		API_URN_PROVIDER_STAFF_ROLES_UPDATE: "provider/staff/roles/update",
		API_URN_PROVIDER_STAFF_ROLES_UPDATE_STATUS: "provider/staff/roles/update-status",
		API_URN_PROVIDER_STAFF_ROLES_DESTROY: "provider/staff/roles/destroy",
		API_URN_PROVIDER_STAFF_ROLES_UNDO_DESTROY: "provider/staff/roles/undo-destroy",
		API_URN_PROVIDER_STAFF_ROLES_TABLE_DATA: "provider/staff/roles/table-data",
		API_URN_PROVIDER_STAFF_ROLES_DROPDOWN: "provider/staff/roles/dropdown",

		// Provider Rights API's
		API_URN_PROVIDER_STAFF_RIGHTS_PERMISSIONS: "provider/staff/rights/permissions",
		API_URN_PROVIDER_STAFF_RIGHTS_UPDATE_PERMISSIONS: "provider/staff/rights/update-permissions",

		// Provider Storage API's
		API_URN_PROVIDER_STORAGE_STORE: "provider/storage/store",
		API_URN_PROVIDER_STORAGE_EDIT: "provider/storage/edit",

		// Provider Dashboard API's
		API_URN_PROVIDER_DASHBOARD_CURRICULUM_STATS: "provider/dashboard/curriculum-stats",
		API_URN_PROVIDER_DASHBOARD_SCHOOL_STATS: "provider/dashboard/school-stats",
		API_URN_PROVIDER_DASHBOARD_ACTIVITIES: "provider/dashboard/activities",
		API_URN_PROVIDER_DASHBOARD_CURRICULUM_ACTIVITIES: "provider/dashboard/curriculum-activities",
	}

	const config_payment = {
		API_URN_PROCESS_FEE_PAYMENT: "process-fee-payment",
		API_URN_PROCESS_GUEST_PAYMENT: "process-guest-payment",
		API_URN_PROCESS_BILL_FEE_PAYMENT: "process-bill-fee-payment",
		API_URN_PROCESS_DAYCARE_PAYMENT: "process-daycare-payment",
		API_URN_PAYMENT_ORDER_STORE: "payment-order-store",
		API_URN_PAYMENT_GATEWAY_LIST: "payment-gateway-list",
		API_URN_PAYMENT_ORDER_SHOW: "payment-order-show",
		API_URN_PROCESS_PAYMENT_FAIL: "process-payment-fail",
		API_URN_FEE_PAYMENT_CHECK_PAST_INSTALLMENT: "fee-payment-cheeck-past-installment",
		API_URN_FEE_PROCESS_ADDITIONAL_FEE_PAYMENT: "process-additonal-fee-payment",
		API_URN_PAYMENT_GATEWAY_DETAIL: "payment-gateway-detail",

		API_URN_SCHOOL_PAYMENT_ORDER_STORE_ADMIN: "school-payment-order-store",
		API_URN_SCHOOL_PAYMENT_ORDER_SHOW_ADMIN: "school-payment-order-show",
		API_URN_SCHOOL_PROCESS_KIT_ORDERING_PAYMENT_ADMIN: "process-kit-ordering-payment",
		API_URN_SCHOOL_PROCESS_PAYMENT_FAIL_ADMIN: "school-process-payment-fail",
		API_URN_SCHOOL_PAYMENT_GATEWAY_LIST_ADMIN: "school-payment-gateway-list",
		API_URN_SCHOOL_PAYMENT_GATEWAY_DETAIL_ADMIN: "school-payment-gateway-detail",

		API_URN_SCHOOL_ADMISSION_PROCESS_PAYMENT: "process-admission-payment",

		API_URN_SCHOOL_ORDER_CREATE_PRODUCT_ORDER: "create-product-order",
		API_URN_SCHOOL_PROCESS_PRODUCT_ORDER_PAYMENT: "process-product-payment",

		API_URN_KIT_ORDER_CREATE_KIT_ORDER: "create-kit-order",
		API_URN_KIT_ORDER_KIT_PAYMENT_FAIL: "kit-payment-fail",
		API_URN_KIT_ORDER_PROCESS_KIT_PAYMENT: "process-kit-payment",

		API_URN_PARENT_CREATE_KIT_ORDER: "parent/create-kit-order",
		API_URN_PARENT_KIT_PAYEMENT_FAIL: "parent/kit-payment-fail",
		API_URN_PARENT_PROCESS_KIT_PAYEMENT: "parent/process-kit-payment",

		API_URN_PARENT_CREATE_PRODUCT_ORDER: "parent/create-product-order",
		API_URN_PARENT_PRODUCT_PAYEMENT_FAIL: "parent/product-payment-fail",
		API_URN_PARENT_PROCESS_PRODUCT_PAYEMENT: "parent/process-product-payment",
		API_URN_SEND_PAYEMENT_REQUEST: "send-payment-request"
	}

	const config_guest_fee_payment = {
		API_URN_GUEST_FEE_PAYMENT_USER_DATA: "guest-fee-payment-user-data",
		API_URN_GUEST_FEE_PAYMENT_VERIFY_PHONE: "guest-fee-payment-verify-phone",
		API_URN_GUEST_FEE_PAYMENT_GATEWAY: "guest-fee-payment-gateway",
		API_URN_GUEST_FEE_PAYMENT_ORDER: "guest-fee-payment-order",
		API_URN_GUEST_FEE_PAYMENT_PROCESS: "guest-process-fee-payment",
		API_URN_GUEST_FEE_PAYMENT_FAIL: "guest-payment-fail"
	}

	const config_meeting_room = {
		API_URN_MEETING_ROOM_STORE_ADMIN: "meeting-room-store",
		API_URN_MEETING_ROOM_SHOW_DETAIL_ADMIN: "meeting-room-show",
		API_URN_MEETING_ROOM_DESTROY_ADMIN: "meeting-room-destroy",
		API_URN_MEETING_ROOM_TABLE_DATA_ADMIN: "meeting-room-table-data",
		API_URN_MEETING_ROOM_REPLY_ADMIN: "meeting-room-reply",
		API_URN_MEETING_ROOM_CHAT_END_ADMIN: "meeting-room-chat-end",
		API_URN_MEETING_ROOM_ASSIGN_STAFF_ADMIN: "meeting-room-assign-staff",
		API_URN_MEETING_ROOM_MARK_READ_ADMIN: "meeting-room-mark-read"
	}
	const config_transfer_certificate = {
		API_URN_TRANSFER_CERTIFICATE_STORE_ADMIN: "transfer-certificate-store",
		API_URN_TRANSFER_CERTIFICATE_EDIT_ADMIN: "transfer-certificate-edit",
		API_URN_TRANSFER_CERTIFICATE_UPDATE_ADMIN: "transfer-certificate-update",
		API_URN_TRANSFER_CERTIFICATE_DESTROY_ADMIN: "transfer-certificate-destroy",
		API_URN_TRANSFER_CERTIFICATE_TABLE_DATA_ADMIN: "transfer-certificate-table-data",
		API_URN_TRANSFER_CERTIFICATE_SIGNATURE_STORE_ADMIN: "transfer-certificate-signature-store",
		API_URN_TRANSFER_CERTIFICATE_SIGNATURE_EDIT_ADMIN: "transfer-certificate-signature-edit",
		API_URN_TC_TEACHER_SIGNATURE_STORE_ADMIN: "tc-teacher-signature-store",
		API_URN_TC_TEACHER_SIGNATURE_EDIT_ADMIN: "tc-teacher-signature-edit",
		API_URN_TC_TEACHER_SIGNATURE_UPDATE_ADMIN: "tc-teacher-signature-update",
		API_URN_TC_TEACHER_SIGNATURE_DESTROY_ADMIN: "tc-teacher-signature-destroy",
		API_URN_TC_PRINCIPAL_SIGNATURE_DELETE_ADMIN: "transfer-certificate-signature-destroy-principal",
		API_URN_TC_TEACHER_SIGNATURE_DELETE_ADMIN: "transfer-certificate-signature-destroy-teacher",
		API_URN_TC_CHECKED_SIGNATURE_DELETE_ADMIN: "transfer-certificate-signature-destroy-checked",
		API_URN_TC_TEACHER_SIGNATURE_TABLE_DATA_ADMIN: "tc-teacher-signature-table-data",
		API_URN_TC_TEACHER_SIGNATURE_SHOW_ADMIN: "tc-teacher-signature-show",
	}
	const config_bustracking = {
		API_URN_BUSTRACKING_BUS_ROUTE_VIEW_ADMIN: "bus-tracking-student-table-data",
		API_URN_BUSTRACKING_BUS_STORE_ADMIN: "bus-store",
		API_URN_BUSTRACKING_SEND_ALERT_ADMIN: "bus-tracking-send-alert",
		API_URN_BUSTRACKING_BUS_EDIT_ADMIN: "bus-edit",
		API_URN_BUSTRACKING_BUS_UPDATE_ADMIN: "bus-update",
		API_URN_BUSTRACKING_BUS_DESTROY_ADMIN: "bus-destroy",
		API_URN_BUSTRACKING_BUS_TABLE_DATA_ADMIN: "bus-table-data",
		API_URN_BUSTRACKING_BUS_DROP_DOWN_ADMIN: "bus-drop-down",

		API_URN_BUSTRACKING_BUSROUTE_STORE_ADMIN: "bus-route-store",
		API_URN_BUSTRACKING_BUSROUTE_EDIT_ADMIN: "bus-route-edit",
		API_URN_BUSTRACKING_BUSROUTE_UPDATE_ADMIN: "bus-route-update",
		API_URN_BUSTRACKING_BUSROUTE_DESTROY_ADMIN: "bus-route-destroy",
		API_URN_BUSTRACKING_BUSROUTE_TABLE_DATA_ADMIN: "bus-route-table-data",
		API_URN_BUSTRACKING_BUS_ROUTE_DROP_DOWN_ADMIN: "bus-route-drop-down",

		// BUS ROUTE V2
		API_URN_BUSTRACKING_BUS_ROUTE_V2_STORE_ADMIN: "bus-route-v2-store",
		API_URN_BUSTRACKING_BUS_ROUTE_V2_UPDATE_ADMIN: "bus-route-v2-update",
		API_URN_BUSTRACKING_BUS_ROUTE_V2_DESTROY_ADMIN: "bus-route-v2-destroy",
		API_URN_BUSTRACKING_BUS_ROUTE_V2_SHOW_ADMIN: "bus-route-v2-show",
		API_URN_BUSTRACKING_BUS_ROUTE_V2_TABLE_DATA_ADMIN: "bus-route-v2-table-data",
		API_URN_BUSTRACKING_BUS_ROUTE_V2_DROP_DOWN_ADMIN: "bus-route-v2-drop-down",
		API_URN_BUSTRACKING_BUS_ROUTE_V2_ASSIGN_STUDENT_ADMIN: "bus-route-v2-assign-student",
		API_URN_BUSTRACKING_BUS_ROUTE_V2_ASSIGN_DETAIL_ADMIN: "bus-route-v2-assign-detail",
		API_URN_BUSTRACKING_BUS_ROUTE_V2_ASSIGNABLE_STUDENTS_ADMIN: "bus-route-v2-assignable-students",
		API_URN_BUSTRACKING_BUS_ROUTE_V2_ASSIGNED_STUDENT_UPDATE_ADMIN: "bus-route-v2-assigned-student-update",
		API_URN_BUSTRACKING_BUS_ROUTE_V2_STUDENT_DEALLOCATE_ADMIN: "bus-route-v2-student-deallocate",
		API_URN_BUSTRACKING_BUS_ROUTE_V2_SEND_ALERT_ADMIN: "bus-route-v2-send-alert",

		// BUS JOURNEY V2
		API_URN_BUSTRACKING_BUS_JOURNEY_V2_ROUTE_LIST_ADMIN: "bus-journey-v2-route-list",
		API_URN_BUSTRACKING_BUS_JOURNEY_V2_STORE_ADMIN: "bus-journey-v2-store",
		API_URN_BUSTRACKING_BUS_JOURNEY_V2_SHOW_ADMIN: "bus-journey-v2-show",
		API_URN_BUSTRACKING_BUS_JOURNEY_V2_STOP_STATUS_ADMIN: "bus-journey-v2-stop-status",
		API_URN_BUSTRACKING_BUS_JOURNEY_V2_END_ADMIN: "bus-journey-v2-end",
		API_URN_BUSTRACKING_BUS_ATTENDANCE_V2_BOARD_ADMIN: "bus-attendance-v2-board",
		API_URN_BUSTRACKING_BUS_ATTENDANCE_V2_ALIGHT_ADMIN: "bus-attendance-v2-alight",
		API_URN_BUSTRACKING_BUS_ATTENDANCE_V2_SYNC_ADMIN: "bus-attendance-v2-sync",
		API_URN_BUSTRACKING_BUS_ATTENDANCE_V2_REPORT_ADMIN: "bus-attendance-v2-report",
		API_URN_BUSTRACKING_BUS_TRACKING_V2_LIVE_LOCATION: "bus-tracking-v2-live-location",

		// BUS JOURNEY V2 - PARENT APP
		API_URN_BUSTRACKING_BUS_JOURNEY_V2_ROUTE_LIST_PARENT: "student/bus-journey-v2-route-list",
		API_URN_BUSTRACKING_BUS_JOURNEY_V2_SHOW_PARENT: "student/bus-journey-v2-show",
		API_URN_BUSTRACKING_BUS_ATTENDANCE_V2_LIST_PARENT: "student/bus-attendance-v2-list",

		API_URN_BUSTRACKING_BUS_ATTENDER_STORE_ADMIN: "assign-bus-driver-attender-store",
		API_URN_BUSTRACKING_BUS_ATTENDER_EDIT_ADMIN: "assign-bus-driver-attender-edit",
		API_URN_BUSTRACKING_BUS_ATTENDER_UPDATE_ADMIN: "assign-bus-driver-attender-update",
		API_URN_BUSTRACKING_BUS_ATTENDER_DESTROY_ADMIN: "assign-bus-driver-attender-destroy",
		API_URN_BUSTRACKING_BUS_ATTENDER_TABLE_DATA_ADMIN: "assign-bus-driver-attender-table-data",

		API_URN_BUSTRACKING_GET_ALLOCATE_STUDENT_ADMIN: "bus-student-allocate-table-data",
		API_URN_BUSTRACKING_ALLOCATE_STORE_STUDENT_ADMIN: "bus-student-allocate",
		API_URN_BUSTRACKING_ALLOCATE_EDIT_STUDENT_ADMIN: "bus-student-allocate-edit",
		API_URN_BUSTRACKING_ALLOCATE_UPDATE_STUDENT_ADMIN: "bus-student-allocate-update",
		API_URN_BUSTRACKING_DEALLOCATE_STORE_STUDENT_ADMIN: "bus-student-deallocate",

		API_URN_STAFF_DROPDOWN_ADMIN: "designated-staff-drop-down",
		API_URN_STOP_ROUTE_STORE_ADMIN: "bus-route-stop-store",
		API_URN_STOP_EDIT_ROUTE_ADMIN: "bus-route-stop-edit",
		API_URN_STOP_UPDATE_ROUTE_ADMIN: "bus-route-stop-update",
		API_URN_STOP_ROUTE_LIST_ADMIN: "bus-route-stop-table-data",
		API_URN_STOP_ROUTE_DROPDOWN_ADMIN: "bus-route-stop-drop-down",
		API_URN_STOP_ROUTE_DELETE_ADMIN: "bus-route-stop-destroy",
		API_URN_BUSTRACKING_BUS_ROUTE_STOP_GENERATE_CSV_ADMIN: "bus-route-stop-generate-csv",
		API_URN_BUSTRACKING_BUS_ROUTE_STOP_IMPORT_CSV_ADMIN: "bus-route-stop-import-csv",
		API_URN_BUSTRACKING_BUS_STAFF_DETAILS_ADMIN: "assign-bus-staff-details",

		API_URN_BUSTRACKING_BUS_ROUTE_ASSIGN_STUDENT_ADMIN: "bus-route-assign-student",
		API_URN_BUSTRACKING_BUS_ROUTE_ASSIGN_EDIT_STUDENT_ADMIN: "assigned-student-edit",
		API_URN_BUSTRACKING_BUS_ROUTE_ASSIGNED_STUDENT_ADMIN: "bus-route-assigned-student",
		API_URN_BUSTRACKING_BUS_ROUTE_ASSIGN_STUDENT_LIST_ADMIN: "bus-route-assign-student-list",
		API_URN_BUSTRACKING_BUS_ROUTE_ASSIGN_STUDENT_UPDATE_ADMIN: "assigned-student-update",
		API_URN_BUSTRACKING_ASSIGN_BUS_ROUTE_TABLE_ADMIN: "assign-bus-route-table-data",

		API_URN_BUSTRACKING_ASSIGN_STUDENT_TEMP_LIST_ADMIN: "bus-student-temp-assign-list",
		API_URN_BUSTRACKING_ASSIGNED_STUDENT_TEMP_LIST_ADMIN: "bus-student-temp-assigned-list",
		API_URN_BUSTRACKING_ASSIGN_STUDENT_TEMP_ALLOCATE_ADMIN: "bus-student-temp-assign",
		API_URN_BUSTRACKING_ASSIGN_STUDENT_TEMP_DEALLOCATE_ADMIN: "bus-student-temp-deallocate",
		API_URN_BUSTRACKING_ASSIGN_STUDENT_TEMP_DELETE_ALL: "bus-student-temp-delete",

		API_URN_BUSTRACKING_STUDENT_ATTENDANCE_PICKUP_FROM_STOP_ADMIN: "bus-student-attendance-pickup-from-stop",
		API_URN_BUSTRACKING_STUDENT_ATTENDANCE_DROPPED_AT_SCHOOL_ADMIN: "bus-student-attendance-dropped-at-school",

		API_URN_BUSTRACKING_STUDENT_ATTENDANCE_PICKUP_FROM_SCHOOL_ADMIN: "bus-student-attendance-pickup-from-school",
		API_URN_BUSTRACKING_STUDENT_ATTENDANCE_DROPPED_AT_STOP_ADMIN: "bus-student-attendance-dropped-at-stop",

		API_URN_BUSTRACKING_STUDENT_ATTENDANCE_GET_ROUTE_STOP_ADMIN: "get-route-stop",
		API_URN_BUSTRACKING_STUDENT_ATTENDANCE_GET_ROUTE_DETAILS_ADMIN: "get-route-details",

		API_URN_BUSTRACKING_STUDENT_ATTENDANCE_GET_DETAIL_ADMIN: "get-bus-attendance-detail",

		API_URN_BUSTRACKING_BUS_SYNC_ATTENDANCE_ADMIN: "bus-sync-attendance",

		API_URN_BUSTRACKING_BUS_JOURNEY_STORE_ADMIN: "bus-journey-store",
		API_URN_BUSTRACKING_BUS_JOURNEY_STOP_STATUS_ADMIN: "bus-stop-status",
		API_URN_BUSTRACKING_BUS_JOURNEY_END_ADMIN: "bus-journey-end",
		API_URN_BUSTRACKING_BUS_GET_TRACKING_LOCATION_GPS_DATA: "bus-tracking-location-gps-data",
		API_URN_BUSTRACKING_BUS_GET_TRACKING_STOPS_DATA: "bus-tracking-stops-data",

		API_URN_BUSTRACKING_BUS_JOURNEY_GET_DETAILS_PARENT: "student/get-journey-details",
		API_URN_BUSTRACKING_BUS_GET_ATTENDANCE_DETAILS_PARENT: "student/get-attendance-details"
	}

	const config_school_website = {
		API_URN_SCHOOL_WEBSITE_SLIDER_STATUS_ADMIN: "school-webiste-slider-status",
		API_URN_SCHOOL_WEBSITE_SLIDER_TABLE_DATA_ADMIN: "school-website-slider-table-data",
		API_URN_SCHOOL_WEBSITE_OUR_PROGRAM_STATUS_ADMIN: "school-webiste-ourprogram-status",
		API_URN_SCHOOL_WEBSITE_OUR_PROGRAM_TABLE_DATA_ADMIN: "school-website-ourprogram-table-data",
		API_URN_SCHOOL_WEBSITE_OFFER_STATUS_ADMIN: "school-webiste-offer-status",
		API_URN_SCHOOL_WEBSITE_OFFER_TABLE_DATA_ADMIN: "school-website-offer-table-data",
		API_URN_SCHOOL_WEBSITE_ABOUT_CONTENT_ADD_ADMIN: "school-webiste-aboutcontent-add",
		API_URN_SCHOOL_WEBSITE_ABOUT_CONTENT_SHOW_ADMIN: "school-website-aboutcontent-show"
	}

	const config_stats = {
		API_URN_GET_CLASS_STUDENT_STATS: "stats-class-student",
		API_URN_GET_DAYCARE_STUDENT_STATS: "stats-daycare-student",
		API_URN_GET_INSTA_ALERT_STATS: "stats-insta-alert",
		API_URN_GET_EVENTS_STATS: "stats-event",
		API_URN_GET_HOLIDAYS_STATS: "stats-holiday",
		API_URN_GET_VISITORS_STATS: "stats-visitor",
		API_URN_GET_SMS_STATS: "stats-sms",
		API_URN_GET_EMAIL_STATS: "stats-email",
	}

	const config_superadmin = {
		API_URN_FRANCHISE_STORE_SUPERADMIN: "superadmin/franchise-store",
		API_URN_FRANCHISE_DESTROY_SUPERADMIN: "superadmin/franchise-destroy",
		API_URN_FRANCHISE_UPDATE_SUPERADMIN: "superadmin/franchise-update",
		API_URN_FRANCHISE_ADD_SMS_SUPERADMIN: "superadmin/franchise-add-sms",
		API_URN_FRANCHISE_UPDATE_SMS_SUPERADMIN: "superadmin/franchise-update-sms",
		API_URN_FRANCHISE_STORE_SCHOOL_SUPERADMIN: "superadmin/franchise-store-school",
		API_URN_FRANCHISE_DELETE_SCHOOL_SUPERADMIN: "superadmin/franchise-delete-school",
		API_URN_FRANCHISE_SHOW_SUPERADMIN: "superadmin/franchise-show",
		API_URN_FRANCHISE_EDIT_SUPERADMIN: "superadmin/franchise-edit",
		API_URN_FRANCHISE_TABLE_DATA_SUPERADMIN: "superadmin/franchise-table-data",
		API_URN_FRANCHISE_STATUS_SUPERADMIN: "superadmin/franchise-status",
		API_URN_FRANCHISE_VERIFIED_STATUS_SUPERADMIN: "superadmin/franchise-verified-status",
		API_URN_FRANCHISE_EDIT_SCHOOL_SUPERADMIN: "superadmin/franchise-edit-school",
		API_URN_FRANCHISE_SCHOOL_TABLE_DATA_SUPERADMIN: "superadmin/franchise-school-table-data"
	}

	const config_website_pages = {
		API_URN_WEBSITE_PAGE_STORE: "website-page-store",
		API_URN_WEBSITE_PAGE_EDIT: "website-page-edit",
		API_URN_WEBSITE_PAGE_UPDATE: "website-page-update",
		API_URN_WEBSITE_PAGE_TABLE_DATA: "website-page-table-data"
	}

	const config_communication = {
		API_URN_STAFF_COMMUNICATION_TABLE_DATA: "staff/communication-table-data",
		API_URN_COMMUNICATION_TABLE_DATA_ADMIN: "communication-table-data",
		API_URN_COMMUNICATION_SHOW: "communication-show",
		API_URN_COMMUNICATION_TABLE_DATA_PARENT: "parent/communication-table-data",
		API_URN_COMMUNICATION_SHOW_PARENT: "parent/communication-show",
		API_URN_COMMUNICATION_CATEGORY_LIST: "communication-category-list",
		API_URN_COMMUNICATION_SUB_CATEGORY_LIST: "communication-sub-category-list",
		API_URN_COMMUNICATION_GET_CATEGORY_FOLDER: "communication-category-folder"
	}

	const config_social_media = {
		API_URN_SOCIAL_MEDIA_LOGIN: "social-login",
		API_URN_SOCIAL_POST_CATEGORY_TABLE_DATA: "post-category-table-data",
		API_URN_SOCIAL_POST_CATEGORY_STORE: "post-category-store",
		API_URN_SOCIAL_POST_CATEGORY_EDIT: "post-category-edit",
		API_URN_SOCIAL_POST_CATEGORY_DROPDOWN: "post-category-dropdown",
		API_URN_SOCIAL_POST_CATEGORY_UPDATE: "post-category-update",
		API_URN_SOCIAL_POST_CATEGORY_DESTROY: "post-category-destroy",
		API_URN_SOCIAL_POST_HASHTAG_TABLE_DATA: "post-hashtag-table-data",
		API_URN_SOCIAL_POST_HASHTAG_STORE: "post-hashtag-store",
		API_URN_SOCIAL_POST_HASHTAG_EDIT: "post-hashtag-edit",
		API_URN_SOCIAL_POST_HASHTAG_DROPDOWN: "post-hashtag-dropdown",
		API_URN_SOCIAL_POST_HASHTAG_UPDATE: "post-hashtag-update",
		API_URN_SOCIAL_POST_HASHTAG_DESTROY: "post-hashtag-destroy",
		API_URN_SOCIAL_POST_STORE: "post-store",
		API_URN_SOCIAL_POST_TABLE_DATA: "post-table-data",
		API_URN_SOCIAL_POST_EDIT: "post-edit",
		API_URN_SOCIAL_POST_UPDATE: "post-update",
		API_URN_SOCIAL_POST_DESTROY: "post-destroy",
		API_URN_SOCIAL_MEDIA_CHECK_CONNECTION: "connection-status",
		API_URN_SOCIAL_MEDIA_FB_PAGE_DROPDOWN: "page-dropdown",
		API_URN_SOCIAL_MEDIA_SET_FB_PAGE: "set-active-page",
		API_URN_SOCIAL_MEDIA_LOGOUT: "social-logout",
	}
	/***************************** BILLING MODULE ON FRANCHISE AND ADMIN SIDE *****************************/
	const config_billing = {

		/*************************************** ADMIN SIDE **********************************************/

		/***************************** ADMIN SIDE BILLING MODULE VIEW API'S *****************************/
		API_URN_BILLING_ADMIN_VIEW_DASHBOARD_TOTAL_BILL: "billing-total-fee",
		API_URN_BILLING_ADMIN_VIEW_DASHBOARD_RECENT_BILL: "billing-recent",
		API_URN_BILLING_ADMIN_VIEW_DASHBOARD_MONTHLY_REPORT: "billing-monthly-report",
		API_URN_BILLING_ADMIN_VIEW_DASHBOARD_CATEGORY_REPORT: "billing-category-report",

		/***************************** ADMIN SIDE BILLING MODULE CATEGORY API'S *****************************/
		API_URN_BILLING_ADMIN_CATEGORY_ADD: "billing-category-store",
		API_URN_BILLING_ADMIN_CATEGORY_EDIT: "billing-category-edit",
		API_URN_BILLING_ADMIN_CATEGORY_UPDATE: "billing-category-update",
		API_URN_BILLING_ADMIN_CATEGORY_DELETE: "billing-category-destroy",
		API_URN_BILLING_ADMIN_CATEGORY_DELETE_ROW: "billing-category-item-destroy",
		API_URN_BILLING_ADMIN_CATEGORY_LIST: "billing-category-table-data",
		API_URN_BILLING_ADMIN_CATEGORY_DROPDOWN: "billing-category-dropdown",
		API_URN_BILLING_ADMIN_CATEGORY_SUB_CATAGORY_DROPDOWN: "billing-sub-category-dropdown",
		API_URN_BILLING_ADMIN_CATEGORY_CHANGE_STATUS: "billing-category-change-status",

		/***************************** ADMIN SIDE BILLING MODULE REPORT API'S *****************************/
		API_URN_BILLING_ADMIN_REPORT_CATEGORY_WISE: "billing-category-report-table-data",
		API_URN_BILLING_ADMIN_REPORT_CATEGORY_WISE_VIEW: "billing-category-report-view",
		API_URN_BILLING_ADMIN_REPORT_COLLECTED: "billing-collected-report-table-data",
		API_URN_BILLING_ADMIN_REPORT_COLLECTED_EXPORT: "billing-collected-report-export",
		API_URN_BILLING_ADMIN_REPORT_PENDING: "billing-pending-report-table-data",
		API_URN_BILLING_ADMIN_REPORT_PENDING_EXPORT: "billing-pending-report-export",

		/***************************** ADMIN SIDE BILLING MODULE SETTINGS API'S *****************************/
		API_URN_BILLING_ADMIN_SEARCH_STUDENT: "search-student",
		API_URN_BILLING_ADMIN_SETTINGS_ADD_UPDATE: "billing-setting-store",
		API_URN_BILLING_ADMIN_SETTINGS_EDIT: "billing-setting-edit",
		API_URN_BILLING_ADMIN_DELETED_DATA: "billing-deleted-table-data",
		API_URN_BILLING_ADMIN_SETTINGS_DELETE: "billing-setting-signature-destroy",
		API_URN_BILLING_ADMIN_COLLECT_BILL: "billing-collect",
		API_URN_BILLING_ADMIN_CREATE_BILL: "billing-store",
		API_URN_BILLING_ADMIN_GET_INVOICE_NUMBER: "billing-invoice-number",
		API_URN_BILLING_ADMIN_SHOW_BILL: "billing-show",
		API_URN_BILLING_ADMIN_ACTIVITY: "bill-activity",
		API_URN_BILLING_ADMIN_SHOW_BILL_DETAIL: "billing-detail",
		API_URN_BILLING_ADMIN_DESTROY_BILL: "billing-destroy",
		API_URN_BILLING_ADMIN_BILLING_TABLE_DATA: "billing-table-data",
		API_URN_BILLING_ADMIN_BILLING_TABLE_DATA: "billing-table-data",
		API_URN_BILLING_ADMIN_BILLING_TABLE_DATA_EXPORT: "billing-export",
		API_URN_BILLING_ADMIN_EDIT_BILL: "billing-edit",
		API_URN_BILLING_ADMIN_UPDATE_BILL: "billing-update",

		/*************************************** FRANCHISE SIDE **********************************************/
		API_URN_BILLING_FRANCHISE_CATEGORY_ADD: "franchise/billing-category-store",
		API_URN_BILLING_FRANCHISE_CATEGORY_EDIT: "franchise/billing-category-edit",
		API_URN_BILLING_FRANCHISE_CATEGORY_UPDATE: "franchise/billing-category-update",
		API_URN_BILLING_FRANCHISE_CATEGORY_DELETE: "franchise/billing-category-destroy",
		API_URN_BILLING_FRANCHISE_CATEGORY_DELETE_ROW: "franchise/billing-category-item-destroy",
		API_URN_BILLING_FRANCHISE_CATEGORY_LIST: "franchise/billing-category-table-data",
		API_URN_BILLING_FRANCHISE_CATEGORY_DROPDOWN: "franchise/billing-category-dropdown",
		API_URN_BILLING_FRANCHISE_CATEGORY_SUB_CATAGORY_DROPDOWN: "franchise/billing-sub-category-dropdown",
		API_URN_BILLING_FRANCHISE_CATEGORY_CHANGE_STATUS: "franchise/billing-category-change-status",
		API_URN_BILLING_FRANCHISE_BILLING_EXPORT: "franchise/billing-export",

		/*************************************** PARENTS SIDE **********************************************/
		API_URN_BILLING_PARENTS_SIDE_BILLING_TABLE_DATA: "parent/billing-table-data",
		API_URN_BILLING_PARENTS_SIDE_BILLING_SHOW: "parent/billing-show",

	}
	const exam_management = {
		//Category
		API_URN_EXAM_MANAGEMENT_CATEGORY_ADD: "exam-management-category-store",
		API_URN_EXAM_MANAGEMENT_CATEGORY_EDIT: "exam-management-category-edit",
		API_URN_EXAM_MANAGEMENT_CATEGORY_UPDATE: "exam-management-category-update",
		API_URN_EXAM_MANAGEMENT_CATEGORY_DELETE: "exam-management-category-destroy",
		API_URN_EXAM_MANAGEMENT_CATEGORY_LIST: "exam-management-category-table-data",
		API_URN_EXAM_MANAGEMENT_CATEGORY_DROPDOWN: "exam-management-category-dropdown",

		//TimeTable
		API_URN_EXAM_MANAGEMENT_TIMETABLE_ADD: "exam-management-timetable-store",
		API_URN_EXAM_MANAGEMENT_TIMETABLE_SHOW: "exam-management-timetable-show",
		API_URN_EXAM_MANAGEMENT_TIMETABLE_EDIT: "exam-management-timetable-edit",
		API_URN_EXAM_MANAGEMENT_TIMETABLE_UPDATE: "exam-management-timetable-store",
		API_URN_EXAM_MANAGEMENT_TIMETABLE_LIST: "exam-management-timetable-table-data",
		API_URN_EXAM_MANAGEMENT_TIMETABLE_DELETE: "exam-management-timetable-destroy",
		API_URN_EXAM_MANAGEMENT_TIMETABLE_DROPDOWN: "exam-management-timetable-dropdown",

		//Template
		API_URN_EXAM_MANAGEMENT_TEMPLATE_ADD: "exam-management-template-store",
		API_URN_EXAM_MANAGEMENT_TEMPLATE_SHOW: "exam-management-template-show",
		API_URN_EXAM_MANAGEMENT_TEMPLATE_EDIT: "exam-management-template-edit",
		API_URN_EXAM_MANAGEMENT_TEMPLATE_UPDATE: "exam-management-template-update",
		API_URN_EXAM_MANAGEMENT_TEMPLATE_DELETE: "exam-management-template-destroy",
		API_URN_EXAM_MANAGEMENT_TEMPLATE_LIST: "exam-management-template-table-data",
		API_URN_EXAM_MANAGEMENT_TEMPLATE_DROPDOWN: "exam-management-template-dropdown",

		//HallTicket
		API_URN_EXAM_MANAGEMENT_HALLTICKET_ADD: "exam-management-hallticket-store",
		API_URN_EXAM_MANAGEMENT_HALLTICKET_SHOW: "exam-management-hallticket-show",
		API_URN_EXAM_MANAGEMENT_HALLTICKET_EDIT: "exam-management-hallticket-edit",
		API_URN_EXAM_MANAGEMENT_HALLTICKET_UPDATE: "exam-management-hallticket-update",
		API_URN_EXAM_MANAGEMENT_HALLTICKET_DELETE: "exam-management-hallticket-destroy",
		API_URN_EXAM_MANAGEMENT_HALLTICKET_LIST: "exam-management-hallticket-table-data",
		API_URN_EXAM_MANAGEMENT_HALLTICKET_INSTALLMENT_DROPDOWN: "exam-management-hallticket-installment-dropdown",
		API_URN_EXAM_MANAGEMENT_HALLTICKET_STUDENT_LIST: "exam-management-hallticket-student-table-data",
		API_URN_EXAM_MANAGEMENT_HALLTICKET_PRINT: "exam-management-hallticket-print",
		API_URN_EXAM_MANAGEMENT_HALLTICKET_SETTING_ADD: "exam-management-hallticket-setting-add",
		API_URN_EXAM_MANAGEMENT_HALLTICKET_SETTING_SHOW: "exam-management-hallticket-setting-get",
		API_URN_EXAM_MANAGEMENT_HALLTICKET_SETTING_DELETE: "exam-management-hallticket-setting-delete",

		// Parents side
		API_URN_EXAM_MANAGEMENT_LIST: "parent/exam-management-hallticket-table-data",
		API_URN_EXAM_MANAGEMENT_HALL_TICKET_GENERATE: "parent/exam-management-hallticket-generate",
	}
	const gatepass = {
		//SETTINGS
		API_URN_GATE_PASS_SETTINGS_ADD_UPDATE_STORE: "gatepass-setting-store",
		API_URN_GATE_PASS_SETTINGS_EDIT: "gatepass-setting-edit",

		//ISSUED GATE PASS
		API_URN_GATE_PASS_ISSUED_GATE_PASS_ADD: "gatepass-store",
		API_URN_GATE_PASS_ISSUED_GATE_PASS_EDIT: "gatepass-edit",
		API_URN_GATE_PASS_ISSUED_GATE_PASS_GET_STUDENT_LIST: "gatepass-student-data",
		API_URN_GATE_PASS_ISSUED_GATE_PASS_SHOW: "gatepass-show",
		API_URN_GATE_PASS_ISSUED_GATE_PASS_UPDATE: "gatepass-update",
		API_URN_GATE_PASS_ISSUED_GATE_PASS_DELETE: "gatepass-destroy",
		API_URN_GATE_PASS_ISSUED_GATE_PASS_LIST: "gatepass-table-data",
		API_URN_GATE_PASS_ISSUED_GATE_PASS_EXPORT: "gatepass-export",
		API_URN_GATE_PASS_ISSUED_GATE_PASS_APPROVE: "gatepass-status-update",
		API_URN_GATE_PASS_ISSUED_GATE_PASS_MARKOUT_CHECK: "gatepass-markout",
		API_URN_GATE_PASS_BULK_APPROVE: "gatepass-bulk-status-update",

		//Parent Side
		API_URN_GATE_PASS_PARENT_SIDE_ADD: "parent/gatepass-store",
		API_URN_GATE_PASS_PARENT_SIDE_EDIT: "parent/gatepass-edit",
		API_URN_GATE_PASS_PARENT_SIDE_SHOW: "parent/gatepass-show",
		API_URN_GATE_PASS_PARENT_SIDE_UPDATE: "parent/gatepass-update",
		API_URN_GATE_PASS_PARENT_SIDE_DELETE: "parent/gatepass-destroy",
		API_URN_GATE_PASS_PARENT_SIDE_LIST: "parent/gatepass-table-data",

	}

	const library = {
		// DASHBOARD
		API_URN_LIBRARY_DASHBOARD_ADMIN: "library-dashboard",

		// RACKS
		API_URN_GET_LIBRARY_RACKS_ADMIN: "library-racks-list",
		API_URN_ADD_LIBRARY_RACK_ADMIN: "library-rack",
		API_URN_EDIT_LIBRARY_RACK_ADMIN: "library-rack",
		API_URN_UPDATE_LIBRARY_RACK_ADMIN: "library-rack",
		API_URN_DELETE_LIBRARY_RACK_ADMIN: "library-rack",
		API_URN_GET_LIBRARY_RACKS_STATS_ADMIN: "library-rack-stats",
		API_URN_GET_LIBRARY_RACKS_DROPDOWN_ADMIN: "library-rack-dropdown",

		// SECTIONS
		API_URN_GET_LIBRARY_SECTIONS_ADMIN: "library-sections-list",
		API_URN_GET_LIBRARY_SECTIONS_DROPDOWN_ADMIN: "library-section-dropdown",
		API_URN_ADD_LIBRARY_SECTION_ADMIN: "library-section",
		API_URN_EDIT_LIBRARY_SECTION_ADMIN: "library-section",
		API_URN_UPDATE_LIBRARY_SECTION_ADMIN: "library-section",
		API_URN_DELETE_LIBRARY_SECTION_ADMIN: "library-section",

		// FLOORS
		API_URN_GET_LIBRARY_FLOORS_ADMIN: "library-floors-list",
		API_URN_GET_LIBRARY_FLOORS_DROPDOWN_ADMIN: "library-floor-dropdown",
		API_URN_ADD_LIBRARY_FLOOR_ADMIN: "library-floor",
		API_URN_EDIT_LIBRARY_FLOOR_ADMIN: "library-floor",
		API_URN_UPDATE_LIBRARY_FLOOR_ADMIN: "library-floor",
		API_URN_DELETE_LIBRARY_FLOOR_ADMIN: "library-floor",

		// SHELVES
		API_URN_GET_LIBRARY_SHELVES_ADMIN: "library-shelves-list",
		API_URN_GET_LIBRARY_SHELVES_DROPDOWN_ADMIN: "library-shelf-dropdown",
		API_URN_ADD_LIBRARY_SHELF_ADMIN: "library-shelf",
		API_URN_EDIT_LIBRARY_SHELF_ADMIN: "library-shelf",
		API_URN_UPDATE_LIBRARY_SHELF_ADMIN: "library-shelf",
		API_URN_DELETE_LIBRARY_SHELF_ADMIN: "library-shelf",

		// LOCATIONS
		API_URN_GET_LIBRARY_LOCATIONS_ADMIN: "library-locations-list",
		API_URN_GET_LIBRARY_LOCATIONS_DROPDOWN_ADMIN: "library-location-dropdown",
		API_URN_ADD_LIBRARY_LOCATION_ADMIN: "library-location",
		API_URN_EDIT_LIBRARY_LOCATION_ADMIN: "library-location",
		API_URN_UPDATE_LIBRARY_LOCATION_ADMIN: "library-location",
		API_URN_DELETE_LIBRARY_LOCATION_ADMIN: "library-location",

		// SPACE TREE
		API_URN_GET_LIBRARY_SPACE_TREE_ADMIN: "library-space-tree",

		// CATEGORIES
		API_URN_GET_LIBRARY_CATEGORIES_ADMIN: "library-categories-list",
		API_URN_ADD_LIBRARY_CATEGORY_ADMIN: "library-category",
		API_URN_EDIT_LIBRARY_CATEGORY_ADMIN: "library-category",
		API_URN_UPDATE_LIBRARY_CATEGORY_ADMIN: "library-category",
		API_URN_DELETE_LIBRARY_CATEGORY_ADMIN: "library-category",
		API_URN_GET_LIBRARY_CATEGORIES_DROPDOWN_ADMIN: "library-category-dropdown",
		// BOOK
		API_URN_ADD_LIBRARY_BOOK_ADMIN: "library-book",
		API_URN_GET_LIBRARY_BOOKS_ADMIN: "library-book-list",
		API_URN_EDIT_LIBRARY_BOOK_ADMIN: "library-book",
		API_URN_UPDATE_LIBRARY_BOOK_ADMIN: "library-book",
		API_URN_DELETE_LIBRARY_BOOK_ADMIN: "library-book",
		API_URN_GET_LIBRARY_BOOKS_DROPDOWN_ADMIN: "library-book-dropdown",
		API_URN_GET_LIBRARY_BOOK_ISSUE_HISTORY_ADMIN: "library-book-issue-history",
		API_URN_GET_LIBRARY_BOOK_ACTIVITY_LOG_ADMIN: "library-book-activity-log",
		API_URN_GET_LIBRARY_BOOK_BARCODES_ADMIN: "library-book-barcodes",
		API_URN_IMPORT_LIBRARY_BOOK_ADMIN: "library-book-import",

		// BOOKS COPIES
		API_URN_ADD_LIBRARY_BOOK_COPIES_ADMIN: "library-book-copies",
		API_URN_GET_LIBRARY_BOOK_COPIES_ADMIN: "library-book-copies-list",
		API_URN_EDIT_LIBRARY_BOOK_COPIES_ADMIN: "library-book-copies",
		API_URN_UPDATE_LIBRARY_BOOK_COPIES_ADMIN: "library-book-copies",
		API_URN_DELETE_LIBRARY_BOOK_COPIES_ADMIN: "library-book-copies",
		API_URN_MOVE_LIBRARY_BOOK_COPIES_ADMIN: "library-book-copies-move",

		// ISSUE / RETURN
		API_URN_ISSUE_LIBRARY_BOOK_ADMIN: "library-book-issue",
		API_URN_GET_LIBRARY_ISSUE_LIST_ADMIN: "library-issue-list",
		API_URN_RETURN_LIBRARY_BOOK_ADMIN: "library-book-return",
		API_URN_GET_STUDENT_SEARCH_LIBRARY_ADMIN: "library-student-search",
		API_URN_GET_BOOK_SEARCH_LIBRARY_ADMIN: "library-copy-search",
		API_URN_GET_ISSUED_COPY_DETAILS_LIBRARY_ADMIN: "library-issued-copy-details",
		API_URN_GET_LIBRARY_BOOK_ISSUE_DETAIL_ADMIN: "library-book-issue-detail",
		API_URN_GET_LIBRARY_ISSUE_BOOK_SEARCH_ADMIN: "library-issue-book-search",
		API_URN_GET_LIBRARY_ISSUE_BOOK_COPIES_ADMIN: "library-issue-book-copies",
		API_URN_GET_LIBRARY_ISSUE_COPY_SEARCH_ADMIN: "library-issue-copy-search",
		API_URN_GET_LIBRARY_BOOK_RETURN_DETAIL_ADMIN: "library-book-return-detail",

		// CONFIGURATION
		API_URN_LIBRARY_CONFIG_ADMIN: "library-config",
		API_URN_LIBRARY_CONFIG_UPDATE_ADMIN: "library-config",

		// CIRCULATION RULES
		API_URN_EDIT_LIBRARY_CIRCULATION_RULES_ADMIN: "library-circulation-rules",
		API_URN_UPDATE_LIBRARY_CIRCULATION_RULES_ADMIN: "library-circulation-rules",

		// FINE POLICY
		API_URN_EDIT_LIBRARY_FINE_POLICY_ADMIN: "library-fine-policy",
		API_URN_UPDATE_LIBRARY_FINE_POLICY_ADMIN: "library-fine-policy",

		// MASTERS
		API_URN_GET_LIBRARY_MASTERS_ADMIN: "library-masters-list",
		API_URN_GET_LIBRARY_MASTERS_DROPDOWN_ADMIN: "library-master-dropdown",
		API_URN_ADD_LIBRARY_MASTER_ADMIN: "library-master",
		API_URN_EDIT_LIBRARY_MASTER_ADMIN: "library-master",
		API_URN_UPDATE_LIBRARY_MASTER_ADMIN: "library-master",
		API_URN_DELETE_LIBRARY_MASTER_ADMIN: "library-master",

		// BILLING
		API_URN_GET_LIBRARY_BILLING_LEDGER_LIST_ADMIN: "library-billing-ledger-list",
		API_URN_GET_LIBRARY_BILLING_LEDGER_STATS_ADMIN: "library-billing-ledger-stats",
		API_URN_GENERATE_LIBRARY_BILL_ADMIN: "library-billing-generate-bill",

		// ACTIVITY LOG
		API_URN_GET_LIBRARY_ACTIVITY_LOG_LIST_ADMIN: "library-activity-log-list",
		API_URN_GET_LIBRARY_ACTIVITY_LOG_STATS_ADMIN: "library-activity-log-stats",
		API_URN_GET_LIBRARY_ACTIVITY_LOG_USERS_ADMIN: "library-activity-log-users"
	};
	const config_zoho_desk = {
		API_URN_ZOHO_DESK_TICKET_TABLE_DATA: "zoho-desk-ticket-table-data",
		API_URN_ZOHO_DESK_TICKET_SHOW: "zoho-desk-ticket-show",
		API_URN_ZOHO_DESK_TICKET_FORM: "zoho-desk-ticket-form",
		API_URN_ZOHO_DESK_TICKET_STORE: "zoho-desk-ticket-store",
		API_URN_ZOHO_DESK_TICKET_COMMENT_STORE: "zoho-desk-ticket-comment-store",
		API_URN_HELP_DESK_ASK: "help-desk-ask"
	};
	const config_house_management = {
		// SETTINGS
		API_URN_HOUSE_SETTING_SHOW: "house-setting-show",
		API_URN_HOUSE_SETTING_UPDATE: "house-setting-update",
		API_URN_HOUSE_CLASS_DROPDOWN: "house-class-dropdown",
		API_URN_HOUSE_BLOCK_DROPDOWN: "house-block-dropdown",
		API_URN_HOUSE_CATEGORY_DROPDOWN: "house-category-dropdown",
		API_URN_HOUSE_EVENT_DROPDOWN: "house-event-dropdown",

		// WHO IS WHO (ACCESS AND ROLE RIGHTS)
		API_URN_HOUSE_ACCESS_SHOW: "house-access-show",
		API_URN_HOUSE_ROLE_RIGHT_LIST: "house-role-right-list",
		API_URN_HOUSE_ROLE_RIGHT_UPDATE: "house-role-right-update",

		// HOUSES
		API_URN_HOUSE_LIST: "house-list",
		API_URN_HOUSE_DROPDOWN: "house-dropdown",
		API_URN_HOUSE_STORE: "house-store",
		API_URN_HOUSE_UPDATE: "house-update",
		API_URN_HOUSE_IN_CHARGE_UPDATE: "house-in-charge-update",
		API_URN_HOUSE_DESTROY: "house-destroy",

		// STUDENTS AND HOUSE ASSIGNMENT
		API_URN_HOUSE_STUDENT_TABLE_DATA: "house-student-table-data",
		API_URN_HOUSE_STUDENT_COUNT: "house-student-count",
		API_URN_HOUSE_STUDENT_STRENGTH_LIST: "house-student-strength-list",
		API_URN_HOUSE_STUDENT_SHOW: "house-student-show",
		API_URN_HOUSE_STUDENT_ASSIGN: "house-student-assign",
		API_URN_HOUSE_STUDENT_AUTO_ASSIGN: "house-student-auto-assign",
		API_URN_HOUSE_STUDENT_UNASSIGN: "house-student-unassign",

		// BULK UPLOAD
		API_URN_HOUSE_STUDENT_IMPORT_TEMPLATE: "house-student-import-template",
		API_URN_HOUSE_STUDENT_IMPORT: "house-student-import",

		// EVENTS, SCORING PARAMETERS AND JUDGES
		API_URN_HOUSE_EVENT_TABLE_DATA: "house-event-table-data",
		API_URN_HOUSE_EVENT_COUNT: "house-event-count",
		API_URN_HOUSE_EVENT_ACTIVE_LIST: "house-event-active-list",
		API_URN_HOUSE_EVENT_CALENDAR_LIST: "house-event-calendar-list",
		API_URN_HOUSE_EVENT_UPCOMING_LIST: "house-event-upcoming-list",
		API_URN_HOUSE_EVENT_STORE: "house-event-store",
		API_URN_HOUSE_EVENT_SHOW: "house-event-show",
		API_URN_HOUSE_EVENT_UPDATE: "house-event-update",
		API_URN_HOUSE_EVENT_LOGISTICS_UPDATE: "house-event-logistics-update",
		API_URN_HOUSE_EVENT_CIRCULAR_STORE: "house-event-circular-store",
		API_URN_HOUSE_EVENT_CIRCULAR_DESTROY: "house-event-circular-destroy",
		API_URN_HOUSE_EVENT_ATTACHMENT_STORE: "house-event-attachment-store",
		API_URN_HOUSE_EVENT_ATTACHMENT_DESTROY: "house-event-attachment-destroy",
		API_URN_HOUSE_EVENT_DESTROY: "house-event-destroy",
		API_URN_HOUSE_EVENT_RUBRIC_UPDATE: "house-event-rubric-update",

		// EVENT IN-CHARGE AND STATUS
		API_URN_HOUSE_EVENT_CHANGE_STATUS: "house-event-change-status",

		// PARTICIPANTS
		API_URN_HOUSE_EVENT_PARTICIPANT_LIST: "house-event-participant-list",
		API_URN_HOUSE_EVENT_ELIGIBLE_STUDENT_TABLE_DATA: "house-event-eligible-student-table-data",
		API_URN_HOUSE_EVENT_PARTICIPANT_UPDATE: "house-event-participant-update",
		API_URN_HOUSE_EVENT_INTEREST_LIST: "house-event-interest-list",

		// JUDGING
		API_URN_HOUSE_EVENT_CODE_GENERATE: "house-event-code-generate",
		API_URN_HOUSE_JUDGE_EVENT_LIST: "house-judge-event-list",
		API_URN_HOUSE_JUDGE_SCORE_SHOW: "house-judge-score-show",
		API_URN_HOUSE_JUDGE_SCORE_STORE: "house-judge-score-store",
		API_URN_HOUSE_EVENT_JUDGING_SHOW: "house-event-judging-show",

		// RESULTS
		API_URN_HOUSE_EVENT_RESULT_DECLARE: "house-event-result-declare",
		API_URN_HOUSE_EVENT_RESULT_CORRECT: "house-event-result-correct",

		// LEADERBOARD AND DASHBOARD
		API_URN_HOUSE_LEADERBOARD_LIST: "house-leaderboard-list",
		API_URN_HOUSE_RESULT_TABLE_DATA: "house-result-table-data",
		API_URN_HOUSE_TOP_PERFORMER_TABLE_DATA: "house-top-performer-table-data",
		API_URN_HOUSE_DASHBOARD_SHOW: "house-dashboard-show",
		API_URN_HOUSE_DASHBOARD_UPDATE_LIST: "house-dashboard-update-list",

		// REPORTS
		API_URN_HOUSE_PARTICIPATION_INSIGHT_SHOW: "house-participation-insight-show",
		API_URN_HOUSE_IN_CHARGE_REPORT_LIST: "house-in-charge-report-list",
		API_URN_HOUSE_REGISTER_LIST: "house-register-list",
		API_URN_HOUSE_PARTICIPATION_OVERVIEW_LIST: "house-participation-overview-list",

		// MESSAGES
		API_URN_HOUSE_ANNOUNCEMENT_TABLE_DATA: "house-announcement-table-data",
		API_URN_HOUSE_ANNOUNCEMENT_STORE: "house-announcement-store",
		API_URN_HOUSE_EVENT_MESSAGE_TABLE_DATA: "house-event-message-table-data",
		API_URN_HOUSE_EVENT_MESSAGE_STORE: "house-event-message-store",

		// PARENT SCREEN (STUDENT LOGIN)
		API_URN_STUDENT_HOUSE_SHOW: "student/house-show",
		API_URN_STUDENT_HOUSE_EVENT_INTEREST_STORE: "student/house-event-interest-store",
		API_URN_STUDENT_HOUSE_EVENT_INTEREST_DESTROY: "student/house-event-interest-destroy",
		API_URN_STUDENT_HOUSE_EVENT_SHOW: "student/house-event-show"
	};
	const config_support_desk = {
		// Support Desk — franchise seats (HQ)
		API_URN_SUPPORT_DESK_CONTEXT_FRANCHISE: "franchise/support-desk-context",
		API_URN_SUPPORT_DESK_DASHBOARD_FRANCHISE: "franchise/support-desk-dashboard",
		API_URN_SUPPORT_DESK_TICKET_TABLE_DATA_FRANCHISE: "franchise/support-desk-ticket-table-data",
		API_URN_SUPPORT_DESK_TICKET_VIEW_COUNTS_FRANCHISE: "franchise/support-desk-ticket-view-counts",
		API_URN_SUPPORT_DESK_RAISE_FORM_FRANCHISE: "franchise/support-desk-raise-form",
		API_URN_SUPPORT_DESK_STUDENT_DROPDOWN_FRANCHISE: "franchise/support-desk-student-dropdown",
		API_URN_SUPPORT_DESK_TICKET_STORE_FRANCHISE: "franchise/support-desk-ticket-store",
		API_URN_SUPPORT_DESK_TICKET_SHOW_FRANCHISE: "franchise/support-desk-ticket-show",
		API_URN_SUPPORT_DESK_TICKET_ENTRY_STORE_FRANCHISE: "franchise/support-desk-ticket-entry-store",
		API_URN_SUPPORT_DESK_TICKET_ASSIGN_FRANCHISE: "franchise/support-desk-ticket-assign",
		API_URN_SUPPORT_DESK_TICKET_PRIORITY_UPDATE_FRANCHISE: "franchise/support-desk-ticket-priority-update",
		API_URN_SUPPORT_DESK_TICKET_START_FRANCHISE: "franchise/support-desk-ticket-start",
		API_URN_SUPPORT_DESK_TICKET_WAIT_FRANCHISE: "franchise/support-desk-ticket-wait",
		API_URN_SUPPORT_DESK_TICKET_RESOLVE_FRANCHISE: "franchise/support-desk-ticket-resolve",
		API_URN_SUPPORT_DESK_TICKET_CONFIRM_FRANCHISE: "franchise/support-desk-ticket-confirm",
		API_URN_SUPPORT_DESK_TICKET_REOPEN_FRANCHISE: "franchise/support-desk-ticket-reopen",
		API_URN_SUPPORT_DESK_TICKET_CANCEL_FRANCHISE: "franchise/support-desk-ticket-cancel",
		API_URN_SUPPORT_DESK_ACTIVITY_TABLE_DATA_FRANCHISE: "franchise/support-desk-activity-table-data",
		API_URN_SUPPORT_DESK_ACTIVITY_EXPORT_FRANCHISE: "franchise/support-desk-activity-export",
		API_URN_SUPPORT_DESK_NOTIFICATION_LIST_FRANCHISE: "franchise/support-desk-notification-list",
		API_URN_SUPPORT_DESK_NOTIFICATION_READ_FRANCHISE: "franchise/support-desk-notification-read",
		API_URN_SUPPORT_DESK_NOTIFICATION_READ_ALL_FRANCHISE: "franchise/support-desk-notification-read-all",
		API_URN_SUPPORT_DESK_TICKET_TEAM_UPDATE_FRANCHISE: "franchise/support-desk-ticket-team-update",
		API_URN_SUPPORT_DESK_REPORT_FRANCHISE: "franchise/support-desk-report",
		API_URN_SUPPORT_DESK_REPORT_EXPORT_FRANCHISE: "franchise/support-desk-report-export",
		API_URN_SUPPORT_DESK_CATEGORY_LIST_FRANCHISE: "franchise/support-desk-category-list",
		API_URN_SUPPORT_DESK_CATEGORY_TABLE_DATA_FRANCHISE: "franchise/support-desk-category-table-data",
		API_URN_SUPPORT_DESK_CATEGORY_SHOW_FRANCHISE: "franchise/support-desk-category-show",
		API_URN_SUPPORT_DESK_CATEGORY_STORE_FRANCHISE: "franchise/support-desk-category-store",
		API_URN_SUPPORT_DESK_CATEGORY_UPDATE_FRANCHISE: "franchise/support-desk-category-update",
		API_URN_SUPPORT_DESK_CATEGORY_CHANGE_STATUS_FRANCHISE: "franchise/support-desk-category-change-status",
		API_URN_SUPPORT_DESK_CATEGORY_DESTROY_FRANCHISE: "franchise/support-desk-category-destroy",
		API_URN_SUPPORT_DESK_CATEGORY_TEAM_UPDATE_FRANCHISE: "franchise/support-desk-category-team-update",
		API_URN_SUPPORT_DESK_HQ_USER_DROPDOWN_FRANCHISE: "franchise/support-desk-hq-user-dropdown",
		API_URN_SUPPORT_DESK_TEAM_LIST_FRANCHISE: "franchise/support-desk-team-list",
		API_URN_SUPPORT_DESK_TEAM_TABLE_DATA_FRANCHISE: "franchise/support-desk-team-table-data",
		API_URN_SUPPORT_DESK_TEAM_SHOW_FRANCHISE: "franchise/support-desk-team-show",
		API_URN_SUPPORT_DESK_TEAM_STORE_FRANCHISE: "franchise/support-desk-team-store",
		API_URN_SUPPORT_DESK_TEAM_UPDATE_FRANCHISE: "franchise/support-desk-team-update",
		API_URN_SUPPORT_DESK_TEAM_DESTROY_FRANCHISE: "franchise/support-desk-team-destroy",
		API_URN_SUPPORT_DESK_TEAM_MEMBER_STORE_FRANCHISE: "franchise/support-desk-team-member-store",
		API_URN_SUPPORT_DESK_TEAM_MEMBER_DESTROY_FRANCHISE: "franchise/support-desk-team-member-destroy",
		API_URN_SUPPORT_DESK_TEAM_LEAD_UPDATE_FRANCHISE: "franchise/support-desk-team-lead-update",
		API_URN_SUPPORT_DESK_TEAM_ASSIGN_MODE_UPDATE_FRANCHISE: "franchise/support-desk-team-assign-mode-update",
		API_URN_SUPPORT_DESK_TICKET_HAND_BACK_FRANCHISE: "franchise/support-desk-ticket-hand-back",
		API_URN_SUPPORT_DESK_SAVED_REPLY_DROPDOWN_FRANCHISE: "franchise/support-desk-saved-reply-dropdown",
		API_URN_SUPPORT_DESK_SAVED_REPLY_LIST_FRANCHISE: "franchise/support-desk-saved-reply-list",
		API_URN_SUPPORT_DESK_SAVED_REPLY_STORE_FRANCHISE: "franchise/support-desk-saved-reply-store",
		API_URN_SUPPORT_DESK_SAVED_REPLY_UPDATE_FRANCHISE: "franchise/support-desk-saved-reply-update",
		API_URN_SUPPORT_DESK_SAVED_REPLY_DESTROY_FRANCHISE: "franchise/support-desk-saved-reply-destroy",

		// Support Desk — branch seats (school admin / staff)
		API_URN_SUPPORT_DESK_CONTEXT_ADMIN: "support-desk-context",
		API_URN_SUPPORT_DESK_DASHBOARD_ADMIN: "support-desk-dashboard",
		API_URN_SUPPORT_DESK_TICKET_TABLE_DATA_ADMIN: "support-desk-ticket-table-data",
		API_URN_SUPPORT_DESK_TICKET_VIEW_COUNTS_ADMIN: "support-desk-ticket-view-counts",
		API_URN_SUPPORT_DESK_RAISE_FORM_ADMIN: "support-desk-raise-form",
		API_URN_SUPPORT_DESK_STUDENT_DROPDOWN_ADMIN: "support-desk-student-dropdown",
		API_URN_SUPPORT_DESK_TICKET_STORE_ADMIN: "support-desk-ticket-store",
		API_URN_SUPPORT_DESK_TICKET_SHOW_ADMIN: "support-desk-ticket-show",
		API_URN_SUPPORT_DESK_TICKET_ENTRY_STORE_ADMIN: "support-desk-ticket-entry-store",
		API_URN_SUPPORT_DESK_TICKET_ASSIGN_ADMIN: "support-desk-ticket-assign",
		API_URN_SUPPORT_DESK_TICKET_PRIORITY_UPDATE_ADMIN: "support-desk-ticket-priority-update",
		API_URN_SUPPORT_DESK_TICKET_START_ADMIN: "support-desk-ticket-start",
		API_URN_SUPPORT_DESK_TICKET_WAIT_ADMIN: "support-desk-ticket-wait",
		API_URN_SUPPORT_DESK_TICKET_RESOLVE_ADMIN: "support-desk-ticket-resolve",
		API_URN_SUPPORT_DESK_TICKET_CONFIRM_ADMIN: "support-desk-ticket-confirm",
		API_URN_SUPPORT_DESK_TICKET_REOPEN_ADMIN: "support-desk-ticket-reopen",
		API_URN_SUPPORT_DESK_TICKET_CANCEL_ADMIN: "support-desk-ticket-cancel",
		API_URN_SUPPORT_DESK_ACTIVITY_TABLE_DATA_ADMIN: "support-desk-activity-table-data",
		API_URN_SUPPORT_DESK_ACTIVITY_EXPORT_ADMIN: "support-desk-activity-export",
		API_URN_SUPPORT_DESK_NOTIFICATION_LIST_ADMIN: "support-desk-notification-list",
		API_URN_SUPPORT_DESK_NOTIFICATION_READ_ADMIN: "support-desk-notification-read",
		API_URN_SUPPORT_DESK_NOTIFICATION_READ_ALL_ADMIN: "support-desk-notification-read-all",
		API_URN_SUPPORT_DESK_TICKET_ESCALATE_ADMIN: "support-desk-ticket-escalate",
		API_URN_SUPPORT_DESK_SAVED_REPLY_DROPDOWN_ADMIN: "support-desk-saved-reply-dropdown",
		// Support Desk — branch teams (Configuration › Teams on the branch side)
		API_URN_SUPPORT_DESK_BRANCH_USER_DROPDOWN_ADMIN: "support-desk-branch-user-dropdown",
		API_URN_SUPPORT_DESK_CATEGORY_LIST_ADMIN: "support-desk-category-list",
		API_URN_SUPPORT_DESK_CATEGORY_TEAM_UPDATE_ADMIN: "support-desk-category-team-update",
		API_URN_SUPPORT_DESK_TEAM_LIST_ADMIN: "support-desk-team-list",
		API_URN_SUPPORT_DESK_TEAM_TABLE_DATA_ADMIN: "support-desk-team-table-data",
		API_URN_SUPPORT_DESK_TEAM_SHOW_ADMIN: "support-desk-team-show",
		API_URN_SUPPORT_DESK_TEAM_STORE_ADMIN: "support-desk-team-store",
		API_URN_SUPPORT_DESK_TEAM_UPDATE_ADMIN: "support-desk-team-update",
		API_URN_SUPPORT_DESK_TEAM_DESTROY_ADMIN: "support-desk-team-destroy",
		API_URN_SUPPORT_DESK_TEAM_MEMBER_STORE_ADMIN: "support-desk-team-member-store",
		API_URN_SUPPORT_DESK_TEAM_MEMBER_DESTROY_ADMIN: "support-desk-team-member-destroy",
		API_URN_SUPPORT_DESK_TEAM_LEAD_UPDATE_ADMIN: "support-desk-team-lead-update",
		API_URN_SUPPORT_DESK_TEAM_ASSIGN_MODE_UPDATE_ADMIN: "support-desk-team-assign-mode-update",

		// Support Desk — parent app (sb_student): a parent's own tickets
		API_URN_SUPPORT_DESK_CONTEXT_STUDENT: "student/support-desk-context",
		API_URN_SUPPORT_DESK_TICKET_TABLE_DATA_STUDENT: "student/support-desk-ticket-table-data",
		API_URN_SUPPORT_DESK_RAISE_FORM_STUDENT: "student/support-desk-raise-form",
		API_URN_SUPPORT_DESK_TICKET_STORE_STUDENT: "student/support-desk-ticket-store",
		API_URN_SUPPORT_DESK_TICKET_SHOW_STUDENT: "student/support-desk-ticket-show",
		API_URN_SUPPORT_DESK_TICKET_ENTRY_STORE_STUDENT: "student/support-desk-ticket-entry-store",
		API_URN_SUPPORT_DESK_TICKET_CONFIRM_STUDENT: "student/support-desk-ticket-confirm",
		API_URN_SUPPORT_DESK_TICKET_REOPEN_STUDENT: "student/support-desk-ticket-reopen",
		API_URN_SUPPORT_DESK_TICKET_CANCEL_STUDENT: "student/support-desk-ticket-cancel",
		API_URN_SUPPORT_DESK_TICKET_RATE_STUDENT: "student/support-desk-ticket-rate"
	};
	const config_hostel_management = {
		// ADMIN - CORE (ROLE SWITCHER AND META)
		API_URN_HOSTEL_MY_ROLES: "hostel-my-roles",
		API_URN_HOSTEL_META: "hostel-meta",
		API_URN_HOSTEL_ROUTE_MAP: "hostel-route-map",

		// ADMIN - SETTINGS
		API_URN_HOSTEL_SETTINGS_SHOW: "hostel-settings-show",
		API_URN_HOSTEL_SETTINGS_UPDATE: "hostel-settings-update",
		API_URN_HOSTEL_SETTINGS_RESET: "hostel-settings-reset",
		API_URN_HOSTEL_BRANCH_MODE_LIST: "hostel-branch-mode-list",

		// ADMIN - LEAVE TYPES
		API_URN_HOSTEL_LEAVE_TYPE_LIST: "hostel-leave-type-list",
		API_URN_HOSTEL_LEAVE_TYPE_STORE: "hostel-leave-type-store",
		API_URN_HOSTEL_LEAVE_TYPE_CHANGE_STATUS: "hostel-leave-type-change-status",
		API_URN_HOSTEL_LEAVE_TYPE_DESTROY: "hostel-leave-type-destroy",

		// ADMIN - ROLL CALL SESSIONS
		API_URN_HOSTEL_ROLLCALL_SESSION_LIST: "hostel-rollcall-session-list",
		API_URN_HOSTEL_ROLLCALL_SESSION_STORE: "hostel-rollcall-session-store",
		API_URN_HOSTEL_ROLLCALL_SESSION_CHANGE_STATUS: "hostel-rollcall-session-change-status",
		API_URN_HOSTEL_ROLLCALL_SESSION_DESTROY: "hostel-rollcall-session-destroy",

		// ADMIN - MASTERS - ROOM TYPES
		API_URN_HOSTEL_ROOM_TYPE_TABLE_DATA: "hostel-room-type-table-data",
		API_URN_HOSTEL_ROOM_TYPE_SHOW: "hostel-room-type-show",
		API_URN_HOSTEL_ROOM_TYPE_DROPDOWN: "hostel-room-type-dropdown",
		API_URN_HOSTEL_ROOM_TYPE_STORE: "hostel-room-type-store",
		API_URN_HOSTEL_ROOM_TYPE_UPDATE: "hostel-room-type-update",
		API_URN_HOSTEL_ROOM_TYPE_CHANGE_STATUS: "hostel-room-type-change-status",
		API_URN_HOSTEL_ROOM_TYPE_DESTROY: "hostel-room-type-destroy",

		// ADMIN - MASTERS - HOSTEL ITEMS
		API_URN_HOSTEL_ITEM_TABLE_DATA: "hostel-item-table-data",
		API_URN_HOSTEL_ITEM_SHOW: "hostel-item-show",
		API_URN_HOSTEL_ITEM_DROPDOWN: "hostel-item-dropdown",
		API_URN_HOSTEL_PRODUCT_DROPDOWN: "hostel-product-dropdown",
		API_URN_HOSTEL_ITEM_STORE: "hostel-item-store",
		API_URN_HOSTEL_ITEM_UPDATE: "hostel-item-update",
		API_URN_HOSTEL_ITEM_CHANGE_STATUS: "hostel-item-change-status",
		API_URN_HOSTEL_ITEM_DESTROY: "hostel-item-destroy",

		// ADMIN - MASTERS - MEAL PLANS
		API_URN_HOSTEL_MEAL_PLAN_TABLE_DATA: "hostel-meal-plan-table-data",
		API_URN_HOSTEL_MEAL_PLAN_SHOW: "hostel-meal-plan-show",
		API_URN_HOSTEL_MEAL_PLAN_DROPDOWN: "hostel-meal-plan-dropdown",
		API_URN_HOSTEL_MEAL_PLAN_STORE: "hostel-meal-plan-store",
		API_URN_HOSTEL_MEAL_PLAN_UPDATE: "hostel-meal-plan-update",
		API_URN_HOSTEL_MEAL_PLAN_CHANGE_STATUS: "hostel-meal-plan-change-status",
		API_URN_HOSTEL_MEAL_PLAN_DESTROY: "hostel-meal-plan-destroy",

		// ADMIN - MASTERS - ACTIVITY TYPES
		API_URN_HOSTEL_ACTIVITY_TYPE_TABLE_DATA: "hostel-activity-type-table-data",
		API_URN_HOSTEL_ACTIVITY_TYPE_SHOW: "hostel-activity-type-show",
		API_URN_HOSTEL_ACTIVITY_TYPE_DROPDOWN: "hostel-activity-type-dropdown",
		API_URN_HOSTEL_ACTIVITY_TYPE_STORE: "hostel-activity-type-store",
		API_URN_HOSTEL_ACTIVITY_TYPE_UPDATE: "hostel-activity-type-update",
		API_URN_HOSTEL_ACTIVITY_TYPE_CHANGE_STATUS: "hostel-activity-type-change-status",
		API_URN_HOSTEL_ACTIVITY_TYPE_DESTROY: "hostel-activity-type-destroy",

		// ADMIN - SETUP WIZARD
		API_URN_HOSTEL_SETUP_WIZARD_PREVIEW: "hostel-setup-wizard-preview",
		API_URN_HOSTEL_SETUP_WIZARD_PUBLISH: "hostel-setup-wizard-publish",

		// ADMIN - CLASS GROUPS
		API_URN_HOSTEL_CLASS_DROPDOWN: "hostel-class-dropdown",
		API_URN_HOSTEL_CLASS_GROUP_TABLE_DATA: "hostel-class-group-table-data",
		API_URN_HOSTEL_CLASS_GROUP_SHOW: "hostel-class-group-show",
		API_URN_HOSTEL_CLASS_GROUP_STORE: "hostel-class-group-store",
		API_URN_HOSTEL_CLASS_GROUP_UPDATE: "hostel-class-group-update",
		API_URN_HOSTEL_CLASS_GROUP_CHANGE_STATUS: "hostel-class-group-change-status",
		API_URN_HOSTEL_CLASS_GROUP_DESTROY: "hostel-class-group-destroy",

		// ADMIN - HOSTELS
		API_URN_HOSTEL_STAFF_DROPDOWN: "hostel-staff-dropdown",
		API_URN_HOSTEL_TABLE_DATA: "hostel-table-data",
		API_URN_HOSTEL_SHOW: "hostel-show",
		API_URN_HOSTEL_DROPDOWN: "hostel-dropdown",
		API_URN_HOSTEL_STORE: "hostel-store",
		API_URN_HOSTEL_UPDATE: "hostel-update",
		API_URN_HOSTEL_CHANGE_STATUS: "hostel-change-status",
		API_URN_HOSTEL_PUBLISH: "hostel-publish",
		API_URN_HOSTEL_DESTROY: "hostel-destroy",

		// ADMIN - BLOCKS AND FLOORS
		API_URN_HOSTEL_BLOCK_LIST: "hostel-block-list",
		API_URN_HOSTEL_BLOCK_SHOW: "hostel-block-show",
		API_URN_HOSTEL_BLOCK_STORE: "hostel-block-store",
		API_URN_HOSTEL_BLOCK_UPDATE: "hostel-block-update",
		API_URN_HOSTEL_BLOCK_CHANGE_STATUS: "hostel-block-change-status",
		API_URN_HOSTEL_BLOCK_DESTROY: "hostel-block-destroy",
		API_URN_HOSTEL_FLOOR_STORE: "hostel-floor-store",
		API_URN_HOSTEL_FLOOR_UPDATE: "hostel-floor-update",
		API_URN_HOSTEL_FLOOR_DESTROY: "hostel-floor-destroy",

		// ADMIN - ROOMS AND BEDS
		API_URN_HOSTEL_ROOM_GRID: "hostel-room-grid",
		API_URN_HOSTEL_ROOM_SHOW: "hostel-room-show",
		API_URN_HOSTEL_ROOM_BULK_PREVIEW: "hostel-room-bulk-preview",
		API_URN_HOSTEL_ROOM_BULK_CREATE: "hostel-room-bulk-create",
		API_URN_HOSTEL_ROOM_IMPORT_TEMPLATE: "hostel-room-import-template",
		API_URN_HOSTEL_ROOM_IMPORT: "hostel-room-import",
		API_URN_HOSTEL_ROOM_UPDATE: "hostel-room-update",
		API_URN_HOSTEL_ROOM_CHANGE_STATUS: "hostel-room-change-status",
		API_URN_HOSTEL_ROOM_DESTROY: "hostel-room-destroy",
		API_URN_HOSTEL_BED_UPDATE: "hostel-bed-update",
		API_URN_HOSTEL_BED_BLOCK: "hostel-bed-block",
		API_URN_HOSTEL_BED_UNBLOCK: "hostel-bed-unblock",
		API_URN_HOSTEL_BULK_JOB_SHOW: "hostel-bulk-job-show",
		API_URN_HOSTEL_BULK_JOB_LIST: "hostel-bulk-job-list",

		// ADMIN - RESIDENTS - REQUESTS
		API_URN_HOSTEL_REQUEST_TABLE_DATA: "hostel-request-table-data",
		API_URN_HOSTEL_REQUEST_HISTORY: "hostel-request-history",
		API_URN_HOSTEL_REQUEST_SHOW: "hostel-request-show",
		API_URN_HOSTEL_STUDENT_DROPDOWN: "hostel-student-dropdown",
		API_URN_HOSTEL_REQUEST_STORE: "hostel-request-store",
		API_URN_HOSTEL_REQUEST_UPDATE: "hostel-request-update",
		API_URN_HOSTEL_REQUEST_WAITLIST: "hostel-request-waitlist",
		API_URN_HOSTEL_REQUEST_REJECT: "hostel-request-reject",
		API_URN_HOSTEL_REQUEST_CANCEL: "hostel-request-cancel",

		// ADMIN - RESIDENTS - ALLOCATION
		API_URN_HOSTEL_ELIGIBLE_BEDS: "hostel-eligible-beds",
		API_URN_HOSTEL_ALLOCATE: "hostel-allocate",
		API_URN_HOSTEL_RESERVATION_CANCEL: "hostel-reservation-cancel",
		API_URN_HOSTEL_AUTO_ALLOCATE_PREVIEW: "hostel-auto-allocate-preview",
		API_URN_HOSTEL_AUTO_ALLOCATE_CONFIRM: "hostel-auto-allocate-confirm",
		API_URN_HOSTEL_ALLOCATION_BILLS_PREVIEW: "hostel-allocation-bills-preview",

		// ADMIN - RESIDENTS - WAITLIST
		API_URN_HOSTEL_WAITLIST_TABLE_DATA: "hostel-waitlist-table-data",
		API_URN_HOSTEL_WAITLIST_ALERT_DISMISS: "hostel-waitlist-alert-dismiss",

		// ADMIN - RESIDENTS
		API_URN_HOSTEL_RESIDENT_TABLE_DATA: "hostel-resident-table-data",
		API_URN_HOSTEL_RESIDENT_MEAL_PLAN_CHANGE: "hostel-resident-meal-plan-change",
		API_URN_HOSTEL_RESIDENT_MEAL_PLAN_CHANGE_LIST: "hostel-resident-meal-plan-change-list",

		// ADMIN - RESIDENTS - LIFECYCLE
		API_URN_HOSTEL_CHECK_IN: "hostel-check-in",
		API_URN_HOSTEL_MOVE: "hostel-move",
		API_URN_HOSTEL_SWAP: "hostel-swap",
		API_URN_HOSTEL_BULK_MOVE: "hostel-bulk-move",
		API_URN_HOSTEL_ISSUED_ITEMS: "hostel-issued-items",
		API_URN_HOSTEL_CHECK_OUT: "hostel-check-out",
		API_URN_HOSTEL_ALLOCATION_HISTORY: "hostel-allocation-history",
		API_URN_HOSTEL_YEAR_ROLLOVER_PREVIEW: "hostel-year-rollover-preview",
		API_URN_HOSTEL_YEAR_ROLLOVER_CONFIRM: "hostel-year-rollover-confirm",
		API_URN_HOSTEL_YEAR_ROLLOVER_APPLY: "hostel-year-rollover-apply",
		API_URN_HOSTEL_CHECKOUT_TASK_LIST: "hostel-checkout-task-list",
		API_URN_HOSTEL_TRANSFER_TASK_STORE: "hostel-transfer-task-store",
		API_URN_HOSTEL_CHECKOUT_TASK_UPDATE: "hostel-checkout-task-update",
		API_URN_HOSTEL_LAUNDRY_UPDATE: "hostel-laundry-update",
		API_URN_HOSTEL_CHECK_IN_BILLS_PREVIEW: "hostel-check-in-bills-preview",

		// ADMIN - BILLING - CHARGE TYPES
		API_URN_HOSTEL_CHARGE_TYPE_LIST: "hostel-charge-type-list",
		API_URN_HOSTEL_CHARGE_TYPE_UPDATE: "hostel-charge-type-update",
		API_URN_HOSTEL_BILLING_CATEGORY_DROPDOWN: "hostel-billing-category-dropdown",
		API_URN_HOSTEL_BILLING_SUB_CATEGORY_DROPDOWN: "hostel-billing-sub-category-dropdown",

		// ADMIN - BILLING - RATES
		API_URN_HOSTEL_RATE_MATRIX_SHOW: "hostel-rate-matrix-show",
		API_URN_HOSTEL_RATE_MATRIX_UPDATE: "hostel-rate-matrix-update",
		API_URN_HOSTEL_RATE_LOOKUP: "hostel-rate-lookup",
		API_URN_HOSTEL_MOVE_QUOTE: "hostel-move-quote",

		// ADMIN - BILLING - PACKAGES
		API_URN_HOSTEL_PACKAGE_TABLE_DATA: "hostel-package-table-data",
		API_URN_HOSTEL_PACKAGE_SHOW: "hostel-package-show",
		API_URN_HOSTEL_PACKAGE_SUGGEST: "hostel-package-suggest",
		API_URN_HOSTEL_PACKAGE_STORE: "hostel-package-store",
		API_URN_HOSTEL_PACKAGE_UPDATE: "hostel-package-update",
		API_URN_HOSTEL_PACKAGE_CHANGE_STATUS: "hostel-package-change-status",
		API_URN_HOSTEL_PACKAGE_DESTROY: "hostel-package-destroy",
		API_URN_HOSTEL_PACKAGE_ALLOCATE: "hostel-package-allocate",
		API_URN_HOSTEL_PACKAGE_ALLOCATION_END: "hostel-package-allocation-end",
		API_URN_HOSTEL_PACKAGE_ALLOCATION_TABLE_DATA: "hostel-package-allocation-table-data",

		// ADMIN - BILLING - BILL RUN
		API_URN_HOSTEL_BILL_RUN_PREVIEW: "hostel-bill-run-preview",
		API_URN_HOSTEL_BILL_RUN_CONFIRM: "hostel-bill-run-confirm",
		API_URN_HOSTEL_BILL_RUN_LIST: "hostel-bill-run-list",
		API_URN_HOSTEL_BILL_TABLE_DATA: "hostel-bill-table-data",
		API_URN_HOSTEL_BILL_POST_RETRY: "hostel-bill-post-retry",

		// ADMIN - BILLING - LEDGER
		API_URN_HOSTEL_STUDENT_LEDGER: "hostel-student-ledger",
		API_URN_HOSTEL_REFUND_TABLE_DATA: "hostel-refund-table-data",
		API_URN_HOSTEL_CONCESSION_TABLE_DATA: "hostel-concession-table-data",
		API_URN_HOSTEL_CONCESSION_STORE: "hostel-concession-store",
		API_URN_HOSTEL_CONCESSION_CHANGE_STATUS: "hostel-concession-change-status",
		API_URN_HOSTEL_CONCESSION_DESTROY: "hostel-concession-destroy",

		// ADMIN - BILLING - DEPOSITS AND REFUNDS
		API_URN_HOSTEL_CHECKOUT_SETTLEMENT_PREVIEW: "hostel-checkout-settlement-preview",
		API_URN_HOSTEL_CHECKOUT_SETTLEMENT_SUBMIT: "hostel-checkout-settlement-submit",
		API_URN_HOSTEL_REFUND_SHOW: "hostel-refund-show",
		API_URN_HOSTEL_REFUND_APPROVE: "hostel-refund-approve",
		API_URN_HOSTEL_REFUND_PAY: "hostel-refund-pay",
		API_URN_HOSTEL_REFUND_REJECT: "hostel-refund-reject",

		// ADMIN - BILLING - CREDIT NOTES
		API_URN_HOSTEL_CREDIT_NOTE_TABLE_DATA: "hostel-credit-note-table-data",
		API_URN_HOSTEL_CREDIT_NOTE_STORE: "hostel-credit-note-store",

		// ADMIN - BILLING - FINES
		API_URN_HOSTEL_FINE_TABLE_DATA: "hostel-fine-table-data",
		API_URN_HOSTEL_FINE_STORE: "hostel-fine-store",
		API_URN_HOSTEL_FINE_DECIDE: "hostel-fine-decide",

		// ADMIN - BILLING - SCHOOL LEDGER
		API_URN_HOSTEL_SCHOOL_LEDGER: "hostel-school-ledger",
		API_URN_HOSTEL_SCHOOL_LEDGER_EXPORT: "hostel-school-ledger-export",

		// ADMIN - BILLING - WALLET
		API_URN_HOSTEL_WALLET_TABLE_DATA: "hostel-wallet-table-data",
		API_URN_HOSTEL_WALLET_TXN_TABLE_DATA: "hostel-wallet-txn-table-data",
		API_URN_HOSTEL_WALLET_TOPUP: "hostel-wallet-topup",
		API_URN_HOSTEL_WALLET_PAYABLE: "hostel-wallet-payable",
		API_URN_HOSTEL_WALLET_PAY: "hostel-wallet-pay",

		// ADMIN - OVERVIEW
		API_URN_HOSTEL_DASHBOARD_ADMIN: "hostel-dashboard-admin",
		API_URN_HOSTEL_DASHBOARD_WARDEN: "hostel-dashboard-warden",
		API_URN_HOSTEL_DASHBOARD_MESS: "hostel-dashboard-mess",
		API_URN_HOSTEL_OVERVIEW_MOVEMENTS: "hostel-overview-movements",
		API_URN_HOSTEL_OVERVIEW_ALERTS: "hostel-overview-alerts",
		API_URN_HOSTEL_TAB_COUNTS: "hostel-tab-counts",

		// ADMIN - REPORTS
		API_URN_HOSTEL_REPORT_TABLE_DATA: "hostel-report-table-data",
		API_URN_HOSTEL_REPORT_EXPORT: "hostel-report-export",

		// ADMIN - MESS - SETUP
		API_URN_HOSTEL_MESS_TABLE_DATA: "hostel-mess-table-data",
		API_URN_HOSTEL_MESS_SHOW: "hostel-mess-show",
		API_URN_HOSTEL_MESS_DROPDOWN: "hostel-mess-dropdown",
		API_URN_HOSTEL_MESS_STORE: "hostel-mess-store",
		API_URN_HOSTEL_MESS_SLOT_UPDATE: "hostel-mess-slot-update",
		API_URN_HOSTEL_MESS_CHANGE_STATUS: "hostel-mess-change-status",
		API_URN_HOSTEL_MESS_DESTROY: "hostel-mess-destroy",

		// ADMIN - MESS - MENU
		API_URN_HOSTEL_MENU_CYCLE_SHOW: "hostel-menu-cycle-show",
		API_URN_HOSTEL_MENU_CYCLE_STORE: "hostel-menu-cycle-store",
		API_URN_HOSTEL_MENU_PUBLISH: "hostel-menu-publish",
		API_URN_HOSTEL_SPECIAL_MENU_TABLE_DATA: "hostel-special-menu-table-data",
		API_URN_HOSTEL_SPECIAL_MENU_STORE: "hostel-special-menu-store",
		API_URN_HOSTEL_SPECIAL_MENU_DESTROY: "hostel-special-menu-destroy",

		// ADMIN - MESS - DIETARY NOTES
		API_URN_HOSTEL_DIETARY_NOTE_TABLE_DATA: "hostel-dietary-note-table-data",
		API_URN_HOSTEL_DIETARY_NOTE_STORE: "hostel-dietary-note-store",

		// ADMIN - MESS - HEADCOUNT
		API_URN_HOSTEL_HEADCOUNT: "hostel-headcount",
		API_URN_HOSTEL_HEADCOUNT_FREEZE: "hostel-headcount-freeze",

		// ADMIN - MESS - ATTENDANCE
		API_URN_HOSTEL_MEAL_ATTENDANCE_MARK: "hostel-meal-attendance-mark",
		API_URN_HOSTEL_MEAL_ATTENDANCE_LIST: "hostel-meal-attendance-list",
		API_URN_HOSTEL_MEAL_ATTENDANCE_UNMARK: "hostel-meal-attendance-unmark",

		// ADMIN - MESS - GUESTS
		API_URN_HOSTEL_GUEST_MEAL_TABLE_DATA: "hostel-guest-meal-table-data",
		API_URN_HOSTEL_GUEST_MEAL_STORE: "hostel-guest-meal-store",
		API_URN_HOSTEL_GUEST_MEAL_DESTROY: "hostel-guest-meal-destroy",

		// ADMIN - MESS - DAY-SCHOLAR LUNCH
		API_URN_HOSTEL_LUNCH_ENROLLMENT_TABLE_DATA: "hostel-lunch-enrollment-table-data",
		API_URN_HOSTEL_LUNCH_ENROLLMENT_STORE: "hostel-lunch-enrollment-store",
		API_URN_HOSTEL_LUNCH_ENROLLMENT_PLAN_CHANGE: "hostel-lunch-enrollment-plan-change",
		API_URN_HOSTEL_LUNCH_ENROLLMENT_END: "hostel-lunch-enrollment-end",
		API_URN_HOSTEL_LUNCH_ENROLLMENT_APPROVE: "hostel-lunch-enrollment-approve",
		API_URN_HOSTEL_LUNCH_ENROLLMENT_REJECT: "hostel-lunch-enrollment-reject",
		API_URN_HOSTEL_LUNCH_BILL_RUN_PREVIEW: "hostel-lunch-bill-run-preview",
		API_URN_HOSTEL_LUNCH_BILL_RUN_CONFIRM: "hostel-lunch-bill-run-confirm",

		// ADMIN - MESS - FEEDBACK
		API_URN_HOSTEL_MESS_FEEDBACK_TABLE_DATA: "hostel-mess-feedback-table-data",

		// ADMIN - SAFETY - ROLL CALL
		API_URN_HOSTEL_ROLLCALL_BOARD: "hostel-rollcall-board",
		API_URN_HOSTEL_ROLLCALL_OPEN: "hostel-rollcall-open",
		API_URN_HOSTEL_ROLLCALL_SHOW: "hostel-rollcall-show",
		API_URN_HOSTEL_ROLLCALL_MARK: "hostel-rollcall-mark",
		API_URN_HOSTEL_ROLLCALL_MARK_ALL_PRESENT: "hostel-rollcall-mark-all-present",
		API_URN_HOSTEL_ROLLCALL_COMPLETE: "hostel-rollcall-complete",
		API_URN_HOSTEL_ROLLCALL_SYNC: "hostel-rollcall-sync",
		API_URN_HOSTEL_ROLLCALL_TABLE_DATA: "hostel-rollcall-table-data",
		API_URN_HOSTEL_ROLLCALL_REOPEN: "hostel-rollcall-reopen",

		// ADMIN - SAFETY - LEAVE
		API_URN_HOSTEL_LEAVE_TABLE_DATA: "hostel-leave-table-data",
		API_URN_HOSTEL_LEAVE_INBOX: "hostel-leave-inbox",
		API_URN_HOSTEL_LEAVE_SHOW: "hostel-leave-show",
		API_URN_HOSTEL_LEAVE_STORE: "hostel-leave-store",
		API_URN_HOSTEL_LEAVE_APPROVE: "hostel-leave-approve",
		API_URN_HOSTEL_LEAVE_REJECT: "hostel-leave-reject",
		API_URN_HOSTEL_LEAVE_CANCEL: "hostel-leave-cancel",
		API_URN_HOSTEL_LEAVE_BALANCE: "hostel-leave-balance",
		API_URN_HOSTEL_LEAVE_UPDATE: "hostel-leave-update",
		API_URN_HOSTEL_LEAVE_DESTROY: "hostel-leave-destroy",

		// ADMIN - SAFETY - GATE
		API_URN_HOSTEL_GATE_SCAN: "hostel-gate-scan",
		API_URN_HOSTEL_GATE_EXIT: "hostel-gate-exit",
		API_URN_HOSTEL_GATE_RETURN: "hostel-gate-return",
		API_URN_HOSTEL_GATE_EMERGENCY_EXIT: "hostel-gate-emergency-exit",
		API_URN_HOSTEL_GATE_LOG_TABLE_DATA: "hostel-gate-log-table-data",

		// ADMIN - HOSTEL LIFE - ROUTINE
		API_URN_HOSTEL_ROUTINE_SHOW: "hostel-routine-show",
		API_URN_HOSTEL_ROUTINE_UPDATE: "hostel-routine-update",

		// ADMIN - HOSTEL LIFE - ACTIVITIES
		API_URN_HOSTEL_ACTIVITY_TABLE_DATA: "hostel-activity-table-data",
		API_URN_HOSTEL_ACTIVITY_SHOW: "hostel-activity-show",
		API_URN_HOSTEL_ACTIVITY_STORE: "hostel-activity-store",
		API_URN_HOSTEL_ACTIVITY_CHANGE_STATUS: "hostel-activity-change-status",
		API_URN_HOSTEL_ACTIVITY_DESTROY: "hostel-activity-destroy",
		API_URN_HOSTEL_ACTIVITY_ELIGIBLE_STUDENTS: "hostel-activity-eligible-students",
		API_URN_HOSTEL_ACTIVITY_ENROLL: "hostel-activity-enroll",
		API_URN_HOSTEL_ACTIVITY_ENROLLMENT_UPDATE: "hostel-activity-enrollment-update",
		API_URN_HOSTEL_ACTIVITY_ATTENDANCE: "hostel-activity-attendance",
		API_URN_HOSTEL_ACTIVITY_ATTENDANCE_MARK: "hostel-activity-attendance-mark",
		API_URN_HOSTEL_ACTIVITY_OUTING_DEPART: "hostel-activity-outing-depart",
		API_URN_HOSTEL_ACTIVITY_OUTING_RETURN: "hostel-activity-outing-return",
		API_URN_HOSTEL_ACTIVITY_REMARK_STORE: "hostel-activity-remark-store",
		API_URN_HOSTEL_STUDENT_ACTIVITIES: "hostel-student-activities",
		API_URN_HOSTEL_ACTIVITY_CONSENT_REMIND: "hostel-activity-consent-remind",

		// ADMIN - HOSTEL LIFE - CALENDAR
		API_URN_HOSTEL_CALENDAR: "hostel-calendar",

		// ADMIN - REGISTERS - GUARDIANS
		API_URN_HOSTEL_GUARDIAN_TABLE_DATA: "hostel-guardian-table-data",
		API_URN_HOSTEL_GUARDIAN_STORE: "hostel-guardian-store",
		API_URN_HOSTEL_GUARDIAN_DECIDE: "hostel-guardian-decide",
		API_URN_HOSTEL_GUARDIAN_CHANGE_STATUS: "hostel-guardian-change-status",

		// ADMIN - REGISTERS - VISITS
		API_URN_HOSTEL_VISITING_RULE_SHOW: "hostel-visiting-rule-show",
		API_URN_HOSTEL_VISITING_RULE_UPDATE: "hostel-visiting-rule-update",
		API_URN_HOSTEL_VISIT_BOARD: "hostel-visit-board",
		API_URN_HOSTEL_VISIT_CHECK: "hostel-visit-check",
		API_URN_HOSTEL_VISIT_ENTRY: "hostel-visit-entry",
		API_URN_HOSTEL_VISIT_EXIT: "hostel-visit-exit",
		API_URN_HOSTEL_VISIT_TABLE_DATA: "hostel-visit-table-data",

		// ADMIN - REGISTERS - COMPLAINTS
		API_URN_HOSTEL_COMPLAINT_CATEGORY_TABLE_DATA: "hostel-complaint-category-table-data",
		API_URN_HOSTEL_COMPLAINT_CATEGORY_DROPDOWN: "hostel-complaint-category-dropdown",
		API_URN_HOSTEL_COMPLAINT_CATEGORY_STORE: "hostel-complaint-category-store",
		API_URN_HOSTEL_COMPLAINT_CATEGORY_UPDATE: "hostel-complaint-category-update",
		API_URN_HOSTEL_COMPLAINT_CATEGORY_CHANGE_STATUS: "hostel-complaint-category-change-status",
		API_URN_HOSTEL_COMPLAINT_CATEGORY_DESTROY: "hostel-complaint-category-destroy",
		API_URN_HOSTEL_COMPLAINT_TABLE_DATA: "hostel-complaint-table-data",
		API_URN_HOSTEL_COMPLAINT_SHOW: "hostel-complaint-show",
		API_URN_HOSTEL_COMPLAINT_STORE: "hostel-complaint-store",
		API_URN_HOSTEL_COMPLAINT_UPDATE_STATUS: "hostel-complaint-update-status",
		API_URN_HOSTEL_COMPLAINT_BLOCK: "hostel-complaint-block",
		API_URN_HOSTEL_COMPLAINT_UPDATE: "hostel-complaint-update",

		// ADMIN - REGISTERS - SICK BAY
		API_URN_HOSTEL_SICKBAY_TABLE_DATA: "hostel-sickbay-table-data",
		API_URN_HOSTEL_SICKBAY_STORE: "hostel-sickbay-store",
		API_URN_HOSTEL_SICKBAY_DISCHARGE: "hostel-sickbay-discharge",
		API_URN_HOSTEL_SICKBAY_ARCHIVE: "hostel-sickbay-archive",

		// FRANCHISE - CORE (ROLE SWITCHER AND META)
		API_URN_FRANCHISE_HOSTEL_MY_ROLES: "franchise/hostel-my-roles",
		API_URN_FRANCHISE_HOSTEL_META: "franchise/hostel-meta",
		API_URN_FRANCHISE_HOSTEL_ROUTE_MAP: "franchise/hostel-route-map",
		API_URN_FRANCHISE_HOSTEL_BRANCH_DROPDOWN: "franchise/hostel-branch-dropdown",

		// FRANCHISE - SETTINGS
		API_URN_FRANCHISE_HOSTEL_SETTINGS_SHOW: "franchise/hostel-settings-show",
		API_URN_FRANCHISE_HOSTEL_SETTINGS_UPDATE: "franchise/hostel-settings-update",
		API_URN_FRANCHISE_HOSTEL_SETTINGS_RESET: "franchise/hostel-settings-reset",
		API_URN_FRANCHISE_HOSTEL_BRANCH_MODE_LIST: "franchise/hostel-branch-mode-list",
		API_URN_FRANCHISE_HOSTEL_BRANCH_MODE_UPDATE: "franchise/hostel-branch-mode-update",

		// FRANCHISE - LEAVE TYPES
		API_URN_FRANCHISE_HOSTEL_LEAVE_TYPE_LIST: "franchise/hostel-leave-type-list",
		API_URN_FRANCHISE_HOSTEL_LEAVE_TYPE_STORE: "franchise/hostel-leave-type-store",
		API_URN_FRANCHISE_HOSTEL_LEAVE_TYPE_CHANGE_STATUS: "franchise/hostel-leave-type-change-status",
		API_URN_FRANCHISE_HOSTEL_LEAVE_TYPE_DESTROY: "franchise/hostel-leave-type-destroy",

		// FRANCHISE - ROLL CALL SESSIONS
		API_URN_FRANCHISE_HOSTEL_ROLLCALL_SESSION_LIST: "franchise/hostel-rollcall-session-list",
		API_URN_FRANCHISE_HOSTEL_ROLLCALL_SESSION_STORE: "franchise/hostel-rollcall-session-store",
		API_URN_FRANCHISE_HOSTEL_ROLLCALL_SESSION_CHANGE_STATUS: "franchise/hostel-rollcall-session-change-status",
		API_URN_FRANCHISE_HOSTEL_ROLLCALL_SESSION_DESTROY: "franchise/hostel-rollcall-session-destroy",

		// FRANCHISE - MASTERS - ROOM TYPES
		API_URN_FRANCHISE_HOSTEL_ROOM_TYPE_TABLE_DATA: "franchise/hostel-room-type-table-data",
		API_URN_FRANCHISE_HOSTEL_ROOM_TYPE_SHOW: "franchise/hostel-room-type-show",
		API_URN_FRANCHISE_HOSTEL_ROOM_TYPE_DROPDOWN: "franchise/hostel-room-type-dropdown",
		API_URN_FRANCHISE_HOSTEL_ROOM_TYPE_STORE: "franchise/hostel-room-type-store",
		API_URN_FRANCHISE_HOSTEL_ROOM_TYPE_UPDATE: "franchise/hostel-room-type-update",
		API_URN_FRANCHISE_HOSTEL_ROOM_TYPE_CHANGE_STATUS: "franchise/hostel-room-type-change-status",
		API_URN_FRANCHISE_HOSTEL_ROOM_TYPE_DESTROY: "franchise/hostel-room-type-destroy",

		// FRANCHISE - MASTERS - HOSTEL ITEMS
		API_URN_FRANCHISE_HOSTEL_ITEM_TABLE_DATA: "franchise/hostel-item-table-data",
		API_URN_FRANCHISE_HOSTEL_ITEM_SHOW: "franchise/hostel-item-show",
		API_URN_FRANCHISE_HOSTEL_ITEM_DROPDOWN: "franchise/hostel-item-dropdown",
		API_URN_FRANCHISE_HOSTEL_PRODUCT_DROPDOWN: "franchise/hostel-product-dropdown",
		API_URN_FRANCHISE_HOSTEL_ITEM_STORE: "franchise/hostel-item-store",
		API_URN_FRANCHISE_HOSTEL_ITEM_UPDATE: "franchise/hostel-item-update",
		API_URN_FRANCHISE_HOSTEL_ITEM_CHANGE_STATUS: "franchise/hostel-item-change-status",
		API_URN_FRANCHISE_HOSTEL_ITEM_DESTROY: "franchise/hostel-item-destroy",

		// FRANCHISE - MASTERS - MEAL PLANS
		API_URN_FRANCHISE_HOSTEL_MEAL_PLAN_TABLE_DATA: "franchise/hostel-meal-plan-table-data",
		API_URN_FRANCHISE_HOSTEL_MEAL_PLAN_SHOW: "franchise/hostel-meal-plan-show",
		API_URN_FRANCHISE_HOSTEL_MEAL_PLAN_DROPDOWN: "franchise/hostel-meal-plan-dropdown",
		API_URN_FRANCHISE_HOSTEL_MEAL_PLAN_STORE: "franchise/hostel-meal-plan-store",
		API_URN_FRANCHISE_HOSTEL_MEAL_PLAN_UPDATE: "franchise/hostel-meal-plan-update",
		API_URN_FRANCHISE_HOSTEL_MEAL_PLAN_CHANGE_STATUS: "franchise/hostel-meal-plan-change-status",
		API_URN_FRANCHISE_HOSTEL_MEAL_PLAN_DESTROY: "franchise/hostel-meal-plan-destroy",

		// FRANCHISE - MASTERS - ACTIVITY TYPES
		API_URN_FRANCHISE_HOSTEL_ACTIVITY_TYPE_TABLE_DATA: "franchise/hostel-activity-type-table-data",
		API_URN_FRANCHISE_HOSTEL_ACTIVITY_TYPE_SHOW: "franchise/hostel-activity-type-show",
		API_URN_FRANCHISE_HOSTEL_ACTIVITY_TYPE_DROPDOWN: "franchise/hostel-activity-type-dropdown",
		API_URN_FRANCHISE_HOSTEL_ACTIVITY_TYPE_STORE: "franchise/hostel-activity-type-store",
		API_URN_FRANCHISE_HOSTEL_ACTIVITY_TYPE_UPDATE: "franchise/hostel-activity-type-update",
		API_URN_FRANCHISE_HOSTEL_ACTIVITY_TYPE_CHANGE_STATUS: "franchise/hostel-activity-type-change-status",
		API_URN_FRANCHISE_HOSTEL_ACTIVITY_TYPE_DESTROY: "franchise/hostel-activity-type-destroy",

		// FRANCHISE - SETUP WIZARD
		API_URN_FRANCHISE_HOSTEL_SETUP_WIZARD_PREVIEW: "franchise/hostel-setup-wizard-preview",
		API_URN_FRANCHISE_HOSTEL_SETUP_WIZARD_PUBLISH: "franchise/hostel-setup-wizard-publish",

		// FRANCHISE - CLASS GROUPS
		API_URN_FRANCHISE_HOSTEL_CLASS_DROPDOWN: "franchise/hostel-class-dropdown",
		API_URN_FRANCHISE_HOSTEL_CLASS_GROUP_TABLE_DATA: "franchise/hostel-class-group-table-data",
		API_URN_FRANCHISE_HOSTEL_CLASS_GROUP_SHOW: "franchise/hostel-class-group-show",
		API_URN_FRANCHISE_HOSTEL_CLASS_GROUP_STORE: "franchise/hostel-class-group-store",
		API_URN_FRANCHISE_HOSTEL_CLASS_GROUP_UPDATE: "franchise/hostel-class-group-update",
		API_URN_FRANCHISE_HOSTEL_CLASS_GROUP_CHANGE_STATUS: "franchise/hostel-class-group-change-status",
		API_URN_FRANCHISE_HOSTEL_CLASS_GROUP_DESTROY: "franchise/hostel-class-group-destroy",

		// FRANCHISE - HOSTELS
		API_URN_FRANCHISE_HOSTEL_STAFF_DROPDOWN: "franchise/hostel-staff-dropdown",
		API_URN_FRANCHISE_HOSTEL_TABLE_DATA: "franchise/hostel-table-data",
		API_URN_FRANCHISE_HOSTEL_SHOW: "franchise/hostel-show",
		API_URN_FRANCHISE_HOSTEL_DROPDOWN: "franchise/hostel-dropdown",
		API_URN_FRANCHISE_HOSTEL_STORE: "franchise/hostel-store",
		API_URN_FRANCHISE_HOSTEL_UPDATE: "franchise/hostel-update",
		API_URN_FRANCHISE_HOSTEL_CHANGE_STATUS: "franchise/hostel-change-status",
		API_URN_FRANCHISE_HOSTEL_PUBLISH: "franchise/hostel-publish",
		API_URN_FRANCHISE_HOSTEL_DESTROY: "franchise/hostel-destroy",

		// FRANCHISE - BLOCKS AND FLOORS
		API_URN_FRANCHISE_HOSTEL_BLOCK_LIST: "franchise/hostel-block-list",
		API_URN_FRANCHISE_HOSTEL_BLOCK_SHOW: "franchise/hostel-block-show",
		API_URN_FRANCHISE_HOSTEL_BLOCK_STORE: "franchise/hostel-block-store",
		API_URN_FRANCHISE_HOSTEL_BLOCK_UPDATE: "franchise/hostel-block-update",
		API_URN_FRANCHISE_HOSTEL_BLOCK_CHANGE_STATUS: "franchise/hostel-block-change-status",
		API_URN_FRANCHISE_HOSTEL_BLOCK_DESTROY: "franchise/hostel-block-destroy",
		API_URN_FRANCHISE_HOSTEL_FLOOR_STORE: "franchise/hostel-floor-store",
		API_URN_FRANCHISE_HOSTEL_FLOOR_UPDATE: "franchise/hostel-floor-update",
		API_URN_FRANCHISE_HOSTEL_FLOOR_DESTROY: "franchise/hostel-floor-destroy",

		// FRANCHISE - ROOMS AND BEDS
		API_URN_FRANCHISE_HOSTEL_ROOM_GRID: "franchise/hostel-room-grid",
		API_URN_FRANCHISE_HOSTEL_ROOM_SHOW: "franchise/hostel-room-show",
		API_URN_FRANCHISE_HOSTEL_ROOM_BULK_PREVIEW: "franchise/hostel-room-bulk-preview",
		API_URN_FRANCHISE_HOSTEL_ROOM_BULK_CREATE: "franchise/hostel-room-bulk-create",
		API_URN_FRANCHISE_HOSTEL_ROOM_IMPORT_TEMPLATE: "franchise/hostel-room-import-template",
		API_URN_FRANCHISE_HOSTEL_ROOM_IMPORT: "franchise/hostel-room-import",
		API_URN_FRANCHISE_HOSTEL_ROOM_UPDATE: "franchise/hostel-room-update",
		API_URN_FRANCHISE_HOSTEL_ROOM_CHANGE_STATUS: "franchise/hostel-room-change-status",
		API_URN_FRANCHISE_HOSTEL_ROOM_DESTROY: "franchise/hostel-room-destroy",
		API_URN_FRANCHISE_HOSTEL_BED_UPDATE: "franchise/hostel-bed-update",
		API_URN_FRANCHISE_HOSTEL_BED_BLOCK: "franchise/hostel-bed-block",
		API_URN_FRANCHISE_HOSTEL_BED_UNBLOCK: "franchise/hostel-bed-unblock",
		API_URN_FRANCHISE_HOSTEL_BULK_JOB_SHOW: "franchise/hostel-bulk-job-show",
		API_URN_FRANCHISE_HOSTEL_BULK_JOB_LIST: "franchise/hostel-bulk-job-list",

		// FRANCHISE - RESIDENTS - REQUESTS
		API_URN_FRANCHISE_HOSTEL_REQUEST_TABLE_DATA: "franchise/hostel-request-table-data",
		API_URN_FRANCHISE_HOSTEL_REQUEST_HISTORY: "franchise/hostel-request-history",
		API_URN_FRANCHISE_HOSTEL_REQUEST_SHOW: "franchise/hostel-request-show",
		API_URN_FRANCHISE_HOSTEL_STUDENT_DROPDOWN: "franchise/hostel-student-dropdown",
		API_URN_FRANCHISE_HOSTEL_REQUEST_STORE: "franchise/hostel-request-store",
		API_URN_FRANCHISE_HOSTEL_REQUEST_UPDATE: "franchise/hostel-request-update",
		API_URN_FRANCHISE_HOSTEL_REQUEST_WAITLIST: "franchise/hostel-request-waitlist",
		API_URN_FRANCHISE_HOSTEL_REQUEST_REJECT: "franchise/hostel-request-reject",
		API_URN_FRANCHISE_HOSTEL_REQUEST_CANCEL: "franchise/hostel-request-cancel",

		// FRANCHISE - RESIDENTS - ALLOCATION
		API_URN_FRANCHISE_HOSTEL_ELIGIBLE_BEDS: "franchise/hostel-eligible-beds",
		API_URN_FRANCHISE_HOSTEL_ALLOCATE: "franchise/hostel-allocate",
		API_URN_FRANCHISE_HOSTEL_RESERVATION_CANCEL: "franchise/hostel-reservation-cancel",
		API_URN_FRANCHISE_HOSTEL_AUTO_ALLOCATE_PREVIEW: "franchise/hostel-auto-allocate-preview",
		API_URN_FRANCHISE_HOSTEL_AUTO_ALLOCATE_CONFIRM: "franchise/hostel-auto-allocate-confirm",
		API_URN_FRANCHISE_HOSTEL_ALLOCATION_BILLS_PREVIEW: "franchise/hostel-allocation-bills-preview",

		// FRANCHISE - RESIDENTS - WAITLIST
		API_URN_FRANCHISE_HOSTEL_WAITLIST_TABLE_DATA: "franchise/hostel-waitlist-table-data",
		API_URN_FRANCHISE_HOSTEL_WAITLIST_ALERT_DISMISS: "franchise/hostel-waitlist-alert-dismiss",

		// FRANCHISE - RESIDENTS
		API_URN_FRANCHISE_HOSTEL_RESIDENT_TABLE_DATA: "franchise/hostel-resident-table-data",
		API_URN_FRANCHISE_HOSTEL_RESIDENT_MEAL_PLAN_CHANGE: "franchise/hostel-resident-meal-plan-change",
		API_URN_FRANCHISE_HOSTEL_RESIDENT_MEAL_PLAN_CHANGE_LIST: "franchise/hostel-resident-meal-plan-change-list",

		// FRANCHISE - RESIDENTS - LIFECYCLE
		API_URN_FRANCHISE_HOSTEL_CHECK_IN: "franchise/hostel-check-in",
		API_URN_FRANCHISE_HOSTEL_MOVE: "franchise/hostel-move",
		API_URN_FRANCHISE_HOSTEL_SWAP: "franchise/hostel-swap",
		API_URN_FRANCHISE_HOSTEL_BULK_MOVE: "franchise/hostel-bulk-move",
		API_URN_FRANCHISE_HOSTEL_ISSUED_ITEMS: "franchise/hostel-issued-items",
		API_URN_FRANCHISE_HOSTEL_CHECK_OUT: "franchise/hostel-check-out",
		API_URN_FRANCHISE_HOSTEL_ALLOCATION_HISTORY: "franchise/hostel-allocation-history",
		API_URN_FRANCHISE_HOSTEL_YEAR_ROLLOVER_PREVIEW: "franchise/hostel-year-rollover-preview",
		API_URN_FRANCHISE_HOSTEL_YEAR_ROLLOVER_CONFIRM: "franchise/hostel-year-rollover-confirm",
		API_URN_FRANCHISE_HOSTEL_YEAR_ROLLOVER_APPLY: "franchise/hostel-year-rollover-apply",
		API_URN_FRANCHISE_HOSTEL_CHECKOUT_TASK_LIST: "franchise/hostel-checkout-task-list",
		API_URN_FRANCHISE_HOSTEL_TRANSFER_TASK_STORE: "franchise/hostel-transfer-task-store",
		API_URN_FRANCHISE_HOSTEL_CHECKOUT_TASK_UPDATE: "franchise/hostel-checkout-task-update",
		API_URN_FRANCHISE_HOSTEL_LAUNDRY_UPDATE: "franchise/hostel-laundry-update",
		API_URN_FRANCHISE_HOSTEL_CHECK_IN_BILLS_PREVIEW: "franchise/hostel-check-in-bills-preview",

		// FRANCHISE - BILLING - CHARGE TYPES
		API_URN_FRANCHISE_HOSTEL_CHARGE_TYPE_LIST: "franchise/hostel-charge-type-list",
		API_URN_FRANCHISE_HOSTEL_CHARGE_TYPE_UPDATE: "franchise/hostel-charge-type-update",
		API_URN_FRANCHISE_HOSTEL_BILLING_CATEGORY_DROPDOWN: "franchise/hostel-billing-category-dropdown",
		API_URN_FRANCHISE_HOSTEL_BILLING_SUB_CATEGORY_DROPDOWN: "franchise/hostel-billing-sub-category-dropdown",

		// FRANCHISE - BILLING - RATES
		API_URN_FRANCHISE_HOSTEL_RATE_MATRIX_SHOW: "franchise/hostel-rate-matrix-show",
		API_URN_FRANCHISE_HOSTEL_RATE_MATRIX_UPDATE: "franchise/hostel-rate-matrix-update",
		API_URN_FRANCHISE_HOSTEL_RATE_LOOKUP: "franchise/hostel-rate-lookup",
		API_URN_FRANCHISE_HOSTEL_MOVE_QUOTE: "franchise/hostel-move-quote",

		// FRANCHISE - BILLING - PACKAGES
		API_URN_FRANCHISE_HOSTEL_PACKAGE_TABLE_DATA: "franchise/hostel-package-table-data",
		API_URN_FRANCHISE_HOSTEL_PACKAGE_SHOW: "franchise/hostel-package-show",
		API_URN_FRANCHISE_HOSTEL_PACKAGE_SUGGEST: "franchise/hostel-package-suggest",
		API_URN_FRANCHISE_HOSTEL_PACKAGE_STORE: "franchise/hostel-package-store",
		API_URN_FRANCHISE_HOSTEL_PACKAGE_UPDATE: "franchise/hostel-package-update",
		API_URN_FRANCHISE_HOSTEL_PACKAGE_CHANGE_STATUS: "franchise/hostel-package-change-status",
		API_URN_FRANCHISE_HOSTEL_PACKAGE_DESTROY: "franchise/hostel-package-destroy",
		API_URN_FRANCHISE_HOSTEL_PACKAGE_ALLOCATE: "franchise/hostel-package-allocate",
		API_URN_FRANCHISE_HOSTEL_PACKAGE_ALLOCATION_END: "franchise/hostel-package-allocation-end",
		API_URN_FRANCHISE_HOSTEL_PACKAGE_ALLOCATION_TABLE_DATA: "franchise/hostel-package-allocation-table-data",

		// FRANCHISE - BILLING - BILL RUN
		API_URN_FRANCHISE_HOSTEL_BILL_RUN_PREVIEW: "franchise/hostel-bill-run-preview",
		API_URN_FRANCHISE_HOSTEL_BILL_RUN_CONFIRM: "franchise/hostel-bill-run-confirm",
		API_URN_FRANCHISE_HOSTEL_BILL_RUN_LIST: "franchise/hostel-bill-run-list",
		API_URN_FRANCHISE_HOSTEL_BILL_TABLE_DATA: "franchise/hostel-bill-table-data",
		API_URN_FRANCHISE_HOSTEL_BILL_POST_RETRY: "franchise/hostel-bill-post-retry",

		// FRANCHISE - BILLING - LEDGER
		API_URN_FRANCHISE_HOSTEL_STUDENT_LEDGER: "franchise/hostel-student-ledger",
		API_URN_FRANCHISE_HOSTEL_REFUND_TABLE_DATA: "franchise/hostel-refund-table-data",
		API_URN_FRANCHISE_HOSTEL_CONCESSION_TABLE_DATA: "franchise/hostel-concession-table-data",
		API_URN_FRANCHISE_HOSTEL_CONCESSION_STORE: "franchise/hostel-concession-store",
		API_URN_FRANCHISE_HOSTEL_CONCESSION_CHANGE_STATUS: "franchise/hostel-concession-change-status",
		API_URN_FRANCHISE_HOSTEL_CONCESSION_DESTROY: "franchise/hostel-concession-destroy",

		// FRANCHISE - BILLING - DEPOSITS AND REFUNDS
		API_URN_FRANCHISE_HOSTEL_CHECKOUT_SETTLEMENT_PREVIEW: "franchise/hostel-checkout-settlement-preview",
		API_URN_FRANCHISE_HOSTEL_CHECKOUT_SETTLEMENT_SUBMIT: "franchise/hostel-checkout-settlement-submit",
		API_URN_FRANCHISE_HOSTEL_REFUND_SHOW: "franchise/hostel-refund-show",
		API_URN_FRANCHISE_HOSTEL_REFUND_APPROVE: "franchise/hostel-refund-approve",
		API_URN_FRANCHISE_HOSTEL_REFUND_PAY: "franchise/hostel-refund-pay",
		API_URN_FRANCHISE_HOSTEL_REFUND_REJECT: "franchise/hostel-refund-reject",

		// FRANCHISE - BILLING - CREDIT NOTES
		API_URN_FRANCHISE_HOSTEL_CREDIT_NOTE_TABLE_DATA: "franchise/hostel-credit-note-table-data",
		API_URN_FRANCHISE_HOSTEL_CREDIT_NOTE_STORE: "franchise/hostel-credit-note-store",

		// FRANCHISE - BILLING - FINES
		API_URN_FRANCHISE_HOSTEL_FINE_TABLE_DATA: "franchise/hostel-fine-table-data",
		API_URN_FRANCHISE_HOSTEL_FINE_STORE: "franchise/hostel-fine-store",
		API_URN_FRANCHISE_HOSTEL_FINE_DECIDE: "franchise/hostel-fine-decide",

		// FRANCHISE - BILLING - SCHOOL LEDGER
		API_URN_FRANCHISE_HOSTEL_SCHOOL_LEDGER: "franchise/hostel-school-ledger",
		API_URN_FRANCHISE_HOSTEL_SCHOOL_LEDGER_EXPORT: "franchise/hostel-school-ledger-export",

		// FRANCHISE - BILLING - WALLET
		API_URN_FRANCHISE_HOSTEL_WALLET_TABLE_DATA: "franchise/hostel-wallet-table-data",
		API_URN_FRANCHISE_HOSTEL_WALLET_TXN_TABLE_DATA: "franchise/hostel-wallet-txn-table-data",
		API_URN_FRANCHISE_HOSTEL_WALLET_TOPUP: "franchise/hostel-wallet-topup",
		API_URN_FRANCHISE_HOSTEL_WALLET_PAYABLE: "franchise/hostel-wallet-payable",
		API_URN_FRANCHISE_HOSTEL_WALLET_PAY: "franchise/hostel-wallet-pay",

		// FRANCHISE - OVERVIEW
		API_URN_FRANCHISE_HOSTEL_DASHBOARD_ADMIN: "franchise/hostel-dashboard-admin",
		API_URN_FRANCHISE_HOSTEL_DASHBOARD_HO: "franchise/hostel-dashboard-ho",
		API_URN_FRANCHISE_HOSTEL_DASHBOARD_WARDEN: "franchise/hostel-dashboard-warden",
		API_URN_FRANCHISE_HOSTEL_DASHBOARD_MESS: "franchise/hostel-dashboard-mess",
		API_URN_FRANCHISE_HOSTEL_OVERVIEW_MOVEMENTS: "franchise/hostel-overview-movements",
		API_URN_FRANCHISE_HOSTEL_OVERVIEW_ALERTS: "franchise/hostel-overview-alerts",
		API_URN_FRANCHISE_HOSTEL_TAB_COUNTS: "franchise/hostel-tab-counts",

		// FRANCHISE - REPORTS
		API_URN_FRANCHISE_HOSTEL_REPORT_TABLE_DATA: "franchise/hostel-report-table-data",
		API_URN_FRANCHISE_HOSTEL_REPORT_EXPORT: "franchise/hostel-report-export",

		// FRANCHISE - MESS - SETUP
		API_URN_FRANCHISE_HOSTEL_MESS_TABLE_DATA: "franchise/hostel-mess-table-data",
		API_URN_FRANCHISE_HOSTEL_MESS_SHOW: "franchise/hostel-mess-show",
		API_URN_FRANCHISE_HOSTEL_MESS_DROPDOWN: "franchise/hostel-mess-dropdown",
		API_URN_FRANCHISE_HOSTEL_MESS_STORE: "franchise/hostel-mess-store",
		API_URN_FRANCHISE_HOSTEL_MESS_SLOT_UPDATE: "franchise/hostel-mess-slot-update",
		API_URN_FRANCHISE_HOSTEL_MESS_CHANGE_STATUS: "franchise/hostel-mess-change-status",
		API_URN_FRANCHISE_HOSTEL_MESS_DESTROY: "franchise/hostel-mess-destroy",

		// FRANCHISE - MESS - MENU
		API_URN_FRANCHISE_HOSTEL_MENU_CYCLE_SHOW: "franchise/hostel-menu-cycle-show",
		API_URN_FRANCHISE_HOSTEL_MENU_CYCLE_STORE: "franchise/hostel-menu-cycle-store",
		API_URN_FRANCHISE_HOSTEL_MENU_PUBLISH: "franchise/hostel-menu-publish",
		API_URN_FRANCHISE_HOSTEL_SPECIAL_MENU_TABLE_DATA: "franchise/hostel-special-menu-table-data",
		API_URN_FRANCHISE_HOSTEL_SPECIAL_MENU_STORE: "franchise/hostel-special-menu-store",
		API_URN_FRANCHISE_HOSTEL_SPECIAL_MENU_DESTROY: "franchise/hostel-special-menu-destroy",

		// FRANCHISE - MESS - DIETARY NOTES
		API_URN_FRANCHISE_HOSTEL_DIETARY_NOTE_TABLE_DATA: "franchise/hostel-dietary-note-table-data",
		API_URN_FRANCHISE_HOSTEL_DIETARY_NOTE_STORE: "franchise/hostel-dietary-note-store",

		// FRANCHISE - MESS - HEADCOUNT
		API_URN_FRANCHISE_HOSTEL_HEADCOUNT: "franchise/hostel-headcount",
		API_URN_FRANCHISE_HOSTEL_HEADCOUNT_FREEZE: "franchise/hostel-headcount-freeze",

		// FRANCHISE - MESS - ATTENDANCE
		API_URN_FRANCHISE_HOSTEL_MEAL_ATTENDANCE_MARK: "franchise/hostel-meal-attendance-mark",
		API_URN_FRANCHISE_HOSTEL_MEAL_ATTENDANCE_LIST: "franchise/hostel-meal-attendance-list",
		API_URN_FRANCHISE_HOSTEL_MEAL_ATTENDANCE_UNMARK: "franchise/hostel-meal-attendance-unmark",

		// FRANCHISE - MESS - GUESTS
		API_URN_FRANCHISE_HOSTEL_GUEST_MEAL_TABLE_DATA: "franchise/hostel-guest-meal-table-data",
		API_URN_FRANCHISE_HOSTEL_GUEST_MEAL_STORE: "franchise/hostel-guest-meal-store",
		API_URN_FRANCHISE_HOSTEL_GUEST_MEAL_DESTROY: "franchise/hostel-guest-meal-destroy",

		// FRANCHISE - MESS - DAY-SCHOLAR LUNCH
		API_URN_FRANCHISE_HOSTEL_LUNCH_ENROLLMENT_TABLE_DATA: "franchise/hostel-lunch-enrollment-table-data",
		API_URN_FRANCHISE_HOSTEL_LUNCH_ENROLLMENT_STORE: "franchise/hostel-lunch-enrollment-store",
		API_URN_FRANCHISE_HOSTEL_LUNCH_ENROLLMENT_PLAN_CHANGE: "franchise/hostel-lunch-enrollment-plan-change",
		API_URN_FRANCHISE_HOSTEL_LUNCH_ENROLLMENT_END: "franchise/hostel-lunch-enrollment-end",
		API_URN_FRANCHISE_HOSTEL_LUNCH_ENROLLMENT_APPROVE: "franchise/hostel-lunch-enrollment-approve",
		API_URN_FRANCHISE_HOSTEL_LUNCH_ENROLLMENT_REJECT: "franchise/hostel-lunch-enrollment-reject",
		API_URN_FRANCHISE_HOSTEL_LUNCH_BILL_RUN_PREVIEW: "franchise/hostel-lunch-bill-run-preview",
		API_URN_FRANCHISE_HOSTEL_LUNCH_BILL_RUN_CONFIRM: "franchise/hostel-lunch-bill-run-confirm",

		// FRANCHISE - MESS - FEEDBACK
		API_URN_FRANCHISE_HOSTEL_MESS_FEEDBACK_TABLE_DATA: "franchise/hostel-mess-feedback-table-data",

		// FRANCHISE - SAFETY - ROLL CALL
		API_URN_FRANCHISE_HOSTEL_ROLLCALL_BOARD: "franchise/hostel-rollcall-board",
		API_URN_FRANCHISE_HOSTEL_ROLLCALL_OPEN: "franchise/hostel-rollcall-open",
		API_URN_FRANCHISE_HOSTEL_ROLLCALL_SHOW: "franchise/hostel-rollcall-show",
		API_URN_FRANCHISE_HOSTEL_ROLLCALL_MARK: "franchise/hostel-rollcall-mark",
		API_URN_FRANCHISE_HOSTEL_ROLLCALL_MARK_ALL_PRESENT: "franchise/hostel-rollcall-mark-all-present",
		API_URN_FRANCHISE_HOSTEL_ROLLCALL_COMPLETE: "franchise/hostel-rollcall-complete",
		API_URN_FRANCHISE_HOSTEL_ROLLCALL_SYNC: "franchise/hostel-rollcall-sync",
		API_URN_FRANCHISE_HOSTEL_ROLLCALL_TABLE_DATA: "franchise/hostel-rollcall-table-data",
		API_URN_FRANCHISE_HOSTEL_ROLLCALL_REOPEN: "franchise/hostel-rollcall-reopen",

		// FRANCHISE - SAFETY - LEAVE
		API_URN_FRANCHISE_HOSTEL_LEAVE_TABLE_DATA: "franchise/hostel-leave-table-data",
		API_URN_FRANCHISE_HOSTEL_LEAVE_INBOX: "franchise/hostel-leave-inbox",
		API_URN_FRANCHISE_HOSTEL_LEAVE_SHOW: "franchise/hostel-leave-show",
		API_URN_FRANCHISE_HOSTEL_LEAVE_STORE: "franchise/hostel-leave-store",
		API_URN_FRANCHISE_HOSTEL_LEAVE_APPROVE: "franchise/hostel-leave-approve",
		API_URN_FRANCHISE_HOSTEL_LEAVE_REJECT: "franchise/hostel-leave-reject",
		API_URN_FRANCHISE_HOSTEL_LEAVE_CANCEL: "franchise/hostel-leave-cancel",
		API_URN_FRANCHISE_HOSTEL_LEAVE_BALANCE: "franchise/hostel-leave-balance",
		API_URN_FRANCHISE_HOSTEL_LEAVE_UPDATE: "franchise/hostel-leave-update",
		API_URN_FRANCHISE_HOSTEL_LEAVE_DESTROY: "franchise/hostel-leave-destroy",

		// FRANCHISE - SAFETY - GATE
		API_URN_FRANCHISE_HOSTEL_GATE_SCAN: "franchise/hostel-gate-scan",
		API_URN_FRANCHISE_HOSTEL_GATE_EXIT: "franchise/hostel-gate-exit",
		API_URN_FRANCHISE_HOSTEL_GATE_RETURN: "franchise/hostel-gate-return",
		API_URN_FRANCHISE_HOSTEL_GATE_EMERGENCY_EXIT: "franchise/hostel-gate-emergency-exit",
		API_URN_FRANCHISE_HOSTEL_GATE_LOG_TABLE_DATA: "franchise/hostel-gate-log-table-data",

		// FRANCHISE - HOSTEL LIFE - ROUTINE
		API_URN_FRANCHISE_HOSTEL_ROUTINE_SHOW: "franchise/hostel-routine-show",
		API_URN_FRANCHISE_HOSTEL_ROUTINE_UPDATE: "franchise/hostel-routine-update",

		// FRANCHISE - HOSTEL LIFE - ACTIVITIES
		API_URN_FRANCHISE_HOSTEL_ACTIVITY_TABLE_DATA: "franchise/hostel-activity-table-data",
		API_URN_FRANCHISE_HOSTEL_ACTIVITY_SHOW: "franchise/hostel-activity-show",
		API_URN_FRANCHISE_HOSTEL_ACTIVITY_STORE: "franchise/hostel-activity-store",
		API_URN_FRANCHISE_HOSTEL_ACTIVITY_CHANGE_STATUS: "franchise/hostel-activity-change-status",
		API_URN_FRANCHISE_HOSTEL_ACTIVITY_DESTROY: "franchise/hostel-activity-destroy",
		API_URN_FRANCHISE_HOSTEL_ACTIVITY_ELIGIBLE_STUDENTS: "franchise/hostel-activity-eligible-students",
		API_URN_FRANCHISE_HOSTEL_ACTIVITY_ENROLL: "franchise/hostel-activity-enroll",
		API_URN_FRANCHISE_HOSTEL_ACTIVITY_ENROLLMENT_UPDATE: "franchise/hostel-activity-enrollment-update",
		API_URN_FRANCHISE_HOSTEL_ACTIVITY_ATTENDANCE: "franchise/hostel-activity-attendance",
		API_URN_FRANCHISE_HOSTEL_ACTIVITY_ATTENDANCE_MARK: "franchise/hostel-activity-attendance-mark",
		API_URN_FRANCHISE_HOSTEL_ACTIVITY_OUTING_DEPART: "franchise/hostel-activity-outing-depart",
		API_URN_FRANCHISE_HOSTEL_ACTIVITY_OUTING_RETURN: "franchise/hostel-activity-outing-return",
		API_URN_FRANCHISE_HOSTEL_ACTIVITY_REMARK_STORE: "franchise/hostel-activity-remark-store",
		API_URN_FRANCHISE_HOSTEL_STUDENT_ACTIVITIES: "franchise/hostel-student-activities",
		API_URN_FRANCHISE_HOSTEL_ACTIVITY_CONSENT_REMIND: "franchise/hostel-activity-consent-remind",

		// FRANCHISE - HOSTEL LIFE - CALENDAR
		API_URN_FRANCHISE_HOSTEL_CALENDAR: "franchise/hostel-calendar",

		// FRANCHISE - REGISTERS - GUARDIANS
		API_URN_FRANCHISE_HOSTEL_GUARDIAN_TABLE_DATA: "franchise/hostel-guardian-table-data",
		API_URN_FRANCHISE_HOSTEL_GUARDIAN_STORE: "franchise/hostel-guardian-store",
		API_URN_FRANCHISE_HOSTEL_GUARDIAN_DECIDE: "franchise/hostel-guardian-decide",
		API_URN_FRANCHISE_HOSTEL_GUARDIAN_CHANGE_STATUS: "franchise/hostel-guardian-change-status",

		// FRANCHISE - REGISTERS - VISITS
		API_URN_FRANCHISE_HOSTEL_VISITING_RULE_SHOW: "franchise/hostel-visiting-rule-show",
		API_URN_FRANCHISE_HOSTEL_VISITING_RULE_UPDATE: "franchise/hostel-visiting-rule-update",
		API_URN_FRANCHISE_HOSTEL_VISIT_BOARD: "franchise/hostel-visit-board",
		API_URN_FRANCHISE_HOSTEL_VISIT_CHECK: "franchise/hostel-visit-check",
		API_URN_FRANCHISE_HOSTEL_VISIT_ENTRY: "franchise/hostel-visit-entry",
		API_URN_FRANCHISE_HOSTEL_VISIT_EXIT: "franchise/hostel-visit-exit",
		API_URN_FRANCHISE_HOSTEL_VISIT_TABLE_DATA: "franchise/hostel-visit-table-data",

		// FRANCHISE - REGISTERS - COMPLAINTS
		API_URN_FRANCHISE_HOSTEL_COMPLAINT_CATEGORY_TABLE_DATA: "franchise/hostel-complaint-category-table-data",
		API_URN_FRANCHISE_HOSTEL_COMPLAINT_CATEGORY_DROPDOWN: "franchise/hostel-complaint-category-dropdown",
		API_URN_FRANCHISE_HOSTEL_COMPLAINT_CATEGORY_STORE: "franchise/hostel-complaint-category-store",
		API_URN_FRANCHISE_HOSTEL_COMPLAINT_CATEGORY_UPDATE: "franchise/hostel-complaint-category-update",
		API_URN_FRANCHISE_HOSTEL_COMPLAINT_CATEGORY_CHANGE_STATUS: "franchise/hostel-complaint-category-change-status",
		API_URN_FRANCHISE_HOSTEL_COMPLAINT_CATEGORY_DESTROY: "franchise/hostel-complaint-category-destroy",
		API_URN_FRANCHISE_HOSTEL_COMPLAINT_TABLE_DATA: "franchise/hostel-complaint-table-data",
		API_URN_FRANCHISE_HOSTEL_COMPLAINT_SHOW: "franchise/hostel-complaint-show",
		API_URN_FRANCHISE_HOSTEL_COMPLAINT_STORE: "franchise/hostel-complaint-store",
		API_URN_FRANCHISE_HOSTEL_COMPLAINT_UPDATE_STATUS: "franchise/hostel-complaint-update-status",
		API_URN_FRANCHISE_HOSTEL_COMPLAINT_BLOCK: "franchise/hostel-complaint-block",
		API_URN_FRANCHISE_HOSTEL_COMPLAINT_UPDATE: "franchise/hostel-complaint-update",

		// FRANCHISE - REGISTERS - SICK BAY
		API_URN_FRANCHISE_HOSTEL_SICKBAY_TABLE_DATA: "franchise/hostel-sickbay-table-data",
		API_URN_FRANCHISE_HOSTEL_SICKBAY_STORE: "franchise/hostel-sickbay-store",
		API_URN_FRANCHISE_HOSTEL_SICKBAY_DISCHARGE: "franchise/hostel-sickbay-discharge",
		API_URN_FRANCHISE_HOSTEL_SICKBAY_ARCHIVE: "franchise/hostel-sickbay-archive",

		// STUDENT - PARENT APP
		API_URN_STUDENT_HOSTEL_OPTIONS: "student/hostel-options",
		API_URN_STUDENT_HOSTEL_MY_HOSTEL: "student/hostel-my-hostel",
		API_URN_STUDENT_HOSTEL_REQUEST_STORE: "student/hostel-request-store",
		API_URN_STUDENT_HOSTEL_REQUEST_CANCEL: "student/hostel-request-cancel",
		API_URN_STUDENT_HOSTEL_FEES: "student/hostel-fees",
		API_URN_STUDENT_HOSTEL_WALLET: "student/hostel-wallet",
		API_URN_STUDENT_HOSTEL_MENU: "student/hostel-menu",
		API_URN_STUDENT_HOSTEL_LUNCH: "student/hostel-lunch",
		API_URN_STUDENT_HOSTEL_LUNCH_REQUEST: "student/hostel-lunch-request",
		API_URN_STUDENT_HOSTEL_MESS_FEEDBACK_STORE: "student/hostel-mess-feedback-store",
		API_URN_STUDENT_HOSTEL_LEAVE: "student/hostel-leave",
		API_URN_STUDENT_HOSTEL_LEAVE_STORE: "student/hostel-leave-store",
		API_URN_STUDENT_HOSTEL_LEAVE_APPROVE: "student/hostel-leave-approve",
		API_URN_STUDENT_HOSTEL_LEAVE_REJECT: "student/hostel-leave-reject",
		API_URN_STUDENT_HOSTEL_LEAVE_CANCEL: "student/hostel-leave-cancel",
		API_URN_STUDENT_HOSTEL_ROUTINE: "student/hostel-routine",
		API_URN_STUDENT_HOSTEL_ACTIVITY: "student/hostel-activity",
		API_URN_STUDENT_HOSTEL_ACTIVITY_REQUEST: "student/hostel-activity-request",
		API_URN_STUDENT_HOSTEL_ACTIVITY_CONSENT: "student/hostel-activity-consent",
		API_URN_STUDENT_HOSTEL_GUARDIAN_LIST: "student/hostel-guardian-list",
		API_URN_STUDENT_HOSTEL_GUARDIAN_REQUEST: "student/hostel-guardian-request",
		API_URN_STUDENT_HOSTEL_VISIT_SLOTS: "student/hostel-visit-slots",
		API_URN_STUDENT_HOSTEL_VISIT_BOOK: "student/hostel-visit-book",
		API_URN_STUDENT_HOSTEL_VISIT_CANCEL: "student/hostel-visit-cancel",
		API_URN_STUDENT_HOSTEL_VISIT_LIST: "student/hostel-visit-list",
		API_URN_STUDENT_HOSTEL_COMPLAINT_LIST: "student/hostel-complaint-list",
		API_URN_STUDENT_HOSTEL_COMPLAINT_SHOW: "student/hostel-complaint-show",
		API_URN_STUDENT_HOSTEL_COMPLAINT_STORE: "student/hostel-complaint-store",
		API_URN_STUDENT_HOSTEL_COMPLAINT_ACTION: "student/hostel-complaint-action",
		API_URN_STUDENT_HOSTEL_HEALTH: "student/hostel-health",
		API_URN_STUDENT_HOSTEL_FINES: "student/hostel-fines",
		API_URN_STUDENT_HOSTEL_WALLET_BILLS: "student/hostel-wallet-bills",
		API_URN_STUDENT_HOSTEL_WALLET_PAY: "student/hostel-wallet-pay",
		API_URN_STUDENT_HOSTEL_WALLET_AUTO: "student/hostel-wallet-auto"
	};

	const config_form_builder = {
		// Form Builder — franchise panel › Forms (ec-microservices docs/modules/formBuilder/API.md)
		API_URN_FRANCHISE_FORM_BUILDER_FIELD_TABLE_DATA: "franchise/form-builder-field-table-data",
		API_URN_FRANCHISE_FORM_BUILDER_FIELD_SHOW: "franchise/form-builder-field-show",
		API_URN_FRANCHISE_FORM_BUILDER_FIELD_LIST: "franchise/form-builder-field-list",
		API_URN_FRANCHISE_FORM_BUILDER_FIELD_STORE: "franchise/form-builder-field-store",
		API_URN_FRANCHISE_FORM_BUILDER_FIELD_UPDATE: "franchise/form-builder-field-update",
		API_URN_FRANCHISE_FORM_BUILDER_FIELD_DUPLICATE: "franchise/form-builder-field-duplicate",
		API_URN_FRANCHISE_FORM_BUILDER_FIELD_DESTROY: "franchise/form-builder-field-destroy",
		API_URN_FRANCHISE_FORM_BUILDER_FORM_TABLE_DATA: "franchise/form-builder-form-table-data",
		API_URN_FRANCHISE_FORM_BUILDER_FORM_SHOW: "franchise/form-builder-form-show",
		API_URN_FRANCHISE_FORM_BUILDER_FORM_DROPDOWN: "franchise/form-builder-form-dropdown",
		API_URN_FRANCHISE_FORM_BUILDER_FORM_STORE: "franchise/form-builder-form-store",
		API_URN_FRANCHISE_FORM_BUILDER_FORM_UPDATE: "franchise/form-builder-form-update",
		API_URN_FRANCHISE_FORM_BUILDER_FORM_DUPLICATE: "franchise/form-builder-form-duplicate",
		API_URN_FRANCHISE_FORM_BUILDER_FORM_SET_DEFAULT: "franchise/form-builder-form-set-default",
		API_URN_FRANCHISE_FORM_BUILDER_FORM_DESTROY: "franchise/form-builder-form-destroy",
		API_URN_FRANCHISE_FORM_BUILDER_BRANCH_TABLE_DATA: "franchise/form-builder-branch-table-data",
		API_URN_FRANCHISE_FORM_BUILDER_BRANCH_ASSIGN: "franchise/form-builder-branch-assign",
		API_URN_FRANCHISE_FORM_BUILDER_BRANCH_LINK_REGENERATE: "franchise/form-builder-branch-link-regenerate",
		// Branch forms — a branch (or the franchise for it) filling in its form (docs/modules/formBuilder/BRANCH_FORMS.md)
		API_URN_ADMIN_FORM_BUILDER_BRANCH_FORM: "form-builder-branch-form",
		API_URN_FRANCHISE_FORM_BUILDER_BRANCH_FORM: "franchise/form-builder-branch-form",
		API_URN_ADMIN_FORM_BUILDER_STUDENT_STORE: "form-builder-student-store",
		API_URN_FRANCHISE_FORM_BUILDER_STUDENT_STORE: "franchise/form-builder-student-store"
	};

	const config_expense_manager = {
		// Expense Manager — branch Administration › Expense Manager (ec-microservices docs/modules/expenseManager/API.md)
		API_URN_EXPENSE_MANAGER_CONTEXT_ADMIN: "expense-manager-context",
		API_URN_EXPENSE_MANAGER_DASHBOARD_ADMIN: "expense-manager-dashboard",
		API_URN_EXPENSE_MANAGER_CATEGORY_LIST_ADMIN: "expense-manager-category-list",
		API_URN_EXPENSE_MANAGER_CATEGORY_STORE_ADMIN: "expense-manager-category-store",
		API_URN_EXPENSE_MANAGER_CATEGORY_UPDATE_ADMIN: "expense-manager-category-update",
		API_URN_EXPENSE_MANAGER_CATEGORY_ARCHIVE_ADMIN: "expense-manager-category-archive",
		API_URN_EXPENSE_MANAGER_APPROVAL_SETTING_SHOW_ADMIN: "expense-manager-approval-setting-show",
		API_URN_EXPENSE_MANAGER_APPROVAL_SETTING_UPDATE_ADMIN: "expense-manager-approval-setting-update",
		API_URN_EXPENSE_MANAGER_STAFF_DROPDOWN_ADMIN: "expense-manager-staff-dropdown",
		API_URN_EXPENSE_MANAGER_DESIGNATION_DROPDOWN_ADMIN: "expense-manager-designation-dropdown",
		API_URN_EXPENSE_MANAGER_EXPENSE_TABLE_DATA_ADMIN: "expense-manager-expense-table-data",
		API_URN_EXPENSE_MANAGER_EXPENSE_EXPORT_ADMIN: "expense-manager-expense-export",
		API_URN_EXPENSE_MANAGER_EXPENSE_SHOW_ADMIN: "expense-manager-expense-show",
		API_URN_EXPENSE_MANAGER_EXPENSE_STORE_ADMIN: "expense-manager-expense-store",
		API_URN_EXPENSE_MANAGER_EXPENSE_UPDATE_ADMIN: "expense-manager-expense-update",
		API_URN_EXPENSE_MANAGER_EXPENSE_DESTROY_ADMIN: "expense-manager-expense-destroy",
		API_URN_EXPENSE_MANAGER_EXPENSE_SUBMIT_ADMIN: "expense-manager-expense-submit",
		API_URN_EXPENSE_MANAGER_EXPENSE_WITHDRAW_ADMIN: "expense-manager-expense-withdraw",
		API_URN_EXPENSE_MANAGER_APPROVAL_TABLE_DATA_ADMIN: "expense-manager-approval-table-data",
		API_URN_EXPENSE_MANAGER_EXPENSE_APPROVE_ADMIN: "expense-manager-expense-approve",
		API_URN_EXPENSE_MANAGER_EXPENSE_REJECT_ADMIN: "expense-manager-expense-reject",
		API_URN_EXPENSE_MANAGER_EXPENSE_RETURN_ADMIN: "expense-manager-expense-return",
		API_URN_EXPENSE_MANAGER_EXPENSE_CANCEL_ADMIN: "expense-manager-expense-cancel",
		API_URN_EXPENSE_MANAGER_ATTACHMENT_STORE_ADMIN: "expense-manager-attachment-store",
		API_URN_EXPENSE_MANAGER_ATTACHMENT_DESTROY_ADMIN: "expense-manager-attachment-destroy",
		API_URN_EXPENSE_MANAGER_PAYMENT_TABLE_DATA_ADMIN: "expense-manager-payment-table-data",
		API_URN_EXPENSE_MANAGER_PAYMENT_STORE_ADMIN: "expense-manager-payment-store",
		API_URN_EXPENSE_MANAGER_PAYMENT_REVERSE_ADMIN: "expense-manager-payment-reverse"
	};

	const config_ai_text = {
		// AI Text - rephrasing with AI, school and franchise logins (ec-microservices docs/modules/aiText/API.md)
		API_URN_AI_TEXT_MODULE_LIST: "ai-modules",
		API_URN_AI_TEXT_ENHANCE: "enhance-text",
		API_URN_AI_TEXT_ENHANCE_CHANGE: "enhance-text-change",
		API_URN_AI_TEXT_ENHANCE_OUTCOME: "enhance-text-outcome"
	};

	const config_staff_evaluation = {
		// Staff Evaluation, Head Office
		API_URN_STAFF_EVALUATION_CONTEXT_FRANCHISE: "franchise/staff-evaluation-context",
		API_URN_STAFF_EVALUATION_FORM_LIST_FRANCHISE: "franchise/staff-evaluation-form-list",
		API_URN_STAFF_EVALUATION_FORM_SHOW_FRANCHISE: "franchise/staff-evaluation-form-show",
		API_URN_STAFF_EVALUATION_FORM_OPTIONS_FRANCHISE: "franchise/staff-evaluation-form-options",
		API_URN_STAFF_EVALUATION_FORM_PREPARE_FRANCHISE: "franchise/staff-evaluation-form-prepare",
		API_URN_STAFF_EVALUATION_FORM_STORE_FRANCHISE: "franchise/staff-evaluation-form-store",
		API_URN_STAFF_EVALUATION_FORM_UPDATE_FRANCHISE: "franchise/staff-evaluation-form-update",
		API_URN_STAFF_EVALUATION_FORM_PUBLISH_FRANCHISE: "franchise/staff-evaluation-form-publish",
		API_URN_STAFF_EVALUATION_FORM_COPY_FRANCHISE: "franchise/staff-evaluation-form-copy",
		API_URN_STAFF_EVALUATION_FORM_ARCHIVE_FRANCHISE: "franchise/staff-evaluation-form-archive",
		API_URN_STAFF_EVALUATION_FORM_RESTORE_FRANCHISE: "franchise/staff-evaluation-form-restore",
		API_URN_STAFF_EVALUATION_FORM_DESTROY_FRANCHISE: "franchise/staff-evaluation-form-destroy",
		API_URN_STAFF_EVALUATION_SETTING_SHOW_FRANCHISE: "franchise/staff-evaluation-setting-show",
		API_URN_STAFF_EVALUATION_SETTING_UPDATE_FRANCHISE: "franchise/staff-evaluation-setting-update",
		API_URN_STAFF_EVALUATION_BRANCH_TABLE_DATA_FRANCHISE: "franchise/staff-evaluation-branch-table-data",
		API_URN_STAFF_EVALUATION_BRANCH_FORMS_CHANGE_FRANCHISE: "franchise/staff-evaluation-branch-forms-change",
		API_URN_STAFF_EVALUATION_ROUND_LIST_FRANCHISE: "franchise/staff-evaluation-round-list",
		API_URN_STAFF_EVALUATION_ROUND_SHOW_FRANCHISE: "franchise/staff-evaluation-round-show",
		API_URN_STAFF_EVALUATION_ROUND_OPTIONS_FRANCHISE: "franchise/staff-evaluation-round-options",
		API_URN_STAFF_EVALUATION_ROUND_STORE_FRANCHISE: "franchise/staff-evaluation-round-store",
		API_URN_STAFF_EVALUATION_ROUND_UPDATE_FRANCHISE: "franchise/staff-evaluation-round-update",
		API_URN_STAFF_EVALUATION_ROUND_DESTROY_FRANCHISE: "franchise/staff-evaluation-round-destroy",
		API_URN_STAFF_EVALUATION_ROUND_START_FRANCHISE: "franchise/staff-evaluation-round-start",
		API_URN_STAFF_EVALUATION_ROUND_EXTEND_FRANCHISE: "franchise/staff-evaluation-round-extend",
		API_URN_STAFF_EVALUATION_EVALUATOR_LIST_FRANCHISE: "franchise/staff-evaluation-evaluator-list",
		API_URN_STAFF_EVALUATION_EVALUATOR_DROPDOWN_FRANCHISE: "franchise/staff-evaluation-evaluator-dropdown",
		API_URN_STAFF_EVALUATION_EVALUATOR_UPDATE_FRANCHISE: "franchise/staff-evaluation-evaluator-update",
		API_URN_STAFF_EVALUATION_EVALUATOR_SHEET_FRANCHISE: "franchise/staff-evaluation-evaluator-sheet",
		API_URN_STAFF_EVALUATION_EVALUATOR_IMPORT_FRANCHISE: "franchise/staff-evaluation-evaluator-import",
		API_URN_STAFF_EVALUATION_LATE_JOINER_ADD_FRANCHISE: "franchise/staff-evaluation-late-joiner-add",
		API_URN_STAFF_EVALUATION_LIST_FRANCHISE: "franchise/staff-evaluation-list",
		API_URN_STAFF_EVALUATION_SHOW_FRANCHISE: "franchise/staff-evaluation-show",
		API_URN_STAFF_EVALUATION_PART_SAVE_FRANCHISE: "franchise/staff-evaluation-part-save",
		API_URN_STAFF_EVALUATION_PART_SIGN_FRANCHISE: "franchise/staff-evaluation-part-sign",
		API_URN_STAFF_EVALUATION_RATING_CHANGE_FRANCHISE: "franchise/staff-evaluation-rating-change",
		API_URN_STAFF_EVALUATION_PART_SEND_BACK_FRANCHISE: "franchise/staff-evaluation-part-send-back",
		API_URN_STAFF_EVALUATION_SIGN_OFF_FRANCHISE: "franchise/staff-evaluation-sign-off",
		API_URN_STAFF_EVALUATION_CLOSE_FRANCHISE: "franchise/staff-evaluation-close",
		API_URN_STAFF_EVALUATION_REOPEN_FRANCHISE: "franchise/staff-evaluation-reopen",

		// Staff Evaluation, school admin
		API_URN_STAFF_EVALUATION_CONTEXT_ADMIN: "staff-evaluation-context",
		API_URN_STAFF_EVALUATION_FORM_LIST_ADMIN: "staff-evaluation-form-list",
		API_URN_STAFF_EVALUATION_FORM_SHOW_ADMIN: "staff-evaluation-form-show",
		API_URN_STAFF_EVALUATION_FORM_OPTIONS_ADMIN: "staff-evaluation-form-options",
		API_URN_STAFF_EVALUATION_PERSON_DROPDOWN_ADMIN: "staff-evaluation-person-dropdown",
		API_URN_STAFF_EVALUATION_FORM_PREPARE_ADMIN: "staff-evaluation-form-prepare",
		API_URN_STAFF_EVALUATION_FORM_STORE_ADMIN: "staff-evaluation-form-store",
		API_URN_STAFF_EVALUATION_FORM_UPDATE_ADMIN: "staff-evaluation-form-update",
		API_URN_STAFF_EVALUATION_FORM_PUBLISH_ADMIN: "staff-evaluation-form-publish",
		API_URN_STAFF_EVALUATION_FORM_COPY_ADMIN: "staff-evaluation-form-copy",
		API_URN_STAFF_EVALUATION_FORM_ARCHIVE_ADMIN: "staff-evaluation-form-archive",
		API_URN_STAFF_EVALUATION_FORM_RESTORE_ADMIN: "staff-evaluation-form-restore",
		API_URN_STAFF_EVALUATION_FORM_DESTROY_ADMIN: "staff-evaluation-form-destroy",
		API_URN_STAFF_EVALUATION_SETTING_SHOW_ADMIN: "staff-evaluation-setting-show",
		API_URN_STAFF_EVALUATION_SETTING_UPDATE_ADMIN: "staff-evaluation-setting-update",
		API_URN_STAFF_EVALUATION_BRANCH_TABLE_DATA_ADMIN: "staff-evaluation-branch-table-data",
		API_URN_STAFF_EVALUATION_ROUND_LIST_ADMIN: "staff-evaluation-round-list",
		API_URN_STAFF_EVALUATION_ROUND_SHOW_ADMIN: "staff-evaluation-round-show",
		API_URN_STAFF_EVALUATION_ROUND_OPTIONS_ADMIN: "staff-evaluation-round-options",
		API_URN_STAFF_EVALUATION_ROUND_STORE_ADMIN: "staff-evaluation-round-store",
		API_URN_STAFF_EVALUATION_ROUND_UPDATE_ADMIN: "staff-evaluation-round-update",
		API_URN_STAFF_EVALUATION_ROUND_DESTROY_ADMIN: "staff-evaluation-round-destroy",
		API_URN_STAFF_EVALUATION_ROUND_START_ADMIN: "staff-evaluation-round-start",
		API_URN_STAFF_EVALUATION_ROUND_EXTEND_ADMIN: "staff-evaluation-round-extend",
		API_URN_STAFF_EVALUATION_EVALUATOR_LIST_ADMIN: "staff-evaluation-evaluator-list",
		API_URN_STAFF_EVALUATION_EVALUATOR_DROPDOWN_ADMIN: "staff-evaluation-evaluator-dropdown",
		API_URN_STAFF_EVALUATION_EVALUATOR_UPDATE_ADMIN: "staff-evaluation-evaluator-update",
		API_URN_STAFF_EVALUATION_EVALUATOR_SHEET_ADMIN: "staff-evaluation-evaluator-sheet",
		API_URN_STAFF_EVALUATION_EVALUATOR_IMPORT_ADMIN: "staff-evaluation-evaluator-import",
		API_URN_STAFF_EVALUATION_LATE_JOINER_ADD_ADMIN: "staff-evaluation-late-joiner-add",
		API_URN_STAFF_EVALUATION_LIST_ADMIN: "staff-evaluation-list",
		API_URN_STAFF_EVALUATION_SHOW_ADMIN: "staff-evaluation-show",
		API_URN_STAFF_EVALUATION_PART_SAVE_ADMIN: "staff-evaluation-part-save",
		API_URN_STAFF_EVALUATION_PART_SIGN_ADMIN: "staff-evaluation-part-sign",
		API_URN_STAFF_EVALUATION_RATING_CHANGE_ADMIN: "staff-evaluation-rating-change",
		API_URN_STAFF_EVALUATION_PART_SEND_BACK_ADMIN: "staff-evaluation-part-send-back",
		API_URN_STAFF_EVALUATION_SIGN_OFF_ADMIN: "staff-evaluation-sign-off",
		API_URN_STAFF_EVALUATION_CLOSE_ADMIN: "staff-evaluation-close",
		API_URN_STAFF_EVALUATION_REOPEN_ADMIN: "staff-evaluation-reopen",
		API_URN_STAFF_EVALUATION_SELF_RATING_SHOW_ADMIN: "staff-evaluation-self-rating-show",
		API_URN_STAFF_EVALUATION_SELF_RATING_SAVE_ADMIN: "staff-evaluation-self-rating-save",
		API_URN_STAFF_EVALUATION_SELF_RATING_SUBMIT_ADMIN: "staff-evaluation-self-rating-submit",
		API_URN_STAFF_EVALUATION_RESULT_LIST_ADMIN: "staff-evaluation-result-list",
		API_URN_STAFF_EVALUATION_RESULT_SHOW_ADMIN: "staff-evaluation-result-show",
		API_URN_STAFF_EVALUATION_RESULT_COMMENT_ADMIN: "staff-evaluation-result-comment",
		API_URN_STAFF_EVALUATION_RESULT_ACKNOWLEDGE_ADMIN: "staff-evaluation-result-acknowledge"
	};
	const config_branch_performance = {
		// Branch Performance Overview, Phase 1 (ec-microservices docs/modules/branchPerformance/API.md)
		API_URN_BRANCH_PERFORMANCE_EDITION_TABLE_DATA: "branch-performance-edition-table-data",
		API_URN_BRANCH_PERFORMANCE_EDITION_UPDATE: "branch-performance-edition-update",
		API_URN_BRANCH_PERFORMANCE_CONTEXT_FRANCHISE: "franchise/branch-performance-context",
		API_URN_BRANCH_PERFORMANCE_CONTEXT_ADMIN: "branch-performance-context",
		API_URN_BRANCH_PERFORMANCE_CENTER_TABLE_DATA_FRANCHISE: "franchise/branch-performance-center-table-data",
		API_URN_BRANCH_PERFORMANCE_CENTER_COUNTS_FRANCHISE: "franchise/branch-performance-center-counts",
		API_URN_BRANCH_PERFORMANCE_CENTER_EXPORT_FRANCHISE: "franchise/branch-performance-center-export",
		API_URN_BRANCH_PERFORMANCE_CENTER_DROPDOWN_FRANCHISE: "franchise/branch-performance-center-dropdown",
		API_URN_BRANCH_PERFORMANCE_CENTER_BRANCH_DROPDOWN_FRANCHISE: "franchise/branch-performance-center-branch-dropdown",
		API_URN_BRANCH_PERFORMANCE_CENTER_SHOW_FRANCHISE: "franchise/branch-performance-center-show",
		API_URN_BRANCH_PERFORMANCE_CENTER_SHOW_ADMIN: "branch-performance-center-show",
		API_URN_BRANCH_PERFORMANCE_CENTER_HEAD_DROPDOWN_FRANCHISE: "franchise/branch-performance-center-head-dropdown",
		API_URN_BRANCH_PERFORMANCE_CENTER_STORE_FRANCHISE: "franchise/branch-performance-center-store",
		API_URN_BRANCH_PERFORMANCE_CENTER_UPDATE_FRANCHISE: "franchise/branch-performance-center-update",
		API_URN_BRANCH_PERFORMANCE_CENTER_CHANGE_STATUS_FRANCHISE: "franchise/branch-performance-center-change-status",
		API_URN_BRANCH_PERFORMANCE_CENTER_TIMELINE_FRANCHISE: "franchise/branch-performance-center-timeline",
		API_URN_BRANCH_PERFORMANCE_CENTER_TIMELINE_ADMIN: "branch-performance-center-timeline",
		API_URN_BRANCH_PERFORMANCE_CUSTOM_FIELD_LIST_FRANCHISE: "franchise/branch-performance-custom-field-list",
		API_URN_BRANCH_PERFORMANCE_CUSTOM_FIELD_STORE_FRANCHISE: "franchise/branch-performance-custom-field-store",
		API_URN_BRANCH_PERFORMANCE_CUSTOM_FIELD_UPDATE_FRANCHISE: "franchise/branch-performance-custom-field-update",
		API_URN_BRANCH_PERFORMANCE_CUSTOM_FIELD_DESTROY_FRANCHISE: "franchise/branch-performance-custom-field-destroy",
		API_URN_BRANCH_PERFORMANCE_IMPORT_TEMPLATE_FRANCHISE: "franchise/branch-performance-import-template",
		API_URN_BRANCH_PERFORMANCE_IMPORT_PREVIEW_FRANCHISE: "franchise/branch-performance-import-preview",
		API_URN_BRANCH_PERFORMANCE_IMPORT_COMMIT_FRANCHISE: "franchise/branch-performance-import-commit",
		API_URN_BRANCH_PERFORMANCE_SETUP_CHECKLIST_FRANCHISE: "franchise/branch-performance-setup-checklist",
		API_URN_BRANCH_PERFORMANCE_SETUP_ASSIGNEE_DROPDOWN_FRANCHISE: "franchise/branch-performance-setup-assignee-dropdown",
		API_URN_BRANCH_PERFORMANCE_SETUP_STEP_ASSIGN_FRANCHISE: "franchise/branch-performance-setup-step-assign",
		API_URN_BRANCH_PERFORMANCE_SETUP_STEP_DONE_FRANCHISE: "franchise/branch-performance-setup-step-done",
		API_URN_BRANCH_PERFORMANCE_DESIGNATION_ROLE_LIST_FRANCHISE: "franchise/branch-performance-designation-role-list",
		API_URN_BRANCH_PERFORMANCE_DESIGNATION_ROLE_UPDATE_FRANCHISE: "franchise/branch-performance-designation-role-update"
	};
	//////////////////////////////Configration END//////////////////////////////

	///////////////////////////Shared Dependency START//////////////////////////

	// Packages (Modules that are imported from outside this project)
	Lib.Utils = require("../packages/utils");
	Lib.HttpHandler = require("../packages/http-nodejs")(Lib, http_config);
	// Lib.Money = require('../packages/money')(Lib, config_money);
	// Lib.Geo = require('../packages/geo')(Lib, {});
	// Lib.GeoGoogle = require('../packages/geo-google')(Lib, {});

	////////////////////////////Shared Dependency END///////////////////////////

	/////////////////////////////Project Modules START//////////////////////////

	// Internal Dependencies (Modules that are built inside this project)

	// Shared Internal Dependencies (Modules that are built inside this project)
	Lib.Commons = require("./commons")(Lib, config_shared);

	// Core Modules

	Lib.ProgressReport = require("../core_modules/progress-report")(
		Lib,
		config_progress_report
	);

	Lib.Bustracking = require("../core_modules/bustracking")(Lib, config_bustracking);
	Lib.Stats = require("../core_modules/stats")(Lib, config_stats);
	Lib.Enquiry = require("../core_modules/enquiry")(Lib, config_enquiry);

	Lib.TransferCertificate = require("../core_modules/transfer-certificate")(Lib, config_transfer_certificate);

	Lib.TeacherComment = require("../core_modules/teacher-comment")(
		Lib,
		config_teacherComment
	);
	Lib.Feedback = require("../core_modules/feedback")(Lib, config_feedback);
	Lib.ReportCenter = require("../core_modules/report-center")(Lib, report_center);
	Lib.Authentication = require("../core_modules/authentication")(
		Lib,
		config_auth
	);
	Lib.MealCalendar = require("../core_modules/meal-calendar")(
		Lib,
		config_mealcalendar
	);

	Lib.VirtualMeet = require("../core_modules/virtual-meet")(Lib, config_meet);

	Lib.Notification = require("../core_modules/notification")(Lib, config_notification);

	Lib.Holiday = require("../core_modules/holiday")(Lib, config_holiday);

	Lib.Dropdown = require("../core_modules/dropdown")(Lib, config_dropdown);

	Lib.Attendance = require("../core_modules/attendance")(
		Lib,
		config_attendance
	);
	Lib.Curriculum = require("../core_modules/Curriculum")(
		Lib,
		config_curriculum
	);
	Lib.CurriculumProvider = require("../core_modules/CurriculumProvider")(
		Lib,
		curriculum_provider
	);
	Lib.Certificate = require("../core_modules/certificate")(
		Lib,
		config_certificate
	);
	Lib.Diary = require("../core_modules/diary")(Lib, config_diary);

	Lib.Insta = require("../core_modules/insta")(Lib, config_insta);

	Lib.ActivityCenter = require("../core_modules/activity-center")(Lib, config_activity_center);

	Lib.Birthday = require("../core_modules/birthday")(Lib, config_birthday);

	Lib.Videos = require("../core_modules/videos")(Lib, config_videos);

	Lib.Payroll = require("../core_modules/payroll")(Lib, config_payroll);

	Lib.Gallery = require("../core_modules/gallery")(Lib, config_gallery);

	Lib.Homework = require("../core_modules/homework")(Lib, config_homework);

	Lib.Elearning = require("../core_modules/e-learning")(Lib, config_e_learning);

	Lib.Staff = require("../core_modules/staff")(Lib, config_staff);

	Lib.Event = require("../core_modules/event")(Lib, config_events);

	Lib.Daycare = require("../core_modules/daycare")(Lib, config_daycare);

	Lib.Configuration = require("../core_modules/configuration")(
		Lib,
		config_configuration
	);

	Lib.Student = require("../core_modules/student")(Lib, config_student);

	Lib.Fee = require("../core_modules/fee")(Lib, config_fee);

	Lib.OurProgram = require("../core_modules/our-program")(
		Lib,
		config_our_program
	);

	Lib.AboutusSection = require("../core_modules/aboutus-section")(
		Lib,
		config_aboutus_section
	);

	Lib.Testimonial = require("../core_modules/testimonial")(
		Lib,
		config_testimonial
	);

	Lib.Seo = require("../core_modules/seo")(Lib, config_seo);

	Lib.SettingAccount = require("../core_modules/setting/account")(
		Lib,
		config_setting_account
	);

	Lib.PageContent = require("../core_modules/page-content")(
		Lib,
		config_page_content
	);

	Lib.SmsEmail = require("../core_modules/sms-email")(Lib, config_sms_email);

	Lib.YearManagement = require("../core_modules/year-management")(
		Lib,
		config_year_management
	);

	Lib.TimeTable = require("../core_modules/time-table")(Lib, config_time_table);

	Lib.Public = require("../core_modules/public")(Lib, config_public);

	Lib.TestReport = require("../core_modules/test-report")(
		Lib,
		config_test_report
	);

	Lib.ProfileChangeRequest = require("../core_modules/profile-change-request")(
		Lib,
		config_profile_change_request
	);

	Lib.Dashboard = require("../core_modules/dashboard")(Lib, config_dashboard);

	Lib.Offer = require("../core_modules/offer")(Lib, config_offer);

	Lib.WebsiteSetting = require("../core_modules/website-setting")(Lib, config_website_setting);

	Lib.MobileSlider = require("../core_modules/mobile-slider")(Lib, config_mobile_slider);

	Lib.Cctv = require("../core_modules/cctv")(Lib, config_cctv);

	Lib.Franchise = require("../core_modules/franchise")(Lib, config_franchise);

	Lib.StudentTransfer = require("../core_modules/student-transfer")(Lib, config_student_transfer);

	Lib.Broadcast = require("../core_modules/broadcast")(Lib, config_broadcast);

	Lib.UserActivity = require("../core_modules/user-activity")(Lib, config_user_activity);

	Lib.FeeApproval = require("../core_modules/fee-approval")(Lib, config_fee_approval);

	Lib.AttendanceLeaveApproval = require("../core_modules/attendance-leave-approval")(Lib, config_attendance_leave_approval);
	Lib.PayrollSalary = require("../core_modules/payroll-salary")(Lib, config_payroll_salary);

	Lib.DynamicDesign = require("../core_modules/dynamic-design")(Lib, config_dynamic_design);

	Lib.OnBoarding = require("../core_modules/onboarding")(Lib, config_on_boarding);

	Lib.VisitorRegister = require("../core_modules/visitor-register")(Lib, config_visitor_register);

	Lib.KitOrdering = require("../core_modules/kit-ordering")(Lib, config_kit_ordering);

	Lib.Payment = require("../core_modules/payment")(Lib, config_payment);

	Lib.MeetingRoom = require("../core_modules/meeting-room")(Lib, config_meeting_room);

	Lib.GuestFeePayment = require("../core_modules/guest-fee-payment")(Lib, config_guest_fee_payment);

	Lib.OurCenters = require("../core_modules/our-centers")(Lib, config_our_centers);

	Lib.SchoolWebsite = require("../core_modules/school-website")(Lib, config_school_website)

	Lib.Superadmin = require("../core_modules/superadmin")(Lib, config_superadmin)

	Lib.WebsitePages = require("../core_modules/website-pages")(Lib, config_website_pages)

	Lib.Communication = require("../core_modules/communication")(Lib, config_communication)

	Lib.SocialMedia = require("../core_modules/social-media")(Lib, config_social_media)

	Lib.ExamManagement = require("../core_modules/exam-management")(Lib, exam_management)
	Lib.Billing = require("../core_modules/billing-module")(Lib, config_billing)
	Lib.GatePass = require("../core_modules/gatepass")(Lib, gatepass)
	Lib.Library = require("../core_modules/library")(Lib, library)
	Lib.ZohoDesk = require("../core_modules/zoho-desk")(Lib, config_zoho_desk)
	Lib.HouseManagement = require("../core_modules/house-management")(Lib, config_house_management)
	Lib.SupportDesk = require("../core_modules/support-desk")(Lib, config_support_desk)
	Lib.HostelManagement = require("../core_modules/hostel-management")(Lib, config_hostel_management)
	Lib.FormBuilder = require("../core_modules/form-builder")(Lib, config_form_builder)
	Lib.ExpenseManager = require("../core_modules/expense-manager")(Lib, config_expense_manager)
	Lib.AiText = require("../core_modules/ai-text")(Lib, config_ai_text)
	Lib.BranchPerformance = require("../core_modules/branch-performance")(Lib, config_branch_performance)
	Lib.StaffEvaluation = require("../core_modules/staff-evaluation")(Lib, config_staff_evaluation)
	/////////////////////////////Project Modules END//////////////////////////
};

/////////////////////////// Module-Loader END ////////////////////////////////

///////////////////////////// Module Exports START /////////////////////////////
module.exports = function (shared_libs, config_app) {
	// Run Loader
	loader(shared_libs, config_app);

	// Return Public Funtions of this module
	return Lib;
}; //////////////////////////// Module Exports END //////////////////////////////
