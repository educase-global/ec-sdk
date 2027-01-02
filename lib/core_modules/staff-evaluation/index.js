// Info: Contains Core Functions Related to Staff Evaluation (forms, settings, rounds, evaluators, ratings and results)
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
// params (content, principal, branches, designations, school_ids, staff, staff_ids, ratings) are sent
// JSON-stringified. A file is passed as the browser File object itself, never stringified.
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

	// POST staff-evaluation-setting-update - Saves the settings that changed (params: principal and branches as JSON, gap_limit).
	staffEvaluationSettingUpdateAdmin: function (cb, args) {
		makeWrite(cb, args, "API_URN_STAFF_EVALUATION_SETTING_UPDATE_ADMIN");
	},

	// POST franchise/staff-evaluation-setting-update - Saves the settings that changed (params: principal and branches as JSON, gap_limit).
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
	},

	// GET staff-evaluation-round-list - Paginated rounds (params: page, perPage, search, status draft|open|overdue|closed, term term_1|term_2|term_3|whole_year, sort_by name|branch|start_date|due_date, sort_dir asc|desc).
	getStaffEvaluationRoundListAdmin: function (cb, args) {
		makeRequest(cb, args, "API_URN_STAFF_EVALUATION_ROUND_LIST_ADMIN");
	},

	// GET franchise/staff-evaluation-round-list - Paginated rounds (params: page, perPage, search, status draft|open|overdue|closed, term term_1|term_2|term_3|whole_year, branch (a school id), sort_by name|branch|start_date|due_date, sort_dir asc|desc).
	getStaffEvaluationRoundListFranchise: function (cb, args) {
		makeRequest(cb, args, "API_URN_STAFF_EVALUATION_ROUND_LIST_FRANCHISE");
	},

	// GET staff-evaluation-round-show - One draft, for the edit drawer (params: id).
	getStaffEvaluationRoundShowAdmin: function (cb, args) {
		makeRequest(cb, args, "API_URN_STAFF_EVALUATION_ROUND_SHOW_ADMIN");
	},

	// GET franchise/staff-evaluation-round-show - One draft, for the edit drawer (params: id).
	getStaffEvaluationRoundShowFranchise: function (cb, args) {
		makeRequest(cb, args, "API_URN_STAFF_EVALUATION_ROUND_SHOW_FRANCHISE");
	},

	// GET staff-evaluation-round-options - Terms, branches, designations and the suggested period for a round (params, all optional: id (the draft being edited), start_date).
	getStaffEvaluationRoundOptionsAdmin: function (cb, args) {
		makeRequest(cb, args, "API_URN_STAFF_EVALUATION_ROUND_OPTIONS_ADMIN");
	},

	// GET franchise/staff-evaluation-round-options - Terms, branches, designations and the suggested period for a round (params, all optional: id (the draft being edited), school_ids JSON (the branches chosen for a new round), start_date).
	getStaffEvaluationRoundOptionsFranchise: function (cb, args) {
		makeRequest(cb, args, "API_URN_STAFF_EVALUATION_ROUND_OPTIONS_FRANCHISE");
	},

	// POST staff-evaluation-round-store - Saves a new round as a draft (params: name, term, start_date, due_date, period_from, period_to, designations JSON).
	staffEvaluationRoundStoreAdmin: function (cb, args) {
		makeWrite(cb, args, "API_URN_STAFF_EVALUATION_ROUND_STORE_ADMIN");
	},

	// POST franchise/staff-evaluation-round-store - Saves a new round as a draft in each chosen branch, all or none (params: name, term, start_date, due_date, period_from, period_to, designations JSON, school_ids JSON).
	staffEvaluationRoundStoreFranchise: function (cb, args) {
		makeWrite(cb, args, "API_URN_STAFF_EVALUATION_ROUND_STORE_FRANCHISE");
	},

	// POST staff-evaluation-round-update - Saves a draft round (params: id, version, name, term, start_date, due_date, period_from, period_to, designations JSON).
	staffEvaluationRoundUpdateAdmin: function (cb, args) {
		makeWrite(cb, args, "API_URN_STAFF_EVALUATION_ROUND_UPDATE_ADMIN");
	},

	// POST franchise/staff-evaluation-round-update - Saves a draft round (params: id, version, name, term, start_date, due_date, period_from, period_to, designations JSON).
	staffEvaluationRoundUpdateFranchise: function (cb, args) {
		makeWrite(cb, args, "API_URN_STAFF_EVALUATION_ROUND_UPDATE_FRANCHISE");
	},

	// POST staff-evaluation-round-destroy - Deletes a draft round (params: id, version).
	staffEvaluationRoundDestroyAdmin: function (cb, args) {
		makeWrite(cb, args, "API_URN_STAFF_EVALUATION_ROUND_DESTROY_ADMIN");
	},

	// POST franchise/staff-evaluation-round-destroy - Deletes a draft round (params: id, version).
	staffEvaluationRoundDestroyFranchise: function (cb, args) {
		makeWrite(cb, args, "API_URN_STAFF_EVALUATION_ROUND_DESTROY_FRANCHISE");
	},

	// POST staff-evaluation-round-start - Starts a draft round now (params: id, version).
	staffEvaluationRoundStartAdmin: function (cb, args) {
		makeWrite(cb, args, "API_URN_STAFF_EVALUATION_ROUND_START_ADMIN");
	},

	// POST franchise/staff-evaluation-round-start - Starts a draft round now (params: id, version).
	staffEvaluationRoundStartFranchise: function (cb, args) {
		makeWrite(cb, args, "API_URN_STAFF_EVALUATION_ROUND_START_FRANCHISE");
	},

	// POST staff-evaluation-round-extend - Moves the due date of a started round (params: id, version, due_date).
	staffEvaluationRoundExtendAdmin: function (cb, args) {
		makeWrite(cb, args, "API_URN_STAFF_EVALUATION_ROUND_EXTEND_ADMIN");
	},

	// POST franchise/staff-evaluation-round-extend - Moves the due date of a started round (params: id, version, due_date).
	staffEvaluationRoundExtendFranchise: function (cb, args) {
		makeWrite(cb, args, "API_URN_STAFF_EVALUATION_ROUND_EXTEND_FRANCHISE");
	},

	// GET staff-evaluation-evaluator-list - Who rates and signs off each staff member of a round; rows and page counts are inside data (params: id (a round, optional), page, perPage, search, needs_evaluator yes|no, designation, sort_by name|designation, sort_dir asc|desc).
	getStaffEvaluationEvaluatorListAdmin: function (cb, args) {
		makeRequest(cb, args, "API_URN_STAFF_EVALUATION_EVALUATOR_LIST_ADMIN");
	},

	// GET franchise/staff-evaluation-evaluator-list - Who rates and signs off each staff member of a round; rows and page counts are inside data (params: id (a round, optional), page, perPage, search, needs_evaluator yes|no, designation, sort_by name|designation, sort_dir asc|desc).
	getStaffEvaluationEvaluatorListFranchise: function (cb, args) {
		makeRequest(cb, args, "API_URN_STAFF_EVALUATION_EVALUATOR_LIST_FRANCHISE");
	},

	// GET staff-evaluation-evaluator-dropdown - Up to 50 people who can take a part (params: id, part, staff_id (optional), search).
	getStaffEvaluationEvaluatorDropdownAdmin: function (cb, args) {
		makeRequest(cb, args, "API_URN_STAFF_EVALUATION_EVALUATOR_DROPDOWN_ADMIN");
	},

	// GET franchise/staff-evaluation-evaluator-dropdown - Up to 50 people who can take a part (params: id, part, staff_id (optional), search).
	getStaffEvaluationEvaluatorDropdownFranchise: function (cb, args) {
		makeRequest(cb, args, "API_URN_STAFF_EVALUATION_EVALUATOR_DROPDOWN_FRANCHISE");
	},

	// POST staff-evaluation-evaluator-update - Sets one person for a part of one or more staff (params: id, part, person, staff JSON (each with the person the page showed), reason).
	staffEvaluationEvaluatorUpdateAdmin: function (cb, args) {
		makeWrite(cb, args, "API_URN_STAFF_EVALUATION_EVALUATOR_UPDATE_ADMIN");
	},

	// POST franchise/staff-evaluation-evaluator-update - Sets one person for a part of one or more staff (params: id, part, person, staff JSON (each with the person the page showed), reason).
	staffEvaluationEvaluatorUpdateFranchise: function (cb, args) {
		makeWrite(cb, args, "API_URN_STAFF_EVALUATION_EVALUATOR_UPDATE_FRANCHISE");
	},

	// GET staff-evaluation-evaluator-sheet - The Excel sheet to fill in, as base64 (params: id).
	getStaffEvaluationEvaluatorSheetAdmin: function (cb, args) {
		makeRequest(cb, args, "API_URN_STAFF_EVALUATION_EVALUATOR_SHEET_ADMIN");
	},

	// GET franchise/staff-evaluation-evaluator-sheet - The Excel sheet to fill in, as base64 (params: id).
	getStaffEvaluationEvaluatorSheetFranchise: function (cb, args) {
		makeRequest(cb, args, "API_URN_STAFF_EVALUATION_EVALUATOR_SHEET_FRANCHISE");
	},

	// POST staff-evaluation-evaluator-import - Saves the correct rows of a filled-in sheet (params: id, file (the browser File itself)).
	staffEvaluationEvaluatorImportAdmin: function (cb, args) {
		makeWrite(cb, args, "API_URN_STAFF_EVALUATION_EVALUATOR_IMPORT_ADMIN");
	},

	// POST franchise/staff-evaluation-evaluator-import - Saves the correct rows of a filled-in sheet (params: id, file (the browser File itself)).
	staffEvaluationEvaluatorImportFranchise: function (cb, args) {
		makeWrite(cb, args, "API_URN_STAFF_EVALUATION_EVALUATOR_IMPORT_FRANCHISE");
	},

	// POST staff-evaluation-late-joiner-add - Adds staff who are not in a started round (params: id, staff_ids JSON (optional, otherwise everyone)).
	staffEvaluationLateJoinerAddAdmin: function (cb, args) {
		makeWrite(cb, args, "API_URN_STAFF_EVALUATION_LATE_JOINER_ADD_ADMIN");
	},

	// POST franchise/staff-evaluation-late-joiner-add - Adds staff who are not in a started round (params: id, staff_ids JSON (optional, otherwise everyone)).
	staffEvaluationLateJoinerAddFranchise: function (cb, args) {
		makeWrite(cb, args, "API_URN_STAFF_EVALUATION_LATE_JOINER_ADD_FRANCHISE");
	},

	// GET staff-evaluation-list - Evaluations this person rates or signs off, and for the school admin and Head Office every one they may see; rows and page counts are inside data (params, all optional: page, perPage, search, quick waiting|all|to_sign_off|overdue, round, status, designation, form, branch, evaluator, sort_by name|designation|due_date, sort_dir asc|desc).
	getStaffEvaluationListAdmin: function (cb, args) {
		makeRequest(cb, args, "API_URN_STAFF_EVALUATION_LIST_ADMIN");
	},

	// GET franchise/staff-evaluation-list - Evaluations this person rates or signs off, and for the school admin and Head Office every one they may see; rows and page counts are inside data (params, all optional: page, perPage, search, quick waiting|all|to_sign_off|overdue, round, status, designation, form, branch, evaluator, sort_by name|designation|due_date, sort_dir asc|desc).
	getStaffEvaluationListFranchise: function (cb, args) {
		makeRequest(cb, args, "API_URN_STAFF_EVALUATION_LIST_FRANCHISE");
	},

	// GET staff-evaluation-show - One evaluation, with what this person may see of it (params: id, view my_part (optional)).
	getStaffEvaluationShowAdmin: function (cb, args) {
		makeRequest(cb, args, "API_URN_STAFF_EVALUATION_SHOW_ADMIN");
	},

	// GET franchise/staff-evaluation-show - One evaluation, with what this person may see of it (params: id, view my_part (optional)).
	getStaffEvaluationShowFranchise: function (cb, args) {
		makeRequest(cb, args, "API_URN_STAFF_EVALUATION_SHOW_FRANCHISE");
	},

	// POST staff-evaluation-part-save - Saves the person's own part as a draft (params: id, version (my_part.version), ratings JSON, went_well, to_work_on, training, notes, active_seconds, opened_at).
	saveStaffEvaluationPartAdmin: function (cb, args) {
		makeWrite(cb, args, "API_URN_STAFF_EVALUATION_PART_SAVE_ADMIN");
	},

	// POST franchise/staff-evaluation-part-save - Saves the person's own part as a draft (params: id, version (my_part.version), ratings JSON, went_well, to_work_on, training, notes, active_seconds, opened_at).
	saveStaffEvaluationPartFranchise: function (cb, args) {
		makeWrite(cb, args, "API_URN_STAFF_EVALUATION_PART_SAVE_FRANCHISE");
	},

	// POST staff-evaluation-part-sign - Signs the person's own part (params: as for part-save).
	signStaffEvaluationPartAdmin: function (cb, args) {
		makeWrite(cb, args, "API_URN_STAFF_EVALUATION_PART_SIGN_ADMIN");
	},

	// POST franchise/staff-evaluation-part-sign - Signs the person's own part (params: as for part-save).
	signStaffEvaluationPartFranchise: function (cb, args) {
		makeWrite(cb, args, "API_URN_STAFF_EVALUATION_PART_SIGN_FRANCHISE");
	},

	// POST staff-evaluation-rating-change - The person signing off changes one rating (params: id, version, parameter, rating, reason).
	changeStaffEvaluationRatingAdmin: function (cb, args) {
		makeWrite(cb, args, "API_URN_STAFF_EVALUATION_RATING_CHANGE_ADMIN");
	},

	// POST franchise/staff-evaluation-rating-change - The person signing off changes one rating (params: id, version, parameter, rating, reason).
	changeStaffEvaluationRatingFranchise: function (cb, args) {
		makeWrite(cb, args, "API_URN_STAFF_EVALUATION_RATING_CHANGE_FRANCHISE");
	},

	// POST staff-evaluation-part-send-back - The person signing off sends a part back (params: id, version, part, reason).
	sendBackStaffEvaluationPartAdmin: function (cb, args) {
		makeWrite(cb, args, "API_URN_STAFF_EVALUATION_PART_SEND_BACK_ADMIN");
	},

	// POST franchise/staff-evaluation-part-send-back - The person signing off sends a part back (params: id, version, part, reason).
	sendBackStaffEvaluationPartFranchise: function (cb, args) {
		makeWrite(cb, args, "API_URN_STAFF_EVALUATION_PART_SEND_BACK_FRANCHISE");
	},

	// POST staff-evaluation-sign-off - Final sign-off (params: id, version).
	signOffStaffEvaluationAdmin: function (cb, args) {
		makeWrite(cb, args, "API_URN_STAFF_EVALUATION_SIGN_OFF_ADMIN");
	},

	// POST franchise/staff-evaluation-sign-off - Final sign-off (params: id, version).
	signOffStaffEvaluationFranchise: function (cb, args) {
		makeWrite(cb, args, "API_URN_STAFF_EVALUATION_SIGN_OFF_FRANCHISE");
	},

	// POST staff-evaluation-close - Closes an evaluation early, without a result (params: id, reason).
	closeStaffEvaluationAdmin: function (cb, args) {
		makeWrite(cb, args, "API_URN_STAFF_EVALUATION_CLOSE_ADMIN");
	},

	// POST franchise/staff-evaluation-close - Closes an evaluation early, without a result (params: id, reason).
	closeStaffEvaluationFranchise: function (cb, args) {
		makeWrite(cb, args, "API_URN_STAFF_EVALUATION_CLOSE_FRANCHISE");
	},

	// POST staff-evaluation-reopen - Reopens a closed evaluation (params: id, reason).
	reopenStaffEvaluationAdmin: function (cb, args) {
		makeWrite(cb, args, "API_URN_STAFF_EVALUATION_REOPEN_ADMIN");
	},

	// POST franchise/staff-evaluation-reopen - Reopens a closed evaluation (params: id, reason).
	reopenStaffEvaluationFranchise: function (cb, args) {
		makeWrite(cb, args, "API_URN_STAFF_EVALUATION_REOPEN_FRANCHISE");
	},

	// GET staff-evaluation-self-rating-show - Branch staff: their own self-rating of an open round (params: id (an evaluation, optional)).
	getStaffEvaluationSelfRatingShowAdmin: function (cb, args) {
		makeRequest(cb, args, "API_URN_STAFF_EVALUATION_SELF_RATING_SHOW_ADMIN");
	},

	// POST staff-evaluation-self-rating-save - Branch staff: saves the self-rating as a draft (params: id, version, ratings JSON, comment).
	saveStaffEvaluationSelfRatingAdmin: function (cb, args) {
		makeWrite(cb, args, "API_URN_STAFF_EVALUATION_SELF_RATING_SAVE_ADMIN");
	},

	// POST staff-evaluation-self-rating-submit - Branch staff: submits the self-rating, after which it cannot change (params: id, version, ratings JSON, comment).
	submitStaffEvaluationSelfRatingAdmin: function (cb, args) {
		makeWrite(cb, args, "API_URN_STAFF_EVALUATION_SELF_RATING_SUBMIT_ADMIN");
	},

	// GET staff-evaluation-result-list - Branch staff: their own results, the newest first (no params).
	getStaffEvaluationResultListAdmin: function (cb, args) {
		makeRequest(cb, args, "API_URN_STAFF_EVALUATION_RESULT_LIST_ADMIN");
	},

	// GET staff-evaluation-result-show - Branch staff: one of their own results (params: id).
	getStaffEvaluationResultShowAdmin: function (cb, args) {
		makeRequest(cb, args, "API_URN_STAFF_EVALUATION_RESULT_SHOW_ADMIN");
	},

	// POST staff-evaluation-result-comment - Branch staff: saves their comment on a result (params: id, result_id, comment).
	commentStaffEvaluationResultAdmin: function (cb, args) {
		makeWrite(cb, args, "API_URN_STAFF_EVALUATION_RESULT_COMMENT_ADMIN");
	},

	// POST staff-evaluation-result-acknowledge - Branch staff: says that they have read a result (params: id, result_id, comment (optional)).
	acknowledgeStaffEvaluationResultAdmin: function (cb, args) {
		makeWrite(cb, args, "API_URN_STAFF_EVALUATION_RESULT_ACKNOWLEDGE_ADMIN");
	}
};
///////////////////////////Public Functions ENDS////////////////////////////////
