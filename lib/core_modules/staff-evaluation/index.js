// Info: Contains Core Functions Related to Staff Evaluation (build phase 1: forms and settings)
"use strict";

// Shared Dependencies (Managed by Loader)
var Lib;

// Exclusive Dependencies
var CONFIG; // Module Configration (Managed by Loader)

/////////////////////////// Module-Loader START ////////////////////////////////

/********************************************************************
  Module Constructor and Exporter

  @param {Set} shared_libs - Reference to libraries already loaded in memory by other modules
  @param {Set} config - Module configuration in key-value pairs

  @return {Set[]} - Sub-Modules in specific Sequence
  *********************************************************************/
module.exports = function (shared_libs, config) {
	// Shared Dependencies (Managed by Main Entry Module)
	Lib = shared_libs;

	// Module Configuration
	CONFIG = config;

	// Export Public Funtions of this module
	return StaffEvaluation;
};

//////////////////////////// Module-Loader END /////////////////////////////////

// Every read depends on who is signed in: whose forms a login sees, what it may change, and
// whether the module is on at all. noCache is therefore forced on, as in support-desk: the SDK's
// 5-minute GET cache is not keyed by user and survives reloads, so it could show one login's
// forms to the next one on the same browser.
// Every call needs serverType: "node" in params; these endpoints exist only on the Node API.
// Contract: ec-microservices docs/modules/staffEvaluation/API.md.
const makeRequest = (cb, args, configKey) => {
	const params = args["params"];
	Lib.Commons.httpHandler(
		function (err, http_status, http_headers, data) {
			if (err) {
				return cb(err);
			}
			cb(false, data);
		},
		CONFIG[configKey], // api urn
		"get", // method
		params, // request-params
		args["auth"], // auth
		true // noCache
	);
};

// Writes go out as multipart POSTs, like every other write in the SDK. Arrays and objects in
// params (content, principal, branches) are sent JSON-stringified.
const makeWrite = (cb, args, configKey) => {
	Lib.Commons.httpHandler(
		function (err, http_status, http_headers, data) {
			if (err) {
				return cb(err);
			}
			cb(false, data);
		},
		CONFIG[configKey], // api urn
		"post", // method
		args["params"], // request-params
		args["auth"] // auth
	);
};

