// Info: Contains Core Functions Related to Branch Performance Overview (Phase 1: editions, centers, custom fields, import, setup)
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
	return BranchPerformance;
};

//////////////////////////// Module-Loader END /////////////////////////////////

// Every Branch Performance read is scoped to who is signed in: an area manager sees only the
// centers of their tiers, an auditor only their assigned centers, the Super admin every center,
// and the context call carries that login's rights. noCache is therefore forced on, as in
// support-desk and expense-manager: the SDK's 5-minute GET cache is not keyed by user and
// survives reloads, which would show one login's centers to the next one on the same browser
// and keep showing a right that was removed.
// Every call needs serverType: "node" in params; these endpoints exist only on the Node API.
// Contract: ec-microservices docs/modules/branchPerformance/API.md.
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
// params (custom_fields, options) are sent JSON-stringified. The import file sits in params
// under the key userfile.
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
const BranchPerformance = {
	/*
	 * ======================
	 * EDITION SWITCH (EduCase superadmin)
	 * ======================
	 */

	// GET branch-performance-edition-table-data - Clients with their edition and last change (params: page, perPage, search).
	getBranchPerformanceEditionTableDataSuperAdmin: function (cb, args) {
		makeRequest(cb, args, "API_URN_BRANCH_PERFORMANCE_EDITION_TABLE_DATA");
	},

	// POST branch-performance-edition-update - Set a client's edition (params: franchiser_id, edition off|core|franchise).
	branchPerformanceEditionUpdateSuperAdmin: function (cb, args) {
		makeWrite(cb, args, "API_URN_BRANCH_PERFORMANCE_EDITION_UPDATE");
	},

	/*
	 * ======================
	 * CONTEXT
	 * ======================
	 */

	// GET franchise/branch-performance-context - Edition, Super admin flag, rights, scope and live phases of the Head Office login.
	getBranchPerformanceContextFranchise: function (cb, args) {
		makeRequest(cb, args, "API_URN_BRANCH_PERFORMANCE_CONTEXT_FRANCHISE");
	},

	// GET branch-performance-context - Edition and whether a school admin or staff login can see its own center.
	getBranchPerformanceContextAdmin: function (cb, args) {
		makeRequest(cb, args, "API_URN_BRANCH_PERFORMANCE_CONTEXT_ADMIN");
	},

	/*
	 * ======================
	 * CENTERS
	 * ======================
	 */

	// GET franchise/branch-performance-center-table-data - Paginated centers in scope (params: page, perPage, search, state_id, tier_id, status, center_type, order, dir).
	getBranchPerformanceCenterTableDataFranchise: function (cb, args) {
		makeRequest(cb, args, "API_URN_BRANCH_PERFORMANCE_CENTER_TABLE_DATA_FRANCHISE");
	},

	// GET franchise/branch-performance-center-counts - Summary chip counts (params: the list filters except status).
	getBranchPerformanceCenterCountsFranchise: function (cb, args) {
		makeRequest(cb, args, "API_URN_BRANCH_PERFORMANCE_CENTER_COUNTS_FRANCHISE");
	},

	// GET franchise/branch-performance-center-export - Download URL of the filtered list (params: the list filters and sort, format xlsx|pdf).
	getBranchPerformanceCenterExportFranchise: function (cb, args) {
		makeRequest(cb, args, "API_URN_BRANCH_PERFORMANCE_CENTER_EXPORT_FRANCHISE");
	},

	// GET franchise/branch-performance-center-dropdown - Every center in scope, for the branch selector and the State and Tier filters.
	getBranchPerformanceCenterDropdownFranchise: function (cb, args) {
		makeRequest(cb, args, "API_URN_BRANCH_PERFORMANCE_CENTER_DROPDOWN_FRANCHISE");
	},

	// GET franchise/branch-performance-center-branch-dropdown - Branches in scope that have no center profile yet.
	getBranchPerformanceCenterBranchDropdownFranchise: function (cb, args) {
		makeRequest(cb, args, "API_URN_BRANCH_PERFORMANCE_CENTER_BRANCH_DROPDOWN_FRANCHISE");
	},

	// GET franchise/branch-performance-center-show - One center's profile (params: school_id).
	getBranchPerformanceCenterShowFranchise: function (cb, args) {
		makeRequest(cb, args, "API_URN_BRANCH_PERFORMANCE_CENTER_SHOW_FRANCHISE");
	},

	// GET branch-performance-center-show - The signed-in school's own center profile.
	getBranchPerformanceCenterShowAdmin: function (cb, args) {
		makeRequest(cb, args, "API_URN_BRANCH_PERFORMANCE_CENTER_SHOW_ADMIN");
	},

	// GET franchise/branch-performance-center-head-dropdown - Active staff of a school for the center head picker (params: school_id).
	getBranchPerformanceCenterHeadDropdownFranchise: function (cb, args) {
		makeRequest(cb, args, "API_URN_BRANCH_PERFORMANCE_CENTER_HEAD_DROPDOWN_FRANCHISE");
	},

	// POST franchise/branch-performance-center-store - Add a center profile (params: school_id, profile fields, dates as DD-MM-YYYY, custom_fields JSON).
	branchPerformanceCenterStoreFranchise: function (cb, args) {
		makeWrite(cb, args, "API_URN_BRANCH_PERFORMANCE_CENTER_STORE_FRANCHISE");
	},

	// POST franchise/branch-performance-center-update - Save changed profile fields (params: school_id, version, changed fields only; "" clears).
	branchPerformanceCenterUpdateFranchise: function (cb, args) {
		makeWrite(cb, args, "API_URN_BRANCH_PERFORMANCE_CENTER_UPDATE_FRANCHISE");
	},

	// POST franchise/branch-performance-center-change-status - Change a center's status (params: school_id, status, version).
	branchPerformanceCenterChangeStatusFranchise: function (cb, args) {
		makeWrite(cb, args, "API_URN_BRANCH_PERFORMANCE_CENTER_CHANGE_STATUS_FRANCHISE");
	},

	// GET franchise/branch-performance-center-timeline - A center's timeline (params: school_id, page, perPage, entry_type).
	getBranchPerformanceCenterTimelineFranchise: function (cb, args) {
		makeRequest(cb, args, "API_URN_BRANCH_PERFORMANCE_CENTER_TIMELINE_FRANCHISE");
	},

	// GET branch-performance-center-timeline - The signed-in school's own center timeline (params: page, perPage, entry_type).
	getBranchPerformanceCenterTimelineAdmin: function (cb, args) {
		makeRequest(cb, args, "API_URN_BRANCH_PERFORMANCE_CENTER_TIMELINE_ADMIN");
	},

	/*
	 * ======================
	 * CUSTOM FIELDS
	 * ======================
	 */

	// GET franchise/branch-performance-custom-field-list - The client's custom fields with their options and value counts.
	getBranchPerformanceCustomFieldListFranchise: function (cb, args) {
		makeRequest(cb, args, "API_URN_BRANCH_PERFORMANCE_CUSTOM_FIELD_LIST_FRANCHISE");
	},

	// POST franchise/branch-performance-custom-field-store - Add a field (params: label, field_type, is_required, options JSON).
	branchPerformanceCustomFieldStoreFranchise: function (cb, args) {
		makeWrite(cb, args, "API_URN_BRANCH_PERFORMANCE_CUSTOM_FIELD_STORE_FRANCHISE");
	},

	// POST franchise/branch-performance-custom-field-update - Rename a field and edit its options (params: id, label, is_required, options JSON).
	branchPerformanceCustomFieldUpdateFranchise: function (cb, args) {
		makeWrite(cb, args, "API_URN_BRANCH_PERFORMANCE_CUSTOM_FIELD_UPDATE_FRANCHISE");
	},

	// POST franchise/branch-performance-custom-field-destroy - Delete a field no center holds a value for (params: id).
	branchPerformanceCustomFieldDestroyFranchise: function (cb, args) {
		makeWrite(cb, args, "API_URN_BRANCH_PERFORMANCE_CUSTOM_FIELD_DESTROY_FRANCHISE");
	},

	/*
	 * ======================
	 * IMPORT
	 * ======================
	 */

	// GET franchise/branch-performance-import-template - Template download URL (params: import_type centers|staff_centers).
	getBranchPerformanceImportTemplateFranchise: function (cb, args) {
		makeRequest(cb, args, "API_URN_BRANCH_PERFORMANCE_IMPORT_TEMPLATE_FRANCHISE");
	},

	// POST franchise/branch-performance-import-preview - Check a file and return the valid and rejected rows (params: import_type, userfile).
	branchPerformanceImportPreviewFranchise: function (cb, args) {
		makeWrite(cb, args, "API_URN_BRANCH_PERFORMANCE_IMPORT_PREVIEW_FRANCHISE");
	},

	// POST franchise/branch-performance-import-commit - Import the valid rows of the same file (params: job_id, import_type, userfile).
	branchPerformanceImportCommitFranchise: function (cb, args) {
		makeWrite(cb, args, "API_URN_BRANCH_PERFORMANCE_IMPORT_COMMIT_FRANCHISE");
	},

	/*
	 * ======================
	 * SETUP AND DESIGNATION ROLES
	 * ======================
	 */

	// GET franchise/branch-performance-setup-checklist - Setup steps with their status, owner and the go-live flag.
	getBranchPerformanceSetupChecklistFranchise: function (cb, args) {
		makeRequest(cb, args, "API_URN_BRANCH_PERFORMANCE_SETUP_CHECKLIST_FRANCHISE");
	},

	// GET franchise/branch-performance-setup-assignee-dropdown - Head Office staff a step can be assigned to.
	getBranchPerformanceSetupAssigneeDropdownFranchise: function (cb, args) {
		makeRequest(cb, args, "API_URN_BRANCH_PERFORMANCE_SETUP_ASSIGNEE_DROPDOWN_FRANCHISE");
	},

	// POST franchise/branch-performance-setup-step-assign - Assign or unassign a step (params: step_key, assignee_user_id).
	branchPerformanceSetupStepAssignFranchise: function (cb, args) {
		makeWrite(cb, args, "API_URN_BRANCH_PERFORMANCE_SETUP_STEP_ASSIGN_FRANCHISE");
	},

	// POST franchise/branch-performance-setup-step-done - Mark a step as done (params: step_key).
	branchPerformanceSetupStepDoneFranchise: function (cb, args) {
		makeWrite(cb, args, "API_URN_BRANCH_PERFORMANCE_SETUP_STEP_DONE_FRANCHISE");
	},

	// GET franchise/branch-performance-designation-role-list - Head Office designations with their scope and Super admin flag.
	getBranchPerformanceDesignationRoleListFranchise: function (cb, args) {
		makeRequest(cb, args, "API_URN_BRANCH_PERFORMANCE_DESIGNATION_ROLE_LIST_FRANCHISE");
	},

	// POST franchise/branch-performance-designation-role-update - Set a designation's scope and Super admin flag (params: designation_id, scope, is_super_admin).
	branchPerformanceDesignationRoleUpdateFranchise: function (cb, args) {
		makeWrite(cb, args, "API_URN_BRANCH_PERFORMANCE_DESIGNATION_ROLE_UPDATE_FRANCHISE");
	},
};
///////////////////////////Public Functions ENDS////////////////////////////////
