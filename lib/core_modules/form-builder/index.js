// Info: Contains Core Functions Related to the Form Builder (franchise field library, Student and Enquiry forms, branch assignment)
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
	return FormBuilder;
};

//////////////////////////// Module-Loader END /////////////////////////////////

// Every read goes past the SDK's 5-minute GET cache (noCache, as support-desk and zoho-desk
// do). A form carries a version the save is checked against: a builder reopened from a
// cached copy after a colleague's save would load the old version, and a reload after the
// "changed by someone else" refusal would replay it. The cache is also not keyed by user.
const makeRequest = (cb, args, configKey, method) => {
	const params = args["params"];
	Lib.Commons.httpHandler(
		function (err, http_status, http_headers, data) {
			if (err) {
				return cb(err);
			}
			cb(false, data);
		},
		CONFIG[configKey], // api urn
		method, // method
		params, // request-params
		args["auth"], // auth
		method === "get" // noCache on reads
	);
};

///////////////////////////Public Functions START//////////////////////////////
const FormBuilder = {
	/*
	 * ======================
	 * FIELD LIBRARY
	 * ======================
	 */

	// GET franchise/form-builder-field-table-data - System and custom fields (params: module?, kind?, type?, search?, page, perPage).
	FranchiseFormBuilderFieldTableData: function (cb, args) {
		makeRequest(cb, args, "API_URN_FRANCHISE_FORM_BUILDER_FIELD_TABLE_DATA", "get");
	},

	// GET franchise/form-builder-field-show - One field for the drawer (params: id for a custom field, or key for a system field).
	FranchiseFormBuilderFieldShow: function (cb, args) {
		makeRequest(cb, args, "API_URN_FRANCHISE_FORM_BUILDER_FIELD_SHOW", "get");
	},

	// GET franchise/form-builder-field-list - The builder's palette: every field a module's forms may use (params: module).
	FranchiseFormBuilderFieldList: function (cb, args) {
		makeRequest(cb, args, "API_URN_FRANCHISE_FORM_BUILDER_FIELD_LIST", "get");
	},

	// POST franchise/form-builder-field-store - Create a custom field (params: label, field_type, use_in_student, use_in_enquiry, field_key?, options JSON, validation JSON, placeholder?, help_text?).
	FranchiseFormBuilderFieldStore: function (cb, args) {
		makeRequest(cb, args, "API_URN_FRANCHISE_FORM_BUILDER_FIELD_STORE", "post");
	},

	// POST franchise/form-builder-field-update - Update a custom field; its key never changes (params: id + the store params).
	FranchiseFormBuilderFieldUpdate: function (cb, args) {
		makeRequest(cb, args, "API_URN_FRANCHISE_FORM_BUILDER_FIELD_UPDATE", "post");
	},

	// POST franchise/form-builder-field-duplicate - Copy a custom field (params: id).
	FranchiseFormBuilderFieldDuplicate: function (cb, args) {
		makeRequest(cb, args, "API_URN_FRANCHISE_FORM_BUILDER_FIELD_DUPLICATE", "post");
	},

	// POST franchise/form-builder-field-destroy - Delete a custom field with no saved data and on no form (params: id).
	FranchiseFormBuilderFieldDestroy: function (cb, args) {
		makeRequest(cb, args, "API_URN_FRANCHISE_FORM_BUILDER_FIELD_DESTROY", "post");
	},

	/*
	 * ======================
	 * FORMS
	 * ======================
	 */

	// GET franchise/form-builder-form-table-data - One module's forms (params: module, search?, status?, order?, dir?, page, perPage).
	FranchiseFormBuilderFormTableData: function (cb, args) {
		makeRequest(cb, args, "API_URN_FRANCHISE_FORM_BUILDER_FORM_TABLE_DATA", "get");
	},

	// GET franchise/form-builder-form-show - A form with its layouts, the branches using it and its publish problems (params: id).
	FranchiseFormBuilderFormShow: function (cb, args) {
		makeRequest(cb, args, "API_URN_FRANCHISE_FORM_BUILDER_FORM_SHOW", "get");
	},

	// GET franchise/form-builder-form-dropdown - A module's forms for a select (params: module, include_drafts?).
	FranchiseFormBuilderFormDropdown: function (cb, args) {
		makeRequest(cb, args, "API_URN_FRANCHISE_FORM_BUILDER_FORM_DROPDOWN", "get");
	},

	// POST franchise/form-builder-form-store - Create a draft form (params: name, module, start_from default|locked|copy, copy_form_id?, description?).
	FranchiseFormBuilderFormStore: function (cb, args) {
		makeRequest(cb, args, "API_URN_FRANCHISE_FORM_BUILDER_FORM_STORE", "post");
	},

	// POST franchise/form-builder-form-update - Save, publish or update a form (params: id, version, name, description?, main_phone_key?, main_email_key?, layouts JSON, publish?).
	FranchiseFormBuilderFormUpdate: function (cb, args) {
		makeRequest(cb, args, "API_URN_FRANCHISE_FORM_BUILDER_FORM_UPDATE", "post");
	},

	// POST franchise/form-builder-form-duplicate - Copy a form as a new draft (params: id).
	FranchiseFormBuilderFormDuplicate: function (cb, args) {
		makeRequest(cb, args, "API_URN_FRANCHISE_FORM_BUILDER_FORM_DUPLICATE", "post");
	},

	// POST franchise/form-builder-form-set-default - Make a published form the module's default (params: id).
	FranchiseFormBuilderFormSetDefault: function (cb, args) {
		makeRequest(cb, args, "API_URN_FRANCHISE_FORM_BUILDER_FORM_SET_DEFAULT", "post");
	},

	// POST franchise/form-builder-form-destroy - Delete a form that is neither the default nor used by a branch (params: id).
	FranchiseFormBuilderFormDestroy: function (cb, args) {
		makeRequest(cb, args, "API_URN_FRANCHISE_FORM_BUILDER_FORM_DESTROY", "post");
	},

	/*
	 * ======================
	 * BRANCH ASSIGNMENT
	 * ======================
	 */

	// GET franchise/form-builder-branch-table-data - Branches with their student and enquiry forms and public link (params: search?, form_id?, page, perPage).
	FranchiseFormBuilderBranchTableData: function (cb, args) {
		makeRequest(cb, args, "API_URN_FRANCHISE_FORM_BUILDER_BRANCH_TABLE_DATA", "get");
	},

	// POST franchise/form-builder-branch-assign - Assign a form to branches; form_id '' = the default (params: module, form_id, school_ids JSON).
	FranchiseFormBuilderBranchAssign: function (cb, args) {
		makeRequest(cb, args, "API_URN_FRANCHISE_FORM_BUILDER_BRANCH_ASSIGN", "post");
	},

	// POST franchise/form-builder-branch-link-regenerate - Replace a branch's public enquiry link (params: school_id).
	FranchiseFormBuilderBranchLinkRegenerate: function (cb, args) {
		makeRequest(cb, args, "API_URN_FRANCHISE_FORM_BUILDER_BRANCH_LINK_REGENERATE", "post");
	},

	/*
	 * ======================
	 * BRANCH FORMS
	 * ======================
	 */

	// GET form-builder-branch-form - The form the login's branch fills in, with its lists and attributes (params: module).
	AdminFormBuilderBranchForm: function (cb, args) {
		makeRequest(cb, args, "API_URN_ADMIN_FORM_BUILDER_BRANCH_FORM", "get");
	},

	// GET franchise/form-builder-branch-form - The same for one of the franchise's branches (params: module, school_id).
	FranchiseFormBuilderBranchForm: function (cb, args) {
		makeRequest(cb, args, "API_URN_FRANCHISE_FORM_BUILDER_BRANCH_FORM", "get");
	},

	// POST form-builder-student-store - Add a student through the branch's form (params: form_id, form_version, values JSON, other_attributes_data JSON, files by field key).
	AdminFormBuilderStudentStore: function (cb, args) {
		makeRequest(cb, args, "API_URN_ADMIN_FORM_BUILDER_STUDENT_STORE", "post");
	},

	// POST franchise/form-builder-student-store - The same for one of the franchise's branches (params: school_id, …).
	FranchiseFormBuilderStudentStore: function (cb, args) {
		makeRequest(cb, args, "API_URN_FRANCHISE_FORM_BUILDER_STUDENT_STORE", "post");
	},
};
///////////////////////////Public Functions ENDS////////////////////////////////