///////////////////////////Public Functions START//////////////////////////////
const StaffEvaluation = {
	// GET staff-evaluation-context - Is the module on, which tabs, who owns the forms (no params).
	getStaffEvaluationContextAdmin: function (cb, args) {
		makeRequest(cb, args, "API_URN_STAFF_EVALUATION_CONTEXT_ADMIN");
	},

	// GET franchise/staff-evaluation-context - Is the module on, which tabs, who owns the forms (no params).
	getStaffEvaluationContextFranchise: function (cb, args) {
		makeRequest(cb, args, "API_URN_STAFF_EVALUATION_CONTEXT_FRANCHISE");
	},

	// GET staff-evaluation-form-list - Paginated forms (params: page, perPage, search, status, sort_by name|status|updated_at, sort_dir asc|desc).
	getStaffEvaluationFormListAdmin: function (cb, args) {
		makeRequest(cb, args, "API_URN_STAFF_EVALUATION_FORM_LIST_ADMIN");
	},

	// GET franchise/staff-evaluation-form-list - Paginated forms (params: page, perPage, search, status, sort_by name|status|updated_at, sort_dir asc|desc).
	getStaffEvaluationFormListFranchise: function (cb, args) {
		makeRequest(cb, args, "API_URN_STAFF_EVALUATION_FORM_LIST_FRANCHISE");
	},

	// GET staff-evaluation-form-show - One form (params: id).
	getStaffEvaluationFormShowAdmin: function (cb, args) {
		makeRequest(cb, args, "API_URN_STAFF_EVALUATION_FORM_SHOW_ADMIN");
	},

	// GET franchise/staff-evaluation-form-show - One form (params: id).
	getStaffEvaluationFormShowFranchise: function (cb, args) {
		makeRequest(cb, args, "API_URN_STAFF_EVALUATION_FORM_SHOW_FRANCHISE");
	},

	// GET staff-evaluation-form-options - Designations, evaluators and defaults for the builder (params: id, the form being edited, optional).
	getStaffEvaluationFormOptionsAdmin: function (cb, args) {
		makeRequest(cb, args, "API_URN_STAFF_EVALUATION_FORM_OPTIONS_ADMIN");
	},

	// GET franchise/staff-evaluation-form-options - Designations, evaluators and defaults for the builder (params: id, the form being edited, optional).
	getStaffEvaluationFormOptionsFranchise: function (cb, args) {
		makeRequest(cb, args, "API_URN_STAFF_EVALUATION_FORM_OPTIONS_FRANCHISE");
	},

	// GET staff-evaluation-person-dropdown - Staff of a branch that owns its forms, for a named evaluator (params: search).
	getStaffEvaluationPersonDropdownAdmin: function (cb, args) {
		makeRequest(cb, args, "API_URN_STAFF_EVALUATION_PERSON_DROPDOWN_ADMIN");
	},

	// POST staff-evaluation-form-prepare - Carries last year's forms forward once (no params).
	staffEvaluationFormPrepareAdmin: function (cb, args) {
		makeWrite(cb, args, "API_URN_STAFF_EVALUATION_FORM_PREPARE_ADMIN");
	},

	// POST franchise/staff-evaluation-form-prepare - Carries last year's forms forward once (no params).
	staffEvaluationFormPrepareFranchise: function (cb, args) {
		makeWrite(cb, args, "API_URN_STAFF_EVALUATION_FORM_PREPARE_FRANCHISE");
	},

	// POST staff-evaluation-form-store - Saves a new form as a draft (params: name, content JSON).
	staffEvaluationFormStoreAdmin: function (cb, args) {
		makeWrite(cb, args, "API_URN_STAFF_EVALUATION_FORM_STORE_ADMIN");
	},

	// POST franchise/staff-evaluation-form-store - Saves a new form as a draft (params: name, content JSON).
	staffEvaluationFormStoreFranchise: function (cb, args) {
		makeWrite(cb, args, "API_URN_STAFF_EVALUATION_FORM_STORE_FRANCHISE");
	},

	// POST staff-evaluation-form-update - Saves a form as a draft (params: id, version, name, content JSON).
	staffEvaluationFormUpdateAdmin: function (cb, args) {
		makeWrite(cb, args, "API_URN_STAFF_EVALUATION_FORM_UPDATE_ADMIN");
	},

	// POST franchise/staff-evaluation-form-update - Saves a form as a draft (params: id, version, name, content JSON).
	staffEvaluationFormUpdateFranchise: function (cb, args) {
		makeWrite(cb, args, "API_URN_STAFF_EVALUATION_FORM_UPDATE_FRANCHISE");
	},

	// POST staff-evaluation-form-publish - Saves and publishes (params: name, content JSON, and id with version for a saved form).
	staffEvaluationFormPublishAdmin: function (cb, args) {
		makeWrite(cb, args, "API_URN_STAFF_EVALUATION_FORM_PUBLISH_ADMIN");
	},

	// POST franchise/staff-evaluation-form-publish - Saves and publishes (params: name, content JSON, and id with version for a saved form).
	staffEvaluationFormPublishFranchise: function (cb, args) {
		makeWrite(cb, args, "API_URN_STAFF_EVALUATION_FORM_PUBLISH_FRANCHISE");
	},

	// POST staff-evaluation-form-copy - Copies a form as a draft (params: id, name).
	staffEvaluationFormCopyAdmin: function (cb, args) {
		makeWrite(cb, args, "API_URN_STAFF_EVALUATION_FORM_COPY_ADMIN");
	},

	// POST franchise/staff-evaluation-form-copy - Copies a form as a draft (params: id, name).
	staffEvaluationFormCopyFranchise: function (cb, args) {
		makeWrite(cb, args, "API_URN_STAFF_EVALUATION_FORM_COPY_FRANCHISE");
	},

	// POST staff-evaluation-form-archive - Archives a form (params: id, version).
	staffEvaluationFormArchiveAdmin: function (cb, args) {
		makeWrite(cb, args, "API_URN_STAFF_EVALUATION_FORM_ARCHIVE_ADMIN");
	},

	// POST franchise/staff-evaluation-form-archive - Archives a form (params: id, version).
	staffEvaluationFormArchiveFranchise: function (cb, args) {
		makeWrite(cb, args, "API_URN_STAFF_EVALUATION_FORM_ARCHIVE_FRANCHISE");
	},

	// POST staff-evaluation-form-restore - Restores an archived form (params: id, version).
	staffEvaluationFormRestoreAdmin: function (cb, args) {
		makeWrite(cb, args, "API_URN_STAFF_EVALUATION_FORM_RESTORE_ADMIN");
	},

	// POST franchise/staff-evaluation-form-restore - Restores an archived form (params: id, version).
	staffEvaluationFormRestoreFranchise: function (cb, args) {
		makeWrite(cb, args, "API_URN_STAFF_EVALUATION_FORM_RESTORE_FRANCHISE");
	},

	// POST staff-evaluation-form-destroy - Deletes a draft that was never published (params: id, version).
	staffEvaluationFormDestroyAdmin: function (cb, args) {
		makeWrite(cb, args, "API_URN_STAFF_EVALUATION_FORM_DESTROY_ADMIN");
	},

	// POST franchise/staff-evaluation-form-destroy - Deletes a draft that was never published (params: id, version).
	staffEvaluationFormDestroyFranchise: function (cb, args) {
		makeWrite(cb, args, "API_URN_STAFF_EVALUATION_FORM_DESTROY_FRANCHISE");
	},

	// GET staff-evaluation-setting-show - Settings, and which of them this login may change (no params).
	getStaffEvaluationSettingShowAdmin: function (cb, args) {
		makeRequest(cb, args, "API_URN_STAFF_EVALUATION_SETTING_SHOW_ADMIN");
	},

	// GET franchise/staff-evaluation-setting-show - Settings, and which of them this login may change (no params).
	getStaffEvaluationSettingShowFranchise: function (cb, args) {
		makeRequest(cb, args, "API_URN_STAFF_EVALUATION_SETTING_SHOW_FRANCHISE");
	},

	// POST staff-evaluation-setting-update - Saves the settings that changed (params: principal, management_head_office, management_branch and branches as JSON, gap_limit).
	staffEvaluationSettingUpdateAdmin: function (cb, args) {
		makeWrite(cb, args, "API_URN_STAFF_EVALUATION_SETTING_UPDATE_ADMIN");
	},

	// POST franchise/staff-evaluation-setting-update - Saves the settings that changed (params: principal, management_head_office, management_branch and branches as JSON, gap_limit).
	staffEvaluationSettingUpdateFranchise: function (cb, args) {
		makeWrite(cb, args, "API_URN_STAFF_EVALUATION_SETTING_UPDATE_FRANCHISE");
	},

	// GET staff-evaluation-branch-table-data - Branches, who owns each and whose forms it uses (params: page, perPage, search, owned_by head_office|franchisee, uses_own_forms yes|no, sort_by name, sort_dir).
	getStaffEvaluationBranchTableDataAdmin: function (cb, args) {
		makeRequest(cb, args, "API_URN_STAFF_EVALUATION_BRANCH_TABLE_DATA_ADMIN");
	},

	// GET franchise/staff-evaluation-branch-table-data - Branches, who owns each and whose forms it uses (params: page, perPage, search, owned_by head_office|franchisee, uses_own_forms yes|no, sort_by name, sort_dir).
	getStaffEvaluationBranchTableDataFranchise: function (cb, args) {
		makeRequest(cb, args, "API_URN_STAFF_EVALUATION_BRANCH_TABLE_DATA_FRANCHISE");
	},

	// POST franchise/staff-evaluation-branch-forms-change - Lets a branch make its own forms, or brings it back (params: school_id, uses_own_forms yes|no).
	staffEvaluationBranchFormsChangeFranchise: function (cb, args) {
		makeWrite(cb, args, "API_URN_STAFF_EVALUATION_BRANCH_FORMS_CHANGE_FRANCHISE");
	}
};
///////////////////////////Public Functions ENDS////////////////////////////////
