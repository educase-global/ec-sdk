// Info: Contains Core Functions Related to Hostel Management (settings, masters, setup wizard, class groups, hostels, blocks and floors, rooms and beds, residents, billing, dashboards and reports, mess, safety, hostel life, registers, parent app)
"use strict";

// Shared Dependencies (Managed by Loader)
var Lib;

// Exclusive Dependencies
var CONFIG; // Module Configration (Managed by Loader)

/////////////////////////// Module-Loader START ////////////////////////////////

module.exports = function (shared_libs, config) {
	// Shared Dependencies (Managed by Main Entry Module)
	Lib = shared_libs;

	// Module Configuration
	CONFIG = config;

	// Export Public Funtions of this module
	return HostelManagement;
};

//////////////////////////// Module-Loader END /////////////////////////////////

// Every Hostel Management API is on the Node server: callers pass serverType: "node" in params.
// Reads are scoped to the login's seat, hostel role and branch, so they pass noCache;
// only the static meta and route map use the SDK's 5-minute GET cache.
const makeRequest = (cb, args, configKey, method, noCache) => {
	Lib.Commons.httpHandler(
		function (err, http_status, http_headers, data) {
			if (err) {
				return cb(err);
			}
			cb(false, data);
		},
		CONFIG[configKey], // api urn
		method, // method
		args["params"], // request-params
		args["auth"], // auth
		noCache // noCache
	);
};

///////////////////////////Public Functions START//////////////////////////////
const HostelManagement = {
	/*
	 * ======================
	 * ADMIN - CORE (ROLE SWITCHER AND META)
	 * ======================
	 */

	// GET hostel-my-roles - Roles the login holds, its default role and the branches it can pick; feeds the role switcher (params: hostel_role).
	getHostelMyRoles: function (cb, args) {
		makeRequest(cb, args, "API_URN_HOSTEL_MY_ROLES", "get", true);
	},

	// GET hostel-meta - Static enums for every form: roles, the 10 tabs, settings groups, genders, billing periods, statuses, limits.
	getHostelMeta: function (cb, args) {
		makeRequest(cb, args, "API_URN_HOSTEL_META", "get", false);
	},

	// GET hostel-route-map - The module's 10 tabs, their screens and the APIs each screen calls.
	getHostelRouteMap: function (cb, args) {
		makeRequest(cb, args, "API_URN_HOSTEL_ROUTE_MAP", "get", false);
	},

	/*
	 * ======================
	 * ADMIN - SETTINGS
	 * ======================
	 */

	// GET hostel-settings-show - Effective settings of a branch, every group or one (params: group, school_id).
	getHostelSettingsShow: function (cb, args) {
		makeRequest(cb, args, "API_URN_HOSTEL_SETTINGS_SHOW", "get", true);
	},

	// POST hostel-settings-update - Partial update of one settings group (params: group + any of that group's fields, school_id).
	hostelSettingsUpdate: function (cb, args) {
		makeRequest(cb, args, "API_URN_HOSTEL_SETTINGS_UPDATE", "post");
	},

	// POST hostel-settings-reset - Drops a branch's own settings so it follows Head Office again (params: school_id for Head Office).
	hostelSettingsReset: function (cb, args) {
		makeRequest(cb, args, "API_URN_HOSTEL_SETTINGS_RESET", "post");
	},

	// GET hostel-branch-mode-list - Each branch's management mode (Head-office-managed or Self-managed).
	getHostelBranchModeList: function (cb, args) {
		makeRequest(cb, args, "API_URN_HOSTEL_BRANCH_MODE_LIST", "get", true);
	},

	/*
	 * ======================
	 * ADMIN - LEAVE TYPES
	 * ======================
	 */

	// GET hostel-leave-type-list - Leave types and their approval chain visible to the caller (inherited + own).
	getHostelLeaveTypeList: function (cb, args) {
		makeRequest(cb, args, "API_URN_HOSTEL_LEAVE_TYPE_LIST", "get", true);
	},

	// POST hostel-leave-type-store - Creates a leave type, or edits one when id is sent (params: id, name, description, requires_parent_approval, parent_approval_only_if_student, requires_warden_approval, requires_hostel_admin_approval, hostel_admin_after_days, max_duration_hours, sort_order, status).
	hostelLeaveTypeStore: function (cb, args) {
		makeRequest(cb, args, "API_URN_HOSTEL_LEAVE_TYPE_STORE", "post");
	},

	// POST hostel-leave-type-change-status - Activates / deactivates a leave type (params: id, status 0|1).
	hostelLeaveTypeChangeStatus: function (cb, args) {
		makeRequest(cb, args, "API_URN_HOSTEL_LEAVE_TYPE_CHANGE_STATUS", "post");
	},

	// POST hostel-leave-type-destroy - Deletes a leave type of the caller's own tier (params: id).
	hostelLeaveTypeDestroy: function (cb, args) {
		makeRequest(cb, args, "API_URN_HOSTEL_LEAVE_TYPE_DESTROY", "post");
	},

	/*
	 * ======================
	 * ADMIN - ROLL CALL SESSIONS
	 * ======================
	 */

	// GET hostel-rollcall-session-list - Roll call sessions of one hostel (params: hostel_id).
	getHostelRollcallSessionList: function (cb, args) {
		makeRequest(cb, args, "API_URN_HOSTEL_ROLLCALL_SESSION_LIST", "get", true);
	},

	// POST hostel-rollcall-session-store - Creates a roll call session, or edits one when id is sent (params: id, hostel_id, name, session_time, window_before_minutes, window_after_minutes, is_night, sort_order, status).
	hostelRollcallSessionStore: function (cb, args) {
		makeRequest(cb, args, "API_URN_HOSTEL_ROLLCALL_SESSION_STORE", "post");
	},

	// POST hostel-rollcall-session-change-status - Activates / deactivates a roll call session (params: id, status 0|1).
	hostelRollcallSessionChangeStatus: function (cb, args) {
		makeRequest(cb, args, "API_URN_HOSTEL_ROLLCALL_SESSION_CHANGE_STATUS", "post");
	},

	// POST hostel-rollcall-session-destroy - Deletes a roll call session (params: id).
	hostelRollcallSessionDestroy: function (cb, args) {
		makeRequest(cb, args, "API_URN_HOSTEL_ROLLCALL_SESSION_DESTROY", "post");
	},

	/*
	 * ======================
	 * ADMIN - MASTERS - ROOM TYPES
	 * ======================
	 */

	// GET hostel-room-type-table-data - Room types visible to the caller, with usage (params: page, perPage, search, status, order, dir, hostel_id, block_id).
	getHostelRoomTypeTableData: function (cb, args) {
		makeRequest(cb, args, "API_URN_HOSTEL_ROOM_TYPE_TABLE_DATA", "get", true);
	},

	// GET hostel-room-type-show - One room type (params: id).
	getHostelRoomTypeShow: function (cb, args) {
		makeRequest(cb, args, "API_URN_HOSTEL_ROOM_TYPE_SHOW", "get", true);
	},

	// GET hostel-room-type-dropdown - Active room types for room forms (params: include_inactive).
	getHostelRoomTypeDropdown: function (cb, args) {
		makeRequest(cb, args, "API_URN_HOSTEL_ROOM_TYPE_DROPDOWN", "get", true);
	},

	// POST hostel-room-type-store - Creates a room type (params: name, default_beds, amenities JSON, description, status).
	hostelRoomTypeStore: function (cb, args) {
		makeRequest(cb, args, "API_URN_HOSTEL_ROOM_TYPE_STORE", "post");
	},

	// POST hostel-room-type-update - Edits a room type; only the fields sent change (params: id + any create field).
	hostelRoomTypeUpdate: function (cb, args) {
		makeRequest(cb, args, "API_URN_HOSTEL_ROOM_TYPE_UPDATE", "post");
	},

	// POST hostel-room-type-change-status - Activates / deactivates a room type (params: id, status 0|1).
	hostelRoomTypeChangeStatus: function (cb, args) {
		makeRequest(cb, args, "API_URN_HOSTEL_ROOM_TYPE_CHANGE_STATUS", "post");
	},

	// POST hostel-room-type-destroy - Deletes an unused room type of the caller's own tier (params: id).
	hostelRoomTypeDestroy: function (cb, args) {
		makeRequest(cb, args, "API_URN_HOSTEL_ROOM_TYPE_DESTROY", "post");
	},

	/*
	 * ======================
	 * ADMIN - MASTERS - HOSTEL ITEMS
	 * ======================
	 */

	// GET hostel-item-table-data - Items issued at check-in, with stock (params: page, perPage, search, status, category, stock_source, is_returnable, order, dir).
	getHostelItemTableData: function (cb, args) {
		makeRequest(cb, args, "API_URN_HOSTEL_ITEM_TABLE_DATA", "get", true);
	},

	// GET hostel-item-show - One item and who holds it now (params: id).
	getHostelItemShow: function (cb, args) {
		makeRequest(cb, args, "API_URN_HOSTEL_ITEM_SHOW", "get", true);
	},

	// GET hostel-item-dropdown - Active items with current availability, for the check-in screen.
	getHostelItemDropdown: function (cb, args) {
		makeRequest(cb, args, "API_URN_HOSTEL_ITEM_DROPDOWN", "get", true);
	},

	// GET hostel-product-dropdown - Franchise inventory products an item can be linked to (params: search).
	getHostelProductDropdown: function (cb, args) {
		makeRequest(cb, args, "API_URN_HOSTEL_PRODUCT_DROPDOWN", "get", true);
	},

	// POST hostel-item-store - Creates an item with opening stock (params: name, category, stock_source inventory|hostel_stock, product_id, product_label, opening_qty, replacement_charge, is_returnable, description, status).
	hostelItemStore: function (cb, args) {
		makeRequest(cb, args, "API_URN_HOSTEL_ITEM_STORE", "post");
	},

	// POST hostel-item-update - Edits an item and receives stock with add_qty; only the fields sent change (params: id, add_qty + any create field except opening_qty).
	hostelItemUpdate: function (cb, args) {
		makeRequest(cb, args, "API_URN_HOSTEL_ITEM_UPDATE", "post");
	},

	// POST hostel-item-change-status - Activates / deactivates an item (params: id, status 0|1).
	hostelItemChangeStatus: function (cb, args) {
		makeRequest(cb, args, "API_URN_HOSTEL_ITEM_CHANGE_STATUS", "post");
	},

	// POST hostel-item-destroy - Deletes an item of the caller's own tier that was never issued (params: id).
	hostelItemDestroy: function (cb, args) {
		makeRequest(cb, args, "API_URN_HOSTEL_ITEM_DESTROY", "post");
	},

	/*
	 * ======================
	 * ADMIN - MASTERS - MEAL PLANS
	 * ======================
	 */

	// GET hostel-meal-plan-table-data - Meal plans visible to the caller, with usage (params: page, perPage, search, status, food_preference, kind, order, dir).
	getHostelMealPlanTableData: function (cb, args) {
		makeRequest(cb, args, "API_URN_HOSTEL_MEAL_PLAN_TABLE_DATA", "get", true);
	},

	// GET hostel-meal-plan-show - One meal plan (params: id).
	getHostelMealPlanShow: function (cb, args) {
		makeRequest(cb, args, "API_URN_HOSTEL_MEAL_PLAN_SHOW", "get", true);
	},

	// GET hostel-meal-plan-dropdown - Active meal plans for forms (params: kind hostel|lunch).
	getHostelMealPlanDropdown: function (cb, args) {
		makeRequest(cb, args, "API_URN_HOSTEL_MEAL_PLAN_DROPDOWN", "get", true);
	},

	// POST hostel-meal-plan-store - Creates a meal plan (params: name, food_preference, kind hostel|lunch, meal_slots JSON, description, status).
	hostelMealPlanStore: function (cb, args) {
		makeRequest(cb, args, "API_URN_HOSTEL_MEAL_PLAN_STORE", "post");
	},

	// POST hostel-meal-plan-update - Edits a meal plan; only the fields sent change (params: id, name, food_preference, kind, meal_slots JSON, description).
	hostelMealPlanUpdate: function (cb, args) {
		makeRequest(cb, args, "API_URN_HOSTEL_MEAL_PLAN_UPDATE", "post");
	},

	// POST hostel-meal-plan-change-status - Activates / deactivates a meal plan (params: id, status 0|1).
	hostelMealPlanChangeStatus: function (cb, args) {
		makeRequest(cb, args, "API_URN_HOSTEL_MEAL_PLAN_CHANGE_STATUS", "post");
	},

	// POST hostel-meal-plan-destroy - Deletes an unused meal plan of the caller's own tier (params: id).
	hostelMealPlanDestroy: function (cb, args) {
		makeRequest(cb, args, "API_URN_HOSTEL_MEAL_PLAN_DESTROY", "post");
	},

	/*
	 * ======================
	 * ADMIN - MASTERS - ACTIVITY TYPES
	 * ======================
	 */

	// GET hostel-activity-type-table-data - Activity types visible to the caller, with usage (params: page, perPage, search, status, order, dir).
	getHostelActivityTypeTableData: function (cb, args) {
		makeRequest(cb, args, "API_URN_HOSTEL_ACTIVITY_TYPE_TABLE_DATA", "get", true);
	},

	// GET hostel-activity-type-show - One activity type (params: id).
	getHostelActivityTypeShow: function (cb, args) {
		makeRequest(cb, args, "API_URN_HOSTEL_ACTIVITY_TYPE_SHOW", "get", true);
	},

	// GET hostel-activity-type-dropdown - Active activity types for forms.
	getHostelActivityTypeDropdown: function (cb, args) {
		makeRequest(cb, args, "API_URN_HOSTEL_ACTIVITY_TYPE_DROPDOWN", "get", true);
	},

	// POST hostel-activity-type-store - Creates an activity type (params: name, description, sort_order, status).
	hostelActivityTypeStore: function (cb, args) {
		makeRequest(cb, args, "API_URN_HOSTEL_ACTIVITY_TYPE_STORE", "post");
	},

	// POST hostel-activity-type-update - Edits an activity type; only the fields sent change (params: id, name, description, sort_order).
	hostelActivityTypeUpdate: function (cb, args) {
		makeRequest(cb, args, "API_URN_HOSTEL_ACTIVITY_TYPE_UPDATE", "post");
	},

	// POST hostel-activity-type-change-status - Activates / deactivates an activity type (params: id, status 0|1).
	hostelActivityTypeChangeStatus: function (cb, args) {
		makeRequest(cb, args, "API_URN_HOSTEL_ACTIVITY_TYPE_CHANGE_STATUS", "post");
	},

	// POST hostel-activity-type-destroy - Deletes an unused activity type of the caller's own tier (params: id).
	hostelActivityTypeDestroy: function (cb, args) {
		makeRequest(cb, args, "API_URN_HOSTEL_ACTIVITY_TYPE_DESTROY", "post");
	},

	/*
	 * ======================
	 * ADMIN - SETUP WIZARD
	 * ======================
	 */

	// POST hostel-setup-wizard-preview - Expands blocks, floors and room ranges into rooms and beds per floor and reports problems; writes nothing (params: blocks JSON).
	hostelSetupWizardPreview: function (cb, args) {
		makeRequest(cb, args, "API_URN_HOSTEL_SETUP_WIZARD_PREVIEW", "post");
	},

	// POST hostel-setup-wizard-publish - Creates the hostel with its blocks, floors, rooms and beds in one transaction and publishes it (params: name, gender, warden_staff_ids JSON, eligible_class_ids JSON, auto_allocate_rules JSON, billing_period, address, contact_number, description, blocks JSON).
	hostelSetupWizardPublish: function (cb, args) {
		makeRequest(cb, args, "API_URN_HOSTEL_SETUP_WIZARD_PUBLISH", "post");
	},

	/*
	 * ======================
	 * ADMIN - CLASS GROUPS
	 * ======================
	 */

	// GET hostel-class-dropdown - Every class of the branch with the class group it already belongs to.
	getHostelClassDropdown: function (cb, args) {
		makeRequest(cb, args, "API_URN_HOSTEL_CLASS_DROPDOWN", "get", true);
	},

	// GET hostel-class-group-table-data - Class groups of the branch (params: page, perPage, search, status, order, dir).
	getHostelClassGroupTableData: function (cb, args) {
		makeRequest(cb, args, "API_URN_HOSTEL_CLASS_GROUP_TABLE_DATA", "get", true);
	},

	// GET hostel-class-group-show - One class group (params: id).
	getHostelClassGroupShow: function (cb, args) {
		makeRequest(cb, args, "API_URN_HOSTEL_CLASS_GROUP_SHOW", "get", true);
	},

	// POST hostel-class-group-store - Creates a class group (params: name, class_ids JSON, status).
	hostelClassGroupStore: function (cb, args) {
		makeRequest(cb, args, "API_URN_HOSTEL_CLASS_GROUP_STORE", "post");
	},

	// POST hostel-class-group-update - Renames a class group or replaces its classes (params: id, name, class_ids JSON, status).
	hostelClassGroupUpdate: function (cb, args) {
		makeRequest(cb, args, "API_URN_HOSTEL_CLASS_GROUP_UPDATE", "post");
	},

	// POST hostel-class-group-change-status - Activates / deactivates a class group (params: id, status 0|1).
	hostelClassGroupChangeStatus: function (cb, args) {
		makeRequest(cb, args, "API_URN_HOSTEL_CLASS_GROUP_CHANGE_STATUS", "post");
	},

	// POST hostel-class-group-destroy - Deletes a class group and frees its classes (params: id).
	hostelClassGroupDestroy: function (cb, args) {
		makeRequest(cb, args, "API_URN_HOSTEL_CLASS_GROUP_DESTROY", "post");
	},

	/*
	 * ======================
	 * ADMIN - HOSTELS
	 * ======================
	 */

	// GET hostel-staff-dropdown - Active staff of the branch with where each is already assigned (params: search, purpose warden|mess_manager|in_charge).
	getHostelStaffDropdown: function (cb, args) {
		makeRequest(cb, args, "API_URN_HOSTEL_STAFF_DROPDOWN", "get", true);
	},

	// GET hostel-table-data - Hostel cards with capacity, occupied, vacant and reserved, plus a summary (params: page, perPage, search, status, gender, order, dir).
	getHostelTableData: function (cb, args) {
		makeRequest(cb, args, "API_URN_HOSTEL_TABLE_DATA", "get", true);
	},

	// GET hostel-show - One hostel: card fields, blocks with floors and room layout, wardens, roll call sessions and the setup checklist (params: id).
	getHostelShow: function (cb, args) {
		makeRequest(cb, args, "API_URN_HOSTEL_SHOW", "get", true);
	},

	// GET hostel-dropdown - Hostels in the caller's scope (params: status).
	getHostelDropdown: function (cb, args) {
		makeRequest(cb, args, "API_URN_HOSTEL_DROPDOWN", "get", true);
	},

	// POST hostel-store - Creates a hostel (params: name, code, gender boys|girls|coed, warden_staff_ids JSON, eligible_class_ids JSON, auto_allocate_rules JSON, billing_period, address, contact_number, description, status).
	hostelStore: function (cb, args) {
		makeRequest(cb, args, "API_URN_HOSTEL_STORE", "post");
	},

	// POST hostel-update - Edits a hostel; only the fields sent change (params: id + any create field except status).
	hostelUpdate: function (cb, args) {
		makeRequest(cb, args, "API_URN_HOSTEL_UPDATE", "post");
	},

	// POST hostel-change-status - Activates / deactivates a hostel (params: id, status 0|1).
	hostelChangeStatus: function (cb, args) {
		makeRequest(cb, args, "API_URN_HOSTEL_CHANGE_STATUS", "post");
	},

	// POST hostel-publish - Publishes a hostel so allocation opens (params: id).
	hostelPublish: function (cb, args) {
		makeRequest(cb, args, "API_URN_HOSTEL_PUBLISH", "post");
	},

	// POST hostel-destroy - Deletes a hostel that has no rooms (params: id).
	hostelDestroy: function (cb, args) {
		makeRequest(cb, args, "API_URN_HOSTEL_DESTROY", "post");
	},

	/*
	 * ======================
	 * ADMIN - BLOCKS AND FLOORS
	 * ======================
	 */

	// GET hostel-block-list - Blocks of a hostel with floors, room layout, counts and block wardens (params: hostel_id).
	getHostelBlockList: function (cb, args) {
		makeRequest(cb, args, "API_URN_HOSTEL_BLOCK_LIST", "get", true);
	},

	// GET hostel-block-show - One block (params: id).
	getHostelBlockShow: function (cb, args) {
		makeRequest(cb, args, "API_URN_HOSTEL_BLOCK_SHOW", "get", true);
	},

	// POST hostel-block-store - Creates a block and its floors (params: hostel_id, name, floor_count, gender boys|girls, ground_label, warden_staff_ids JSON, sort_order, status).
	hostelBlockStore: function (cb, args) {
		makeRequest(cb, args, "API_URN_HOSTEL_BLOCK_STORE", "post");
	},

	// POST hostel-block-update - Edits a block; only the fields sent change (params: id, name, gender, floor_count, ground_label, warden_staff_ids JSON, sort_order).
	hostelBlockUpdate: function (cb, args) {
		makeRequest(cb, args, "API_URN_HOSTEL_BLOCK_UPDATE", "post");
	},

	// POST hostel-block-change-status - Activates / deactivates a block (params: id, status 0|1).
	hostelBlockChangeStatus: function (cb, args) {
		makeRequest(cb, args, "API_URN_HOSTEL_BLOCK_CHANGE_STATUS", "post");
	},

	// POST hostel-block-destroy - Deletes an empty block with its floors (params: id).
	hostelBlockDestroy: function (cb, args) {
		makeRequest(cb, args, "API_URN_HOSTEL_BLOCK_DESTROY", "post");
	},

	// POST hostel-floor-store - Adds a floor to a block (params: block_id, label, level_no, sort_order).
	hostelFloorStore: function (cb, args) {
		makeRequest(cb, args, "API_URN_HOSTEL_FLOOR_STORE", "post");
	},

	// POST hostel-floor-update - Renames / reorders a floor (params: id, label, sort_order).
	hostelFloorUpdate: function (cb, args) {
		makeRequest(cb, args, "API_URN_HOSTEL_FLOOR_UPDATE", "post");
	},

	// POST hostel-floor-destroy - Deletes an empty floor (params: id).
	hostelFloorDestroy: function (cb, args) {
		makeRequest(cb, args, "API_URN_HOSTEL_FLOOR_DESTROY", "post");
	},

	/*
	 * ======================
	 * ADMIN - ROOMS AND BEDS
	 * ======================
	 */

	// GET hostel-room-grid - Room grid (params: hostel_id, block_id, room_type_id, vacancies_only, search).
	getHostelRoomGrid: function (cb, args) {
		makeRequest(cb, args, "API_URN_HOSTEL_ROOM_GRID", "get", true);
	},

	// GET hostel-room-show - Room drawer (params: id).
	getHostelRoomShow: function (cb, args) {
		makeRequest(cb, args, "API_URN_HOSTEL_ROOM_SHOW", "get", true);
	},

	// POST hostel-room-bulk-preview - Bulk create preview (params: block_id, floor_plans JSON).
	hostelRoomBulkPreview: function (cb, args) {
		makeRequest(cb, args, "API_URN_HOSTEL_ROOM_BULK_PREVIEW", "post");
	},

	// POST hostel-room-bulk-create - Bulk create rooms (params: block_id, floor_plans).
	hostelRoomBulkCreate: function (cb, args) {
		makeRequest(cb, args, "API_URN_HOSTEL_ROOM_BULK_CREATE", "post");
	},

	// GET hostel-room-import-template - Rooms import template (params: hostel_id). Returns an .xlsx file stream, not JSON.
	getHostelRoomImportTemplate: function (cb, args) {
		makeRequest(cb, args, "API_URN_HOSTEL_ROOM_IMPORT_TEMPLATE", "get", true);
	},

	// POST hostel-room-import - Rooms import (params: hostel_id, mode, userfile).
	hostelRoomImport: function (cb, args) {
		makeRequest(cb, args, "API_URN_HOSTEL_ROOM_IMPORT", "post");
	},

	// POST hostel-room-update - Room update (params: id, room_no, floor_id, room_type_id, bed_count, notes).
	hostelRoomUpdate: function (cb, args) {
		makeRequest(cb, args, "API_URN_HOSTEL_ROOM_UPDATE", "post");
	},

	// POST hostel-room-change-status - Room change status (params: id, status, reason).
	hostelRoomChangeStatus: function (cb, args) {
		makeRequest(cb, args, "API_URN_HOSTEL_ROOM_CHANGE_STATUS", "post");
	},

	// POST hostel-room-destroy - Room destroy (params: id).
	hostelRoomDestroy: function (cb, args) {
		makeRequest(cb, args, "API_URN_HOSTEL_ROOM_DESTROY", "post");
	},

	// POST hostel-bed-update - Bed rename (params: id, label).
	hostelBedUpdate: function (cb, args) {
		makeRequest(cb, args, "API_URN_HOSTEL_BED_UPDATE", "post");
	},

	// POST hostel-bed-block - Block bed (params: id, reason).
	hostelBedBlock: function (cb, args) {
		makeRequest(cb, args, "API_URN_HOSTEL_BED_BLOCK", "post");
	},

	// POST hostel-bed-unblock - Unblock bed (params: id).
	hostelBedUnblock: function (cb, args) {
		makeRequest(cb, args, "API_URN_HOSTEL_BED_UNBLOCK", "post");
	},

	// GET hostel-bulk-job-show - Bulk job status (params: id).
	getHostelBulkJobShow: function (cb, args) {
		makeRequest(cb, args, "API_URN_HOSTEL_BULK_JOB_SHOW", "get", true);
	},

	// GET hostel-bulk-job-list - Bulk jobs (recent) (params: hostel_id, status).
	getHostelBulkJobList: function (cb, args) {
		makeRequest(cb, args, "API_URN_HOSTEL_BULK_JOB_LIST", "get", true);
	},

	/*
	 * ======================
	 * ADMIN - RESIDENTS - REQUESTS
	 * ======================
	 */

	// GET hostel-request-table-data - Hostel requests (open) (params: status, hostel_id, room_type_id, source, year, search, order, dir, page, perPage).
	getHostelRequestTableData: function (cb, args) {
		makeRequest(cb, args, "API_URN_HOSTEL_REQUEST_TABLE_DATA", "get", true);
	},

	// GET hostel-request-history - Request history (params: status, ...).
	getHostelRequestHistory: function (cb, args) {
		makeRequest(cb, args, "API_URN_HOSTEL_REQUEST_HISTORY", "get", true);
	},

	// GET hostel-request-show - Request detail (params: id).
	getHostelRequestShow: function (cb, args) {
		makeRequest(cb, args, "API_URN_HOSTEL_REQUEST_SHOW", "get", true);
	},

	// GET hostel-student-dropdown - Students without a bed (params: search, year, school_id).
	getHostelStudentDropdown: function (cb, args) {
		makeRequest(cb, args, "API_URN_HOSTEL_STUDENT_DROPDOWN", "get", true);
	},

	// POST hostel-request-store - New hostel request (params: student_id, hostel_id, room_type_id, meal_plan_id, join_date, notes, year, school_id).
	hostelRequestStore: function (cb, args) {
		makeRequest(cb, args, "API_URN_HOSTEL_REQUEST_STORE", "post");
	},

	// POST hostel-request-update - Edit request (params: id, hostel_id, room_type_id, meal_plan_id, join_date, notes).
	hostelRequestUpdate: function (cb, args) {
		makeRequest(cb, args, "API_URN_HOSTEL_REQUEST_UPDATE", "post");
	},

	// POST hostel-request-waitlist - Move to waitlist (params: id).
	hostelRequestWaitlist: function (cb, args) {
		makeRequest(cb, args, "API_URN_HOSTEL_REQUEST_WAITLIST", "post");
	},

	// POST hostel-request-reject - Reject request (params: id, reason).
	hostelRequestReject: function (cb, args) {
		makeRequest(cb, args, "API_URN_HOSTEL_REQUEST_REJECT", "post");
	},

	// POST hostel-request-cancel - Cancel request / remove from waitlist (params: id, reason).
	hostelRequestCancel: function (cb, args) {
		makeRequest(cb, args, "API_URN_HOSTEL_REQUEST_CANCEL", "post");
	},

	/*
	 * ======================
	 * ADMIN - RESIDENTS - ALLOCATION
	 * ======================
	 */

	// GET hostel-eligible-beds - Eligible beds + checklist (params: request_id or student_id, hostel_id, room_type_id, bed_id, year).
	getHostelEligibleBeds: function (cb, args) {
		makeRequest(cb, args, "API_URN_HOSTEL_ELIGIBLE_BEDS", "get", true);
	},

	// POST hostel-allocate - Allocate a bed (params: request_id or student_id, bed_id, meal_plan_id, check_in_date, override_reason, year).
	hostelAllocate: function (cb, args) {
		makeRequest(cb, args, "API_URN_HOSTEL_ALLOCATE", "post");
	},

	// POST hostel-reservation-cancel - Cancel reservation (params: allocation_id, reason).
	hostelReservationCancel: function (cb, args) {
		makeRequest(cb, args, "API_URN_HOSTEL_RESERVATION_CANCEL", "post");
	},

	// POST hostel-auto-allocate-preview - Auto-allocate preview (params: hostel_id, request_ids JSON, rules JSON, override_reason).
	hostelAutoAllocatePreview: function (cb, args) {
		makeRequest(cb, args, "API_URN_HOSTEL_AUTO_ALLOCATE_PREVIEW", "post");
	},

	// POST hostel-auto-allocate-confirm - Auto-allocate confirm (params: same as preview).
	hostelAutoAllocateConfirm: function (cb, args) {
		makeRequest(cb, args, "API_URN_HOSTEL_AUTO_ALLOCATE_CONFIRM", "post");
	},

	// POST hostel-allocation-bills-preview - Allocate bills preview (params: same as hostel-allocate).
	hostelAllocationBillsPreview: function (cb, args) {
		makeRequest(cb, args, "API_URN_HOSTEL_ALLOCATION_BILLS_PREVIEW", "post");
	},

	/*
	 * ======================
	 * ADMIN - RESIDENTS - WAITLIST
	 * ======================
	 */

	// GET hostel-waitlist-table-data - Waitlist + vacancy alerts (params: hostel_id, room_type_id, search, year).
	getHostelWaitlistTableData: function (cb, args) {
		makeRequest(cb, args, "API_URN_HOSTEL_WAITLIST_TABLE_DATA", "get", true);
	},

	// POST hostel-waitlist-alert-dismiss - Dismiss vacancy alert (params: id).
	hostelWaitlistAlertDismiss: function (cb, args) {
		makeRequest(cb, args, "API_URN_HOSTEL_WAITLIST_ALERT_DISMISS", "post");
	},

	/*
	 * ======================
	 * ADMIN - RESIDENTS
	 * ======================
	 */

	// GET hostel-resident-table-data - Residents list (params: status, hostel_id, block_id, search, year, order, dir, page, perPage).
	getHostelResidentTableData: function (cb, args) {
		makeRequest(cb, args, "API_URN_HOSTEL_RESIDENT_TABLE_DATA", "get", true);
	},

	// POST hostel-resident-meal-plan-change - Change a resident's meal plan (params: allocation_id, to_meal_plan_id, override_reason).
	hostelResidentMealPlanChange: function (cb, args) {
		makeRequest(cb, args, "API_URN_HOSTEL_RESIDENT_MEAL_PLAN_CHANGE", "post");
	},

	// GET hostel-resident-meal-plan-change-list - Meal plan changes (params: allocation_id, hostel_id, status).
	getHostelResidentMealPlanChangeList: function (cb, args) {
		makeRequest(cb, args, "API_URN_HOSTEL_RESIDENT_MEAL_PLAN_CHANGE_LIST", "get", true);
	},

	/*
	 * ======================
	 * ADMIN - RESIDENTS - LIFECYCLE
	 * ======================
	 */

	// POST hostel-check-in - Check in (params: allocation_id, emergency_contact_confirmed, check_in_date, locker_no, laundry_opt_in, items JSON, room_photo).
	hostelCheckIn: function (cb, args) {
		makeRequest(cb, args, "API_URN_HOSTEL_CHECK_IN", "post");
	},

	// POST hostel-move - Move to another bed (params: allocation_id, to_bed_id, effective_date, reason, remarks).
	hostelMove: function (cb, args) {
		makeRequest(cb, args, "API_URN_HOSTEL_MOVE", "post");
	},

	// POST hostel-swap - Swap two students (params: allocation_id, other_allocation_id, effective_date, reason, remarks).
	hostelSwap: function (cb, args) {
		makeRequest(cb, args, "API_URN_HOSTEL_SWAP", "post");
	},

	// POST hostel-bulk-move - Move everyone out of a room (params: room_id, to_room_id, effective_date, reason, remarks).
	hostelBulkMove: function (cb, args) {
		makeRequest(cb, args, "API_URN_HOSTEL_BULK_MOVE", "post");
	},

	// GET hostel-issued-items - Issued items (check-out list) (params: allocation_id).
	getHostelIssuedItems: function (cb, args) {
		makeRequest(cb, args, "API_URN_HOSTEL_ISSUED_ITEMS", "get", true);
	},

	// POST hostel-check-out - Check out (params: allocation_id, reason, check_out_date, returns JSON, note).
	hostelCheckOut: function (cb, args) {
		makeRequest(cb, args, "API_URN_HOSTEL_CHECK_OUT", "post");
	},

	// GET hostel-allocation-history - Allocation history (params: student_id or allocation_id).
	getHostelAllocationHistory: function (cb, args) {
		makeRequest(cb, args, "API_URN_HOSTEL_ALLOCATION_HISTORY", "get", true);
	},

	// GET hostel-year-rollover-preview - Year-end rollover preview (params: hostel_id, year, school_id).
	getHostelYearRolloverPreview: function (cb, args) {
		makeRequest(cb, args, "API_URN_HOSTEL_YEAR_ROLLOVER_PREVIEW", "get", true);
	},

	// POST hostel-year-rollover-confirm - Year-end rollover confirm (params: decisions JSON, default_decision, hostel_id, year, school_id).
	hostelYearRolloverConfirm: function (cb, args) {
		makeRequest(cb, args, "API_URN_HOSTEL_YEAR_ROLLOVER_CONFIRM", "post");
	},

	// POST hostel-year-rollover-apply - Year-end rollover apply (params: check_out_date, hostel_id, year, school_id).
	hostelYearRolloverApply: function (cb, args) {
		makeRequest(cb, args, "API_URN_HOSTEL_YEAR_ROLLOVER_APPLY", "post");
	},

	// GET hostel-checkout-task-list - Transfer / TC check-out tasks (params: status, include_dismissed).
	getHostelCheckoutTaskList: function (cb, args) {
		makeRequest(cb, args, "API_URN_HOSTEL_CHECKOUT_TASK_LIST", "get", true);
	},

	// POST hostel-transfer-task-store - Raise a branch-transfer task (params: student_id, to_school_id, reason, source_ref).
	hostelTransferTaskStore: function (cb, args) {
		makeRequest(cb, args, "API_URN_HOSTEL_TRANSFER_TASK_STORE", "post");
	},

	// POST hostel-checkout-task-update - Dismiss / restore / cancel a task (params: id, action, reason).
	hostelCheckoutTaskUpdate: function (cb, args) {
		makeRequest(cb, args, "API_URN_HOSTEL_CHECKOUT_TASK_UPDATE", "post");
	},

	// POST hostel-laundry-update - Laundry on / off (params: allocation_id, laundry_opt_in).
	hostelLaundryUpdate: function (cb, args) {
		makeRequest(cb, args, "API_URN_HOSTEL_LAUNDRY_UPDATE", "post");
	},

	// POST hostel-check-in-bills-preview - Check-in bills preview (params: allocation_id, check_in_date, laundry_opt_in).
	hostelCheckInBillsPreview: function (cb, args) {
		makeRequest(cb, args, "API_URN_HOSTEL_CHECK_IN_BILLS_PREVIEW", "post");
	},

	/*
	 * ======================
	 * ADMIN - BILLING - CHARGE TYPES
	 * ======================
	 */

	// GET hostel-charge-type-list - Charge types (params: school_id).
	getHostelChargeTypeList: function (cb, args) {
		makeRequest(cb, args, "API_URN_HOSTEL_CHARGE_TYPE_LIST", "get", true);
	},

	// POST hostel-charge-type-update - Map a charge type to a billing head (params: id, billing_category_id, billing_sub_category_id, name).
	hostelChargeTypeUpdate: function (cb, args) {
		makeRequest(cb, args, "API_URN_HOSTEL_CHARGE_TYPE_UPDATE", "post");
	},

	// GET hostel-billing-category-dropdown - Billing categories.
	getHostelBillingCategoryDropdown: function (cb, args) {
		makeRequest(cb, args, "API_URN_HOSTEL_BILLING_CATEGORY_DROPDOWN", "get", true);
	},

	// GET hostel-billing-sub-category-dropdown - Billing sub-categories (params: category_id).
	getHostelBillingSubCategoryDropdown: function (cb, args) {
		makeRequest(cb, args, "API_URN_HOSTEL_BILLING_SUB_CATEGORY_DROPDOWN", "get", true);
	},

	/*
	 * ======================
	 * ADMIN - BILLING - RATES
	 * ======================
	 */

	// GET hostel-rate-matrix-show - Rate matrix (params: school_id, year, hostel_id).
	getHostelRateMatrixShow: function (cb, args) {
		makeRequest(cb, args, "API_URN_HOSTEL_RATE_MATRIX_SHOW", "get", true);
	},

	// POST hostel-rate-matrix-update - Save rates (params: school_id, year, cells JSON).
	hostelRateMatrixUpdate: function (cb, args) {
		makeRequest(cb, args, "API_URN_HOSTEL_RATE_MATRIX_UPDATE", "post");
	},

	// GET hostel-rate-lookup - Rate a student would pay (params: allocation_id, hostel_id + room_type_id + class_id, year).
	getHostelRateLookup: function (cb, args) {
		makeRequest(cb, args, "API_URN_HOSTEL_RATE_LOOKUP", "get", true);
	},

	// GET hostel-move-quote - Move cost preview (params: allocation_id, to_bed_id, effective_date).
	getHostelMoveQuote: function (cb, args) {
		makeRequest(cb, args, "API_URN_HOSTEL_MOVE_QUOTE", "get", true);
	},

	/*
	 * ======================
	 * ADMIN - BILLING - PACKAGES
	 * ======================
	 */

	// GET hostel-package-table-data - Packages (params: hostel_id, room_type_id, year, status, search, order, dir, page, perPage).
	getHostelPackageTableData: function (cb, args) {
		makeRequest(cb, args, "API_URN_HOSTEL_PACKAGE_TABLE_DATA", "get", true);
	},

	// GET hostel-package-show - Package (params: id).
	getHostelPackageShow: function (cb, args) {
		makeRequest(cb, args, "API_URN_HOSTEL_PACKAGE_SHOW", "get", true);
	},

	// GET hostel-package-suggest - Suggest packages (params: hostel_id, room_type_ids, meal_plan_ids, class_group_id, year).
	getHostelPackageSuggest: function (cb, args) {
		makeRequest(cb, args, "API_URN_HOSTEL_PACKAGE_SUGGEST", "get", true);
	},

	// POST hostel-package-store - Create packages (params: hostel_id, class_group_id, period, year, packages JSON).
	hostelPackageStore: function (cb, args) {
		makeRequest(cb, args, "API_URN_HOSTEL_PACKAGE_STORE", "post");
	},

	// POST hostel-package-update - Edit package (params: id, name, items).
	hostelPackageUpdate: function (cb, args) {
		makeRequest(cb, args, "API_URN_HOSTEL_PACKAGE_UPDATE", "post");
	},

	// POST hostel-package-change-status - Package on / off (params: id, status).
	hostelPackageChangeStatus: function (cb, args) {
		makeRequest(cb, args, "API_URN_HOSTEL_PACKAGE_CHANGE_STATUS", "post");
	},

	// POST hostel-package-destroy - Delete package (params: id).
	hostelPackageDestroy: function (cb, args) {
		makeRequest(cb, args, "API_URN_HOSTEL_PACKAGE_DESTROY", "post");
	},

	// POST hostel-package-allocate - Allocate package (params: student_id, package_id, items, from_date).
	hostelPackageAllocate: function (cb, args) {
		makeRequest(cb, args, "API_URN_HOSTEL_PACKAGE_ALLOCATE", "post");
	},

	// POST hostel-package-allocation-end - End package (params: id, to_date).
	hostelPackageAllocationEnd: function (cb, args) {
		makeRequest(cb, args, "API_URN_HOSTEL_PACKAGE_ALLOCATION_END", "post");
	},

	// GET hostel-package-allocation-table-data - Package allocations (params: status, package_id, student_id, hostel_id, search, page, perPage).
	getHostelPackageAllocationTableData: function (cb, args) {
		makeRequest(cb, args, "API_URN_HOSTEL_PACKAGE_ALLOCATION_TABLE_DATA", "get", true);
	},

	/*
	 * ======================
	 * ADMIN - BILLING - BILL RUN
	 * ======================
	 */

	// GET hostel-bill-run-preview - Bill run preview (params: hostel_id, period).
	getHostelBillRunPreview: function (cb, args) {
		makeRequest(cb, args, "API_URN_HOSTEL_BILL_RUN_PREVIEW", "get", true);
	},

	// POST hostel-bill-run-confirm - Raise the bill run (params: hostel_id, period, exclude_allocation_ids JSON).
	hostelBillRunConfirm: function (cb, args) {
		makeRequest(cb, args, "API_URN_HOSTEL_BILL_RUN_CONFIRM", "post");
	},

	// GET hostel-bill-run-list - Bill runs (params: hostel_id, page, perPage).
	getHostelBillRunList: function (cb, args) {
		makeRequest(cb, args, "API_URN_HOSTEL_BILL_RUN_LIST", "get", true);
	},

	// GET hostel-bill-table-data - Hostel bill lines (params: hostel_id, student_id, bill_run_id, post_status, status, search, page, perPage).
	getHostelBillTableData: function (cb, args) {
		makeRequest(cb, args, "API_URN_HOSTEL_BILL_TABLE_DATA", "get", true);
	},

	// POST hostel-bill-post-retry - Retry posting (params: ids JSON, student_id).
	hostelBillPostRetry: function (cb, args) {
		makeRequest(cb, args, "API_URN_HOSTEL_BILL_POST_RETRY", "post");
	},

	/*
	 * ======================
	 * ADMIN - BILLING - LEDGER
	 * ======================
	 */

	// GET hostel-student-ledger - Student hostel ledger (params: student_id, year).
	getHostelStudentLedger: function (cb, args) {
		makeRequest(cb, args, "API_URN_HOSTEL_STUDENT_LEDGER", "get", true);
	},

	// GET hostel-refund-table-data - Deposit refunds (params: student_id, status, page, perPage).
	getHostelRefundTableData: function (cb, args) {
		makeRequest(cb, args, "API_URN_HOSTEL_REFUND_TABLE_DATA", "get", true);
	},

	// GET hostel-concession-table-data - Concessions (params: student_id, status, search, order, dir, page, perPage).
	getHostelConcessionTableData: function (cb, args) {
		makeRequest(cb, args, "API_URN_HOSTEL_CONCESSION_TABLE_DATA", "get", true);
	},

	// POST hostel-concession-store - Add concession (params: student_id, name, mode, value, charge_type_ids JSON, from_date, to_date).
	hostelConcessionStore: function (cb, args) {
		makeRequest(cb, args, "API_URN_HOSTEL_CONCESSION_STORE", "post");
	},

	// POST hostel-concession-change-status - Concession on / off (params: id, status).
	hostelConcessionChangeStatus: function (cb, args) {
		makeRequest(cb, args, "API_URN_HOSTEL_CONCESSION_CHANGE_STATUS", "post");
	},

	// POST hostel-concession-destroy - Delete concession (params: id).
	hostelConcessionDestroy: function (cb, args) {
		makeRequest(cb, args, "API_URN_HOSTEL_CONCESSION_DESTROY", "post");
	},

	/*
	 * ======================
	 * ADMIN - BILLING - DEPOSITS AND REFUNDS
	 * ======================
	 */

	// POST hostel-checkout-settlement-preview - Check-out settlement preview (params: allocation_id, reason, check_out_date, returns JSON).
	hostelCheckoutSettlementPreview: function (cb, args) {
		makeRequest(cb, args, "API_URN_HOSTEL_CHECKOUT_SETTLEMENT_PREVIEW", "post");
	},

	// POST hostel-checkout-settlement-submit - Edit settlement (before approval) (params: refund_id, manual_deductions JSON, mode, remarks).
	hostelCheckoutSettlementSubmit: function (cb, args) {
		makeRequest(cb, args, "API_URN_HOSTEL_CHECKOUT_SETTLEMENT_SUBMIT", "post");
	},

	// GET hostel-refund-show - Refund detail (params: id).
	getHostelRefundShow: function (cb, args) {
		makeRequest(cb, args, "API_URN_HOSTEL_REFUND_SHOW", "get", true);
	},

	// POST hostel-refund-approve - Approve refund (params: refund_id, mode, remarks).
	hostelRefundApprove: function (cb, args) {
		makeRequest(cb, args, "API_URN_HOSTEL_REFUND_APPROVE", "post");
	},

	// POST hostel-refund-pay - Mark refund paid (params: refund_id, payment_method, payment_ref).
	hostelRefundPay: function (cb, args) {
		makeRequest(cb, args, "API_URN_HOSTEL_REFUND_PAY", "post");
	},

	// POST hostel-refund-reject - Reject refund (params: refund_id, reason).
	hostelRefundReject: function (cb, args) {
		makeRequest(cb, args, "API_URN_HOSTEL_REFUND_REJECT", "post");
	},

	/*
	 * ======================
	 * ADMIN - BILLING - CREDIT NOTES
	 * ======================
	 */

	// GET hostel-credit-note-table-data - Credit notes (params: status, source, student_id, search, page, perPage).
	getHostelCreditNoteTableData: function (cb, args) {
		makeRequest(cb, args, "API_URN_HOSTEL_CREDIT_NOTE_TABLE_DATA", "get", true);
	},

	// POST hostel-credit-note-store - Manual credit note (params: student_id, amount, reason).
	hostelCreditNoteStore: function (cb, args) {
		makeRequest(cb, args, "API_URN_HOSTEL_CREDIT_NOTE_STORE", "post");
	},

	/*
	 * ======================
	 * ADMIN - BILLING - FINES
	 * ======================
	 */

	// GET hostel-fine-table-data - Fines (params: status, student_id, hostel_id, search, order, dir, page, perPage).
	getHostelFineTableData: function (cb, args) {
		makeRequest(cb, args, "API_URN_HOSTEL_FINE_TABLE_DATA", "get", true);
	},

	// POST hostel-fine-store - Propose a fine (params: student_id, amount, reason).
	hostelFineStore: function (cb, args) {
		makeRequest(cb, args, "API_URN_HOSTEL_FINE_STORE", "post");
	},

	// POST hostel-fine-decide - Approve / reject a fine (params: id, decision, reject_reason).
	hostelFineDecide: function (cb, args) {
		makeRequest(cb, args, "API_URN_HOSTEL_FINE_DECIDE", "post");
	},

	/*
	 * ======================
	 * ADMIN - BILLING - SCHOOL LEDGER
	 * ======================
	 */

	// GET hostel-school-ledger - School ledger (params: school_id, year, hostel_id, search, due_only, page, perPage).
	getHostelSchoolLedger: function (cb, args) {
		makeRequest(cb, args, "API_URN_HOSTEL_SCHOOL_LEDGER", "get", true);
	},

	// GET hostel-school-ledger-export - School ledger Excel (params: same as hostel-school-ledger).
	getHostelSchoolLedgerExport: function (cb, args) {
		makeRequest(cb, args, "API_URN_HOSTEL_SCHOOL_LEDGER_EXPORT", "get", true);
	},

	/*
	 * ======================
	 * ADMIN - BILLING - WALLET
	 * ======================
	 */

	// GET hostel-wallet-table-data - Student wallets (params: student_id, search, page, perPage).
	getHostelWalletTableData: function (cb, args) {
		makeRequest(cb, args, "API_URN_HOSTEL_WALLET_TABLE_DATA", "get", true);
	},

	// GET hostel-wallet-txn-table-data - Wallet transactions (params: student_id, page, perPage).
	getHostelWalletTxnTableData: function (cb, args) {
		makeRequest(cb, args, "API_URN_HOSTEL_WALLET_TXN_TABLE_DATA", "get", true);
	},

	// POST hostel-wallet-topup - Wallet top-up (params: student_id, amount, payment_method, payment_ref, note).
	hostelWalletTopup: function (cb, args) {
		makeRequest(cb, args, "API_URN_HOSTEL_WALLET_TOPUP", "post");
	},

	// GET hostel-wallet-payable - Payable hostel bills (params: student_id).
	getHostelWalletPayable: function (cb, args) {
		makeRequest(cb, args, "API_URN_HOSTEL_WALLET_PAYABLE", "get", true);
	},

	// POST hostel-wallet-pay - Pay a bill from the wallet / deposit (params: student_id, billing_id, source).
	hostelWalletPay: function (cb, args) {
		makeRequest(cb, args, "API_URN_HOSTEL_WALLET_PAY", "post");
	},

	/*
	 * ======================
	 * ADMIN - OVERVIEW
	 * ======================
	 */

	// GET hostel-dashboard-admin - Hostel dashboard (params: school_id, hostel_id).
	getHostelDashboardAdmin: function (cb, args) {
		makeRequest(cb, args, "API_URN_HOSTEL_DASHBOARD_ADMIN", "get", true);
	},

	// GET hostel-dashboard-warden - Warden dashboard (params: hostel_id, school_id).
	getHostelDashboardWarden: function (cb, args) {
		makeRequest(cb, args, "API_URN_HOSTEL_DASHBOARD_WARDEN", "get", true);
	},

	// GET hostel-dashboard-mess - Mess manager dashboard (params: mess_id, school_id).
	getHostelDashboardMess: function (cb, args) {
		makeRequest(cb, args, "API_URN_HOSTEL_DASHBOARD_MESS", "get", true);
	},

	// GET hostel-overview-movements - Overview check-ins and check-outs (params: from, to, kind, hostel_id, dir, page, perPage).
	getHostelOverviewMovements: function (cb, args) {
		makeRequest(cb, args, "API_URN_HOSTEL_OVERVIEW_MOVEMENTS", "get", true);
	},

	// GET hostel-overview-alerts - Overview alerts (params: from, to, event, page, perPage).
	getHostelOverviewAlerts: function (cb, args) {
		makeRequest(cb, args, "API_URN_HOSTEL_OVERVIEW_ALERTS", "get", true);
	},

	// GET hostel-tab-counts - Tab badge counts for Residents, Billing, Safety and Registers (params: school_id, hostel_role).
	getHostelTabCounts: function (cb, args) {
		makeRequest(cb, args, "API_URN_HOSTEL_TAB_COUNTS", "get", true);
	},

	/*
	 * ======================
	 * ADMIN - REPORTS
	 * ======================
	 */

	// GET hostel-report-table-data - Reports (params: type, hostel_id, block_id, search, from, to, event, status, year, page, perPage).
	getHostelReportTableData: function (cb, args) {
		makeRequest(cb, args, "API_URN_HOSTEL_REPORT_TABLE_DATA", "get", true);
	},

	// GET hostel-report-export - Report Excel (params: same as hostel-report-table-data (no paging)).
	getHostelReportExport: function (cb, args) {
		makeRequest(cb, args, "API_URN_HOSTEL_REPORT_EXPORT", "get", true);
	},

	/*
	 * ======================
	 * ADMIN - MESS - SETUP
	 * ======================
	 */

	// GET hostel-mess-table-data - Messes (params: search, status, order, dir, page, perPage).
	getHostelMessTableData: function (cb, args) {
		makeRequest(cb, args, "API_URN_HOSTEL_MESS_TABLE_DATA", "get", true);
	},

	// GET hostel-mess-show - Mess detail (params: id).
	getHostelMessShow: function (cb, args) {
		makeRequest(cb, args, "API_URN_HOSTEL_MESS_SHOW", "get", true);
	},

	// GET hostel-mess-dropdown - Mess picker.
	getHostelMessDropdown: function (cb, args) {
		makeRequest(cb, args, "API_URN_HOSTEL_MESS_DROPDOWN", "get", true);
	},

	// POST hostel-mess-store - Create / update mess (params: id, name, status, hostel_ids JSON, manager_staff_ids JSON, school_id).
	hostelMessStore: function (cb, args) {
		makeRequest(cb, args, "API_URN_HOSTEL_MESS_STORE", "post");
	},

	// POST hostel-mess-slot-update - Meal slots (params: mess_id, slots JSON).
	hostelMessSlotUpdate: function (cb, args) {
		makeRequest(cb, args, "API_URN_HOSTEL_MESS_SLOT_UPDATE", "post");
	},

	// POST hostel-mess-change-status - Mess status (params: id, status).
	hostelMessChangeStatus: function (cb, args) {
		makeRequest(cb, args, "API_URN_HOSTEL_MESS_CHANGE_STATUS", "post");
	},

	// POST hostel-mess-destroy - Delete mess (params: id).
	hostelMessDestroy: function (cb, args) {
		makeRequest(cb, args, "API_URN_HOSTEL_MESS_DESTROY", "post");
	},

	/*
	 * ======================
	 * ADMIN - MESS - MENU
	 * ======================
	 */

	// GET hostel-menu-cycle-show - Menu (draft + published) (params: mess_id).
	getHostelMenuCycleShow: function (cb, args) {
		makeRequest(cb, args, "API_URN_HOSTEL_MENU_CYCLE_SHOW", "get", true);
	},

	// POST hostel-menu-cycle-store - Save menu draft (params: mess_id, weeks, name, cells JSON).
	hostelMenuCycleStore: function (cb, args) {
		makeRequest(cb, args, "API_URN_HOSTEL_MENU_CYCLE_STORE", "post");
	},

	// POST hostel-menu-publish - Publish menu (params: mess_id).
	hostelMenuPublish: function (cb, args) {
		makeRequest(cb, args, "API_URN_HOSTEL_MENU_PUBLISH", "post");
	},

	// GET hostel-special-menu-table-data - Special menus (params: mess_id, from, to, page, perPage).
	getHostelSpecialMenuTableData: function (cb, args) {
		makeRequest(cb, args, "API_URN_HOSTEL_SPECIAL_MENU_TABLE_DATA", "get", true);
	},

	// POST hostel-special-menu-store - Save special menu (params: mess_id, menu_date, occasion, cells JSON).
	hostelSpecialMenuStore: function (cb, args) {
		makeRequest(cb, args, "API_URN_HOSTEL_SPECIAL_MENU_STORE", "post");
	},

	// POST hostel-special-menu-destroy - Remove special menu (params: mess_id, menu_date).
	hostelSpecialMenuDestroy: function (cb, args) {
		makeRequest(cb, args, "API_URN_HOSTEL_SPECIAL_MENU_DESTROY", "post");
	},

	/*
	 * ======================
	 * ADMIN - MESS - DIETARY NOTES
	 * ======================
	 */

	// GET hostel-dietary-note-table-data - Dietary notes (params: mess_id, hostel_id, has_note, special_diet, search, page, perPage).
	getHostelDietaryNoteTableData: function (cb, args) {
		makeRequest(cb, args, "API_URN_HOSTEL_DIETARY_NOTE_TABLE_DATA", "get", true);
	},

	// POST hostel-dietary-note-store - Save dietary note (params: student_id, note, avoid_items, special_diet).
	hostelDietaryNoteStore: function (cb, args) {
		makeRequest(cb, args, "API_URN_HOSTEL_DIETARY_NOTE_STORE", "post");
	},

	/*
	 * ======================
	 * ADMIN - MESS - HEADCOUNT
	 * ======================
	 */

	// GET hostel-headcount - Headcount (params: mess_id, date, slot_key).
	getHostelHeadcount: function (cb, args) {
		makeRequest(cb, args, "API_URN_HOSTEL_HEADCOUNT", "get", true);
	},

	// POST hostel-headcount-freeze - Freeze headcount now (params: mess_id, slot_keys JSON, date).
	hostelHeadcountFreeze: function (cb, args) {
		makeRequest(cb, args, "API_URN_HOSTEL_HEADCOUNT_FREEZE", "post");
	},

	/*
	 * ======================
	 * ADMIN - MESS - ATTENDANCE
	 * ======================
	 */

	// POST hostel-meal-attendance-mark - Mark meal attendance (params: mess_id, slot_key, mode, student_ids JSON, qr_payload, date).
	hostelMealAttendanceMark: function (cb, args) {
		makeRequest(cb, args, "API_URN_HOSTEL_MEAL_ATTENDANCE_MARK", "post");
	},

	// GET hostel-meal-attendance-list - Meal attendance list (params: mess_id, slot_key, date, served, food_preference, page, perPage).
	getHostelMealAttendanceList: function (cb, args) {
		makeRequest(cb, args, "API_URN_HOSTEL_MEAL_ATTENDANCE_LIST", "get", true);
	},

	// POST hostel-meal-attendance-unmark - Undo served plate (params: mess_id, slot_key, student_ids, date, reason).
	hostelMealAttendanceUnmark: function (cb, args) {
		makeRequest(cb, args, "API_URN_HOSTEL_MEAL_ATTENDANCE_UNMARK", "post");
	},

	/*
	 * ======================
	 * ADMIN - MESS - GUESTS
	 * ======================
	 */

	// GET hostel-guest-meal-table-data - Guest meals (params: mess_id, status, from, to, slot_key, charge_to, search, order, dir, page, perPage).
	getHostelGuestMealTableData: function (cb, args) {
		makeRequest(cb, args, "API_URN_HOSTEL_GUEST_MEAL_TABLE_DATA", "get", true);
	},

	// POST hostel-guest-meal-store - Add guest meal (params: mess_id, meal_date, slot_key, guest_name, guest_type, meals, food_preference, charge_to, student_id, client_ref).
	hostelGuestMealStore: function (cb, args) {
		makeRequest(cb, args, "API_URN_HOSTEL_GUEST_MEAL_STORE", "post");
	},

	// POST hostel-guest-meal-destroy - Remove guest meal (params: id).
	hostelGuestMealDestroy: function (cb, args) {
		makeRequest(cb, args, "API_URN_HOSTEL_GUEST_MEAL_DESTROY", "post");
	},

	/*
	 * ======================
	 * ADMIN - MESS - DAY-SCHOLAR LUNCH
	 * ======================
	 */

	// GET hostel-lunch-enrollment-table-data - Lunch enrolments (params: status, mess_id, month, search, page, perPage).
	getHostelLunchEnrollmentTableData: function (cb, args) {
		makeRequest(cb, args, "API_URN_HOSTEL_LUNCH_ENROLLMENT_TABLE_DATA", "get", true);
	},

	// POST hostel-lunch-enrollment-store - Enrol day scholar (params: student_id, meal_plan_id, from_date, mess_id).
	hostelLunchEnrollmentStore: function (cb, args) {
		makeRequest(cb, args, "API_URN_HOSTEL_LUNCH_ENROLLMENT_STORE", "post");
	},

	// POST hostel-lunch-enrollment-plan-change - Change lunch plan (params: id, to_meal_plan_id).
	hostelLunchEnrollmentPlanChange: function (cb, args) {
		makeRequest(cb, args, "API_URN_HOSTEL_LUNCH_ENROLLMENT_PLAN_CHANGE", "post");
	},

	// POST hostel-lunch-enrollment-end - End lunch (params: id, to_date).
	hostelLunchEnrollmentEnd: function (cb, args) {
		makeRequest(cb, args, "API_URN_HOSTEL_LUNCH_ENROLLMENT_END", "post");
	},

	// POST hostel-lunch-enrollment-approve - Approve lunch request (params: id, from_date).
	hostelLunchEnrollmentApprove: function (cb, args) {
		makeRequest(cb, args, "API_URN_HOSTEL_LUNCH_ENROLLMENT_APPROVE", "post");
	},

	// POST hostel-lunch-enrollment-reject - Reject lunch request (params: id, reason).
	hostelLunchEnrollmentReject: function (cb, args) {
		makeRequest(cb, args, "API_URN_HOSTEL_LUNCH_ENROLLMENT_REJECT", "post");
	},

	// GET hostel-lunch-bill-run-preview - Lunch bill run preview (params: month, school_id).
	getHostelLunchBillRunPreview: function (cb, args) {
		makeRequest(cb, args, "API_URN_HOSTEL_LUNCH_BILL_RUN_PREVIEW", "get", true);
	},

	// POST hostel-lunch-bill-run-confirm - Raise lunch bills (params: month, exclude_enrollment_ids JSON, school_id).
	hostelLunchBillRunConfirm: function (cb, args) {
		makeRequest(cb, args, "API_URN_HOSTEL_LUNCH_BILL_RUN_CONFIRM", "post");
	},

	/*
	 * ======================
	 * ADMIN - MESS - FEEDBACK
	 * ======================
	 */

	// GET hostel-mess-feedback-table-data - Mess feedback (params: mess_id, from, to, slot_key, max_rating, search, page, perPage).
	getHostelMessFeedbackTableData: function (cb, args) {
		makeRequest(cb, args, "API_URN_HOSTEL_MESS_FEEDBACK_TABLE_DATA", "get", true);
	},

	/*
	 * ======================
	 * ADMIN - SAFETY - ROLL CALL
	 * ======================
	 */

	// GET hostel-rollcall-board - Roll call board (params: date, hostel_id, block_id).
	getHostelRollcallBoard: function (cb, args) {
		makeRequest(cb, args, "API_URN_HOSTEL_ROLLCALL_BOARD", "get", true);
	},

	// POST hostel-rollcall-open - Open roll call (params: session_id, block_id, date).
	hostelRollcallOpen: function (cb, args) {
		makeRequest(cb, args, "API_URN_HOSTEL_ROLLCALL_OPEN", "post");
	},

	// GET hostel-rollcall-show - Roll call list (params: run_id).
	getHostelRollcallShow: function (cb, args) {
		makeRequest(cb, args, "API_URN_HOSTEL_ROLLCALL_SHOW", "get", true);
	},

	// POST hostel-rollcall-mark - Mark roll call (params: run_id, marks JSON, qr_payload).
	hostelRollcallMark: function (cb, args) {
		makeRequest(cb, args, "API_URN_HOSTEL_ROLLCALL_MARK", "post");
	},

	// POST hostel-rollcall-mark-all-present - Mark all present (params: run_id).
	hostelRollcallMarkAllPresent: function (cb, args) {
		makeRequest(cb, args, "API_URN_HOSTEL_ROLLCALL_MARK_ALL_PRESENT", "post");
	},

	// POST hostel-rollcall-complete - Complete roll call (params: run_id).
	hostelRollcallComplete: function (cb, args) {
		makeRequest(cb, args, "API_URN_HOSTEL_ROLLCALL_COMPLETE", "post");
	},

	// POST hostel-rollcall-sync - Offline sync (params: marks JSON).
	hostelRollcallSync: function (cb, args) {
		makeRequest(cb, args, "API_URN_HOSTEL_ROLLCALL_SYNC", "post");
	},

	// GET hostel-rollcall-table-data - Roll call history (params: from, to, hostel_id, block_id, session_id, status, order, dir, page, perPage).
	getHostelRollcallTableData: function (cb, args) {
		makeRequest(cb, args, "API_URN_HOSTEL_ROLLCALL_TABLE_DATA", "get", true);
	},

	// POST hostel-rollcall-reopen - Reopen a roll call (params: run_id, reason).
	hostelRollcallReopen: function (cb, args) {
		makeRequest(cb, args, "API_URN_HOSTEL_ROLLCALL_REOPEN", "post");
	},

	/*
	 * ======================
	 * ADMIN - SAFETY - LEAVE
	 * ======================
	 */

	// GET hostel-leave-table-data - Leave & outpass (params: status, hostel_id, leave_type_id, student_id, from, to, search, order, dir, page, perPage).
	getHostelLeaveTableData: function (cb, args) {
		makeRequest(cb, args, "API_URN_HOSTEL_LEAVE_TABLE_DATA", "get", true);
	},

	// GET hostel-leave-inbox - Approval inbox (params: hostel_id, page, perPage).
	getHostelLeaveInbox: function (cb, args) {
		makeRequest(cb, args, "API_URN_HOSTEL_LEAVE_INBOX", "get", true);
	},

	// GET hostel-leave-show - Leave detail + gate pass (params: id).
	getHostelLeaveShow: function (cb, args) {
		makeRequest(cb, args, "API_URN_HOSTEL_LEAVE_SHOW", "get", true);
	},

	// POST hostel-leave-store - Raise leave (staff) (params: student_id, leave_type_id, from_at, to_at, destination, reason, pickup_name, pickup_relation, pickup_phone, pickup_id_type, pickup_id_last4).
	hostelLeaveStore: function (cb, args) {
		makeRequest(cb, args, "API_URN_HOSTEL_LEAVE_STORE", "post");
	},

	// POST hostel-leave-approve - Approve leave step (params: id, remark).
	hostelLeaveApprove: function (cb, args) {
		makeRequest(cb, args, "API_URN_HOSTEL_LEAVE_APPROVE", "post");
	},

	// POST hostel-leave-reject - Reject leave (params: id, reason).
	hostelLeaveReject: function (cb, args) {
		makeRequest(cb, args, "API_URN_HOSTEL_LEAVE_REJECT", "post");
	},

	// POST hostel-leave-cancel - Cancel leave (params: id, reason).
	hostelLeaveCancel: function (cb, args) {
		makeRequest(cb, args, "API_URN_HOSTEL_LEAVE_CANCEL", "post");
	},

	// GET hostel-leave-balance - Leave balance (params: student_id).
	getHostelLeaveBalance: function (cb, args) {
		makeRequest(cb, args, "API_URN_HOSTEL_LEAVE_BALANCE", "get", true);
	},

	// POST hostel-leave-update - Edit leave (params: id, from_at, to_at, destination, pickup_name, pickup_relation, pickup_phone, pickup_id_type, pickup_id_last4).
	hostelLeaveUpdate: function (cb, args) {
		makeRequest(cb, args, "API_URN_HOSTEL_LEAVE_UPDATE", "post");
	},

	// POST hostel-leave-destroy - Delete leave record (params: id, reason).
	hostelLeaveDestroy: function (cb, args) {
		makeRequest(cb, args, "API_URN_HOSTEL_LEAVE_DESTROY", "post");
	},

	/*
	 * ======================
	 * ADMIN - SAFETY - GATE
	 * ======================
	 */

	// GET hostel-gate-scan - Scan gate pass (params: q, school_id).
	getHostelGateScan: function (cb, args) {
		makeRequest(cb, args, "API_URN_HOSTEL_GATE_SCAN", "get", true);
	},

	// POST hostel-gate-exit - Mark exit (params: leave_id, person_name, person_relation, photo, source, event_at, client_ref).
	hostelGateExit: function (cb, args) {
		makeRequest(cb, args, "API_URN_HOSTEL_GATE_EXIT", "post");
	},

	// POST hostel-gate-return - Mark return (params: leave_id, person_name, person_relation, source, event_at, client_ref).
	hostelGateReturn: function (cb, args) {
		makeRequest(cb, args, "API_URN_HOSTEL_GATE_RETURN", "post");
	},

	// POST hostel-gate-emergency-exit - Emergency exit (override) (params: reason, leave_id, student_id, to_at, pickup_name, pickup_relation, pickup_phone, pickup_id_type, pickup_id_last4, destination, person_name, person_relation, photo, event_at, client_ref).
	hostelGateEmergencyExit: function (cb, args) {
		makeRequest(cb, args, "API_URN_HOSTEL_GATE_EMERGENCY_EXIT", "post");
	},

	// GET hostel-gate-log-table-data - Gate log (params: from, to, hostel_id, student_id, event, source, override, search, order, dir, page, perPage).
	getHostelGateLogTableData: function (cb, args) {
		makeRequest(cb, args, "API_URN_HOSTEL_GATE_LOG_TABLE_DATA", "get", true);
	},

	/*
	 * ======================
	 * ADMIN - HOSTEL LIFE - ROUTINE
	 * ======================
	 */

	// GET hostel-routine-show - Daily routine (params: hostel_id, day_type).
	getHostelRoutineShow: function (cb, args) {
		makeRequest(cb, args, "API_URN_HOSTEL_ROUTINE_SHOW", "get", true);
	},

	// POST hostel-routine-update - Save daily routine (params: hostel_id, day_type, slots JSON).
	hostelRoutineUpdate: function (cb, args) {
		makeRequest(cb, args, "API_URN_HOSTEL_ROUTINE_UPDATE", "post");
	},

	/*
	 * ======================
	 * ADMIN - HOSTEL LIFE - ACTIVITIES
	 * ======================
	 */

	// GET hostel-activity-table-data - Activities (params: activity_type_id, hostel_id, activity_status, schedule, outing, search, order, dir, page, perPage).
	getHostelActivityTableData: function (cb, args) {
		makeRequest(cb, args, "API_URN_HOSTEL_ACTIVITY_TABLE_DATA", "get", true);
	},

	// GET hostel-activity-show - Activity detail (params: id, history).
	getHostelActivityShow: function (cb, args) {
		makeRequest(cb, args, "API_URN_HOSTEL_ACTIVITY_SHOW", "get", true);
	},

	// POST hostel-activity-store - Save activity (params: id, activity_type_id, name, schedule_type, days_of_week JSON, activity_date, start_time, end_time, in_charge_staff_id, eligible_hostel_ids, eligible_class_ids, eligible_gender, capacity, charge_amount, charge_period, needs_consent, is_outing, status).
	hostelActivityStore: function (cb, args) {
		makeRequest(cb, args, "API_URN_HOSTEL_ACTIVITY_STORE", "post");
	},

	// POST hostel-activity-change-status - Activate / deactivate activity (params: id, status).
	hostelActivityChangeStatus: function (cb, args) {
		makeRequest(cb, args, "API_URN_HOSTEL_ACTIVITY_CHANGE_STATUS", "post");
	},

	// POST hostel-activity-destroy - Delete activity (params: id).
	hostelActivityDestroy: function (cb, args) {
		makeRequest(cb, args, "API_URN_HOSTEL_ACTIVITY_DESTROY", "post");
	},

	// GET hostel-activity-eligible-students - Eligible students (params: activity_id, search, page, perPage).
	getHostelActivityEligibleStudents: function (cb, args) {
		makeRequest(cb, args, "API_URN_HOSTEL_ACTIVITY_ELIGIBLE_STUDENTS", "get", true);
	},

	// POST hostel-activity-enroll - Enrol students (params: activity_id, student_ids JSON).
	hostelActivityEnroll: function (cb, args) {
		makeRequest(cb, args, "API_URN_HOSTEL_ACTIVITY_ENROLL", "post");
	},

	// POST hostel-activity-enrollment-update - Approve / reject / withdraw / promote (params: enrollment_id, action, reason, skip_queue).
	hostelActivityEnrollmentUpdate: function (cb, args) {
		makeRequest(cb, args, "API_URN_HOSTEL_ACTIVITY_ENROLLMENT_UPDATE", "post");
	},

	// GET hostel-activity-attendance - Session attendance (params: activity_id, session_date).
	getHostelActivityAttendance: function (cb, args) {
		makeRequest(cb, args, "API_URN_HOSTEL_ACTIVITY_ATTENDANCE", "get", true);
	},

	// POST hostel-activity-attendance-mark - Mark attendance (params: activity_id, session_date, marks JSON).
	hostelActivityAttendanceMark: function (cb, args) {
		makeRequest(cb, args, "API_URN_HOSTEL_ACTIVITY_ATTENDANCE_MARK", "post");
	},

	// POST hostel-activity-outing-depart - Outing departure (params: activity_id, session_date, student_ids).
	hostelActivityOutingDepart: function (cb, args) {
		makeRequest(cb, args, "API_URN_HOSTEL_ACTIVITY_OUTING_DEPART", "post");
	},

	// POST hostel-activity-outing-return - Outing return (params: activity_id, session_date, student_ids).
	hostelActivityOutingReturn: function (cb, args) {
		makeRequest(cb, args, "API_URN_HOSTEL_ACTIVITY_OUTING_RETURN", "post");
	},

	// POST hostel-activity-remark-store - Remark / achievement (params: id, activity_id, student_id, kind, text, session_date).
	hostelActivityRemarkStore: function (cb, args) {
		makeRequest(cb, args, "API_URN_HOSTEL_ACTIVITY_REMARK_STORE", "post");
	},

	// GET hostel-student-activities - Student activities (profile) (params: student_id).
	getHostelStudentActivities: function (cb, args) {
		makeRequest(cb, args, "API_URN_HOSTEL_STUDENT_ACTIVITIES", "get", true);
	},

	// POST hostel-activity-consent-remind - Remind parent of pending consent (params: enrollment_id).
	hostelActivityConsentRemind: function (cb, args) {
		makeRequest(cb, args, "API_URN_HOSTEL_ACTIVITY_CONSENT_REMIND", "post");
	},

	/*
	 * ======================
	 * ADMIN - HOSTEL LIFE - CALENDAR
	 * ======================
	 */

	// GET hostel-calendar - Hostel calendar (params: hostel_id, month).
	getHostelCalendar: function (cb, args) {
		makeRequest(cb, args, "API_URN_HOSTEL_CALENDAR", "get", true);
	},

	/*
	 * ======================
	 * ADMIN - REGISTERS - GUARDIANS
	 * ======================
	 */

	// GET hostel-guardian-table-data - Authorised guardians (params: student_id, hostel_id, status, search, page, perPage).
	getHostelGuardianTableData: function (cb, args) {
		makeRequest(cb, args, "API_URN_HOSTEL_GUARDIAN_TABLE_DATA", "get", true);
	},

	// POST hostel-guardian-store - Add / edit guardian (params: id, student_id, name, relation, phone, id_type, id_last4, photo).
	hostelGuardianStore: function (cb, args) {
		makeRequest(cb, args, "API_URN_HOSTEL_GUARDIAN_STORE", "post");
	},

	// POST hostel-guardian-decide - Approve / reject parent request (params: id, decision, reason).
	hostelGuardianDecide: function (cb, args) {
		makeRequest(cb, args, "API_URN_HOSTEL_GUARDIAN_DECIDE", "post");
	},

	// POST hostel-guardian-change-status - Deactivate / re-approve guardian (params: id, status).
	hostelGuardianChangeStatus: function (cb, args) {
		makeRequest(cb, args, "API_URN_HOSTEL_GUARDIAN_CHANGE_STATUS", "post");
	},

	/*
	 * ======================
	 * ADMIN - REGISTERS - VISITS
	 * ======================
	 */

	// GET hostel-visiting-rule-show - Visiting rules (params: hostel_id).
	getHostelVisitingRuleShow: function (cb, args) {
		makeRequest(cb, args, "API_URN_HOSTEL_VISITING_RULE_SHOW", "get", true);
	},

	// POST hostel-visiting-rule-update - Save visiting rules (params: hostel_id, visiting_days JSON, from_time, to_time, max_visitors, prebooking_enabled).
	hostelVisitingRuleUpdate: function (cb, args) {
		makeRequest(cb, args, "API_URN_HOSTEL_VISITING_RULE_UPDATE", "post");
	},

	// GET hostel-visit-board - Today's visitor board (params: hostel_id).
	getHostelVisitBoard: function (cb, args) {
		makeRequest(cb, args, "API_URN_HOSTEL_VISIT_BOARD", "get", true);
	},

	// GET hostel-visit-check - Check a visitor (params: student_id, guardian_id | booking_id | visitor_name, visitor_relation, visitor_phone, visitor_count).
	getHostelVisitCheck: function (cb, args) {
		makeRequest(cb, args, "API_URN_HOSTEL_VISIT_CHECK", "get", true);
	},

	// POST hostel-visit-entry - Record visitor entry (params: student_id, guardian_id | booking_id | visitor_name, visitor_relation, visitor_phone, visitor_count, items_handed, override_reason).
	hostelVisitEntry: function (cb, args) {
		makeRequest(cb, args, "API_URN_HOSTEL_VISIT_ENTRY", "post");
	},

	// POST hostel-visit-exit - Record visitor exit (params: id).
	hostelVisitExit: function (cb, args) {
		makeRequest(cb, args, "API_URN_HOSTEL_VISIT_EXIT", "post");
	},

	// GET hostel-visit-table-data - Visitor log (params: hostel_id, student_id, status, override_only, from_date, to_date, search, page, perPage).
	getHostelVisitTableData: function (cb, args) {
		makeRequest(cb, args, "API_URN_HOSTEL_VISIT_TABLE_DATA", "get", true);
	},

	/*
	 * ======================
	 * ADMIN - REGISTERS - COMPLAINTS
	 * ======================
	 */

	// GET hostel-complaint-category-table-data - Complaint categories (params: status, search, page, perPage).
	getHostelComplaintCategoryTableData: function (cb, args) {
		makeRequest(cb, args, "API_URN_HOSTEL_COMPLAINT_CATEGORY_TABLE_DATA", "get", true);
	},

	// GET hostel-complaint-category-dropdown - Complaint category picker.
	getHostelComplaintCategoryDropdown: function (cb, args) {
		makeRequest(cb, args, "API_URN_HOSTEL_COMPLAINT_CATEGORY_DROPDOWN", "get", true);
	},

	// POST hostel-complaint-category-store - Add / edit / status / delete category (params: id, name, sla_hours, is_private, status).
	hostelComplaintCategoryStore: function (cb, args) {
		makeRequest(cb, args, "API_URN_HOSTEL_COMPLAINT_CATEGORY_STORE", "post");
	},

	// POST hostel-complaint-category-update - Add / edit / status / delete category (category update) (params: id, name, sla_hours, is_private, status).
	hostelComplaintCategoryUpdate: function (cb, args) {
		makeRequest(cb, args, "API_URN_HOSTEL_COMPLAINT_CATEGORY_UPDATE", "post");
	},

	// POST hostel-complaint-category-change-status - Add / edit / status / delete category (change status) (params: id, name, sla_hours, is_private, status).
	hostelComplaintCategoryChangeStatus: function (cb, args) {
		makeRequest(cb, args, "API_URN_HOSTEL_COMPLAINT_CATEGORY_CHANGE_STATUS", "post");
	},

	// POST hostel-complaint-category-destroy - Add / edit / status / delete category (category destroy) (params: id, name, sla_hours, is_private, status).
	hostelComplaintCategoryDestroy: function (cb, args) {
		makeRequest(cb, args, "API_URN_HOSTEL_COMPLAINT_CATEGORY_DESTROY", "post");
	},

	// GET hostel-complaint-table-data - Complaints (params: tab, hostel_id, category_id, priority, student_id, from_date, to_date, search, page, perPage).
	getHostelComplaintTableData: function (cb, args) {
		makeRequest(cb, args, "API_URN_HOSTEL_COMPLAINT_TABLE_DATA", "get", true);
	},

	// GET hostel-complaint-show - Complaint detail (params: id).
	getHostelComplaintShow: function (cb, args) {
		makeRequest(cb, args, "API_URN_HOSTEL_COMPLAINT_SHOW", "get", true);
	},

	// POST hostel-complaint-store - Raise complaint (params: hostel_id, category_id, room_id, description, priority, photos).
	hostelComplaintStore: function (cb, args) {
		makeRequest(cb, args, "API_URN_HOSTEL_COMPLAINT_STORE", "post");
	},

	// POST hostel-complaint-update-status - Complaint step (params: id, status, assigned_staff_id, remark).
	hostelComplaintUpdateStatus: function (cb, args) {
		makeRequest(cb, args, "API_URN_HOSTEL_COMPLAINT_UPDATE_STATUS", "post");
	},

	// POST hostel-complaint-block - Hold / release beds for maintenance (params: id, action, bed_id, whole_room).
	hostelComplaintBlock: function (cb, args) {
		makeRequest(cb, args, "API_URN_HOSTEL_COMPLAINT_BLOCK", "post");
	},

	// POST hostel-complaint-update - Edit complaint details (params: id, category_id, room_id, description, priority).
	hostelComplaintUpdate: function (cb, args) {
		makeRequest(cb, args, "API_URN_HOSTEL_COMPLAINT_UPDATE", "post");
	},

	/*
	 * ======================
	 * ADMIN - REGISTERS - SICK BAY
	 * ======================
	 */

	// GET hostel-sickbay-table-data - Sick bay register (params: hostel_id, student_id, action, open_only, from_date, to_date, search, page, perPage).
	getHostelSickbayTableData: function (cb, args) {
		makeRequest(cb, args, "API_URN_HOSTEL_SICKBAY_TABLE_DATA", "get", true);
	},

	// POST hostel-sickbay-store - Sick bay entry (params: id, student_id, entry_at, symptoms, action, medicine, special_diet, discharge_at).
	hostelSickbayStore: function (cb, args) {
		makeRequest(cb, args, "API_URN_HOSTEL_SICKBAY_STORE", "post");
	},

	// POST hostel-sickbay-discharge - Discharge (params: id, discharge_at).
	hostelSickbayDischarge: function (cb, args) {
		makeRequest(cb, args, "API_URN_HOSTEL_SICKBAY_DISCHARGE", "post");
	},

	// POST hostel-sickbay-archive - Archive sick bay entry (params: id, reason).
	hostelSickbayArchive: function (cb, args) {
		makeRequest(cb, args, "API_URN_HOSTEL_SICKBAY_ARCHIVE", "post");
	},

	/*
	 * ======================
	 * FRANCHISE - CORE (ROLE SWITCHER AND META)
	 * Head Office twins under franchise/: school_id acts on one branch, omitted = the franchise tier.
	 * ======================
	 */

	// GET franchise/hostel-my-roles - Head Office twin of getHostelMyRoles.
	getFranchiseHostelMyRoles: function (cb, args) {
		makeRequest(cb, args, "API_URN_FRANCHISE_HOSTEL_MY_ROLES", "get", true);
	},

	// GET franchise/hostel-meta - Head Office twin of getHostelMeta.
	getFranchiseHostelMeta: function (cb, args) {
		makeRequest(cb, args, "API_URN_FRANCHISE_HOSTEL_META", "get", false);
	},

	// GET franchise/hostel-route-map - Head Office twin of getHostelRouteMap.
	getFranchiseHostelRouteMap: function (cb, args) {
		makeRequest(cb, args, "API_URN_FRANCHISE_HOSTEL_ROUTE_MAP", "get", false);
	},

	// GET franchise/hostel-branch-dropdown - Branches the Head Office login can act on. Head Office only.
	getFranchiseHostelBranchDropdown: function (cb, args) {
		makeRequest(cb, args, "API_URN_FRANCHISE_HOSTEL_BRANCH_DROPDOWN", "get", true);
	},

	/*
	 * ======================
	 * FRANCHISE - SETTINGS
	 * ======================
	 */

	// GET franchise/hostel-settings-show - Head Office twin of getHostelSettingsShow.
	getFranchiseHostelSettingsShow: function (cb, args) {
		makeRequest(cb, args, "API_URN_FRANCHISE_HOSTEL_SETTINGS_SHOW", "get", true);
	},

	// POST franchise/hostel-settings-update - Head Office twin of hostelSettingsUpdate.
	franchiseHostelSettingsUpdate: function (cb, args) {
		makeRequest(cb, args, "API_URN_FRANCHISE_HOSTEL_SETTINGS_UPDATE", "post");
	},

	// POST franchise/hostel-settings-reset - Head Office twin of hostelSettingsReset.
	franchiseHostelSettingsReset: function (cb, args) {
		makeRequest(cb, args, "API_URN_FRANCHISE_HOSTEL_SETTINGS_RESET", "post");
	},

	// GET franchise/hostel-branch-mode-list - Head Office twin of getHostelBranchModeList.
	getFranchiseHostelBranchModeList: function (cb, args) {
		makeRequest(cb, args, "API_URN_FRANCHISE_HOSTEL_BRANCH_MODE_LIST", "get", true);
	},

	// POST franchise/hostel-branch-mode-update - Makes a branch Head-office-managed or Self-managed (params: school_id, mode ho|self, owner_name, include_in_reports, reason). Head Office only.
	franchiseHostelBranchModeUpdate: function (cb, args) {
		makeRequest(cb, args, "API_URN_FRANCHISE_HOSTEL_BRANCH_MODE_UPDATE", "post");
	},

	/*
	 * ======================
	 * FRANCHISE - LEAVE TYPES
	 * ======================
	 */

	// GET franchise/hostel-leave-type-list - Head Office twin of getHostelLeaveTypeList.
	getFranchiseHostelLeaveTypeList: function (cb, args) {
		makeRequest(cb, args, "API_URN_FRANCHISE_HOSTEL_LEAVE_TYPE_LIST", "get", true);
	},

	// POST franchise/hostel-leave-type-store - Head Office twin of hostelLeaveTypeStore.
	franchiseHostelLeaveTypeStore: function (cb, args) {
		makeRequest(cb, args, "API_URN_FRANCHISE_HOSTEL_LEAVE_TYPE_STORE", "post");
	},

	// POST franchise/hostel-leave-type-change-status - Head Office twin of hostelLeaveTypeChangeStatus.
	franchiseHostelLeaveTypeChangeStatus: function (cb, args) {
		makeRequest(cb, args, "API_URN_FRANCHISE_HOSTEL_LEAVE_TYPE_CHANGE_STATUS", "post");
	},

	// POST franchise/hostel-leave-type-destroy - Head Office twin of hostelLeaveTypeDestroy.
	franchiseHostelLeaveTypeDestroy: function (cb, args) {
		makeRequest(cb, args, "API_URN_FRANCHISE_HOSTEL_LEAVE_TYPE_DESTROY", "post");
	},

	/*
	 * ======================
	 * FRANCHISE - ROLL CALL SESSIONS
	 * ======================
	 */

	// GET franchise/hostel-rollcall-session-list - Head Office twin of getHostelRollcallSessionList.
	getFranchiseHostelRollcallSessionList: function (cb, args) {
		makeRequest(cb, args, "API_URN_FRANCHISE_HOSTEL_ROLLCALL_SESSION_LIST", "get", true);
	},

	// POST franchise/hostel-rollcall-session-store - Head Office twin of hostelRollcallSessionStore.
	franchiseHostelRollcallSessionStore: function (cb, args) {
		makeRequest(cb, args, "API_URN_FRANCHISE_HOSTEL_ROLLCALL_SESSION_STORE", "post");
	},

	// POST franchise/hostel-rollcall-session-change-status - Head Office twin of hostelRollcallSessionChangeStatus.
	franchiseHostelRollcallSessionChangeStatus: function (cb, args) {
		makeRequest(cb, args, "API_URN_FRANCHISE_HOSTEL_ROLLCALL_SESSION_CHANGE_STATUS", "post");
	},

	// POST franchise/hostel-rollcall-session-destroy - Head Office twin of hostelRollcallSessionDestroy.
	franchiseHostelRollcallSessionDestroy: function (cb, args) {
		makeRequest(cb, args, "API_URN_FRANCHISE_HOSTEL_ROLLCALL_SESSION_DESTROY", "post");
	},

	/*
	 * ======================
	 * FRANCHISE - MASTERS - ROOM TYPES
	 * ======================
	 */

	// GET franchise/hostel-room-type-table-data - Head Office twin of getHostelRoomTypeTableData.
	getFranchiseHostelRoomTypeTableData: function (cb, args) {
		makeRequest(cb, args, "API_URN_FRANCHISE_HOSTEL_ROOM_TYPE_TABLE_DATA", "get", true);
	},

	// GET franchise/hostel-room-type-show - Head Office twin of getHostelRoomTypeShow.
	getFranchiseHostelRoomTypeShow: function (cb, args) {
		makeRequest(cb, args, "API_URN_FRANCHISE_HOSTEL_ROOM_TYPE_SHOW", "get", true);
	},

	// GET franchise/hostel-room-type-dropdown - Head Office twin of getHostelRoomTypeDropdown.
	getFranchiseHostelRoomTypeDropdown: function (cb, args) {
		makeRequest(cb, args, "API_URN_FRANCHISE_HOSTEL_ROOM_TYPE_DROPDOWN", "get", true);
	},

	// POST franchise/hostel-room-type-store - Head Office twin of hostelRoomTypeStore.
	franchiseHostelRoomTypeStore: function (cb, args) {
		makeRequest(cb, args, "API_URN_FRANCHISE_HOSTEL_ROOM_TYPE_STORE", "post");
	},

	// POST franchise/hostel-room-type-update - Head Office twin of hostelRoomTypeUpdate.
	franchiseHostelRoomTypeUpdate: function (cb, args) {
		makeRequest(cb, args, "API_URN_FRANCHISE_HOSTEL_ROOM_TYPE_UPDATE", "post");
	},

	// POST franchise/hostel-room-type-change-status - Head Office twin of hostelRoomTypeChangeStatus.
	franchiseHostelRoomTypeChangeStatus: function (cb, args) {
		makeRequest(cb, args, "API_URN_FRANCHISE_HOSTEL_ROOM_TYPE_CHANGE_STATUS", "post");
	},

	// POST franchise/hostel-room-type-destroy - Head Office twin of hostelRoomTypeDestroy.
	franchiseHostelRoomTypeDestroy: function (cb, args) {
		makeRequest(cb, args, "API_URN_FRANCHISE_HOSTEL_ROOM_TYPE_DESTROY", "post");
	},

	/*
	 * ======================
	 * FRANCHISE - MASTERS - HOSTEL ITEMS
	 * ======================
	 */

	// GET franchise/hostel-item-table-data - Head Office twin of getHostelItemTableData.
	getFranchiseHostelItemTableData: function (cb, args) {
		makeRequest(cb, args, "API_URN_FRANCHISE_HOSTEL_ITEM_TABLE_DATA", "get", true);
	},

	// GET franchise/hostel-item-show - Head Office twin of getHostelItemShow.
	getFranchiseHostelItemShow: function (cb, args) {
		makeRequest(cb, args, "API_URN_FRANCHISE_HOSTEL_ITEM_SHOW", "get", true);
	},

	// GET franchise/hostel-item-dropdown - Head Office twin of getHostelItemDropdown.
	getFranchiseHostelItemDropdown: function (cb, args) {
		makeRequest(cb, args, "API_URN_FRANCHISE_HOSTEL_ITEM_DROPDOWN", "get", true);
	},

	// GET franchise/hostel-product-dropdown - Head Office twin of getHostelProductDropdown.
	getFranchiseHostelProductDropdown: function (cb, args) {
		makeRequest(cb, args, "API_URN_FRANCHISE_HOSTEL_PRODUCT_DROPDOWN", "get", true);
	},

	// POST franchise/hostel-item-store - Head Office twin of hostelItemStore.
	franchiseHostelItemStore: function (cb, args) {
		makeRequest(cb, args, "API_URN_FRANCHISE_HOSTEL_ITEM_STORE", "post");
	},

	// POST franchise/hostel-item-update - Head Office twin of hostelItemUpdate.
	franchiseHostelItemUpdate: function (cb, args) {
		makeRequest(cb, args, "API_URN_FRANCHISE_HOSTEL_ITEM_UPDATE", "post");
	},

	// POST franchise/hostel-item-change-status - Head Office twin of hostelItemChangeStatus.
	franchiseHostelItemChangeStatus: function (cb, args) {
		makeRequest(cb, args, "API_URN_FRANCHISE_HOSTEL_ITEM_CHANGE_STATUS", "post");
	},

	// POST franchise/hostel-item-destroy - Head Office twin of hostelItemDestroy.
	franchiseHostelItemDestroy: function (cb, args) {
		makeRequest(cb, args, "API_URN_FRANCHISE_HOSTEL_ITEM_DESTROY", "post");
	},

	/*
	 * ======================
	 * FRANCHISE - MASTERS - MEAL PLANS
	 * ======================
	 */

	// GET franchise/hostel-meal-plan-table-data - Head Office twin of getHostelMealPlanTableData.
	getFranchiseHostelMealPlanTableData: function (cb, args) {
		makeRequest(cb, args, "API_URN_FRANCHISE_HOSTEL_MEAL_PLAN_TABLE_DATA", "get", true);
	},

	// GET franchise/hostel-meal-plan-show - Head Office twin of getHostelMealPlanShow.
	getFranchiseHostelMealPlanShow: function (cb, args) {
		makeRequest(cb, args, "API_URN_FRANCHISE_HOSTEL_MEAL_PLAN_SHOW", "get", true);
	},

	// GET franchise/hostel-meal-plan-dropdown - Head Office twin of getHostelMealPlanDropdown.
	getFranchiseHostelMealPlanDropdown: function (cb, args) {
		makeRequest(cb, args, "API_URN_FRANCHISE_HOSTEL_MEAL_PLAN_DROPDOWN", "get", true);
	},

	// POST franchise/hostel-meal-plan-store - Head Office twin of hostelMealPlanStore.
	franchiseHostelMealPlanStore: function (cb, args) {
		makeRequest(cb, args, "API_URN_FRANCHISE_HOSTEL_MEAL_PLAN_STORE", "post");
	},

	// POST franchise/hostel-meal-plan-update - Head Office twin of hostelMealPlanUpdate.
	franchiseHostelMealPlanUpdate: function (cb, args) {
		makeRequest(cb, args, "API_URN_FRANCHISE_HOSTEL_MEAL_PLAN_UPDATE", "post");
	},

	// POST franchise/hostel-meal-plan-change-status - Head Office twin of hostelMealPlanChangeStatus.
	franchiseHostelMealPlanChangeStatus: function (cb, args) {
		makeRequest(cb, args, "API_URN_FRANCHISE_HOSTEL_MEAL_PLAN_CHANGE_STATUS", "post");
	},

	// POST franchise/hostel-meal-plan-destroy - Head Office twin of hostelMealPlanDestroy.
	franchiseHostelMealPlanDestroy: function (cb, args) {
		makeRequest(cb, args, "API_URN_FRANCHISE_HOSTEL_MEAL_PLAN_DESTROY", "post");
	},

	/*
	 * ======================
	 * FRANCHISE - MASTERS - ACTIVITY TYPES
	 * ======================
	 */

	// GET franchise/hostel-activity-type-table-data - Head Office twin of getHostelActivityTypeTableData.
	getFranchiseHostelActivityTypeTableData: function (cb, args) {
		makeRequest(cb, args, "API_URN_FRANCHISE_HOSTEL_ACTIVITY_TYPE_TABLE_DATA", "get", true);
	},

	// GET franchise/hostel-activity-type-show - Head Office twin of getHostelActivityTypeShow.
	getFranchiseHostelActivityTypeShow: function (cb, args) {
		makeRequest(cb, args, "API_URN_FRANCHISE_HOSTEL_ACTIVITY_TYPE_SHOW", "get", true);
	},

	// GET franchise/hostel-activity-type-dropdown - Head Office twin of getHostelActivityTypeDropdown.
	getFranchiseHostelActivityTypeDropdown: function (cb, args) {
		makeRequest(cb, args, "API_URN_FRANCHISE_HOSTEL_ACTIVITY_TYPE_DROPDOWN", "get", true);
	},

	// POST franchise/hostel-activity-type-store - Head Office twin of hostelActivityTypeStore.
	franchiseHostelActivityTypeStore: function (cb, args) {
		makeRequest(cb, args, "API_URN_FRANCHISE_HOSTEL_ACTIVITY_TYPE_STORE", "post");
	},

	// POST franchise/hostel-activity-type-update - Head Office twin of hostelActivityTypeUpdate.
	franchiseHostelActivityTypeUpdate: function (cb, args) {
		makeRequest(cb, args, "API_URN_FRANCHISE_HOSTEL_ACTIVITY_TYPE_UPDATE", "post");
	},

	// POST franchise/hostel-activity-type-change-status - Head Office twin of hostelActivityTypeChangeStatus.
	franchiseHostelActivityTypeChangeStatus: function (cb, args) {
		makeRequest(cb, args, "API_URN_FRANCHISE_HOSTEL_ACTIVITY_TYPE_CHANGE_STATUS", "post");
	},

	// POST franchise/hostel-activity-type-destroy - Head Office twin of hostelActivityTypeDestroy.
	franchiseHostelActivityTypeDestroy: function (cb, args) {
		makeRequest(cb, args, "API_URN_FRANCHISE_HOSTEL_ACTIVITY_TYPE_DESTROY", "post");
	},

	/*
	 * ======================
	 * FRANCHISE - SETUP WIZARD
	 * ======================
	 */

	// POST franchise/hostel-setup-wizard-preview - Head Office twin of hostelSetupWizardPreview.
	franchiseHostelSetupWizardPreview: function (cb, args) {
		makeRequest(cb, args, "API_URN_FRANCHISE_HOSTEL_SETUP_WIZARD_PREVIEW", "post");
	},

	// POST franchise/hostel-setup-wizard-publish - Head Office twin of hostelSetupWizardPublish.
	franchiseHostelSetupWizardPublish: function (cb, args) {
		makeRequest(cb, args, "API_URN_FRANCHISE_HOSTEL_SETUP_WIZARD_PUBLISH", "post");
	},

	/*
	 * ======================
	 * FRANCHISE - CLASS GROUPS
	 * ======================
	 */

	// GET franchise/hostel-class-dropdown - Head Office twin of getHostelClassDropdown.
	getFranchiseHostelClassDropdown: function (cb, args) {
		makeRequest(cb, args, "API_URN_FRANCHISE_HOSTEL_CLASS_DROPDOWN", "get", true);
	},

	// GET franchise/hostel-class-group-table-data - Head Office twin of getHostelClassGroupTableData.
	getFranchiseHostelClassGroupTableData: function (cb, args) {
		makeRequest(cb, args, "API_URN_FRANCHISE_HOSTEL_CLASS_GROUP_TABLE_DATA", "get", true);
	},

	// GET franchise/hostel-class-group-show - Head Office twin of getHostelClassGroupShow.
	getFranchiseHostelClassGroupShow: function (cb, args) {
		makeRequest(cb, args, "API_URN_FRANCHISE_HOSTEL_CLASS_GROUP_SHOW", "get", true);
	},

	// POST franchise/hostel-class-group-store - Head Office twin of hostelClassGroupStore.
	franchiseHostelClassGroupStore: function (cb, args) {
		makeRequest(cb, args, "API_URN_FRANCHISE_HOSTEL_CLASS_GROUP_STORE", "post");
	},

	// POST franchise/hostel-class-group-update - Head Office twin of hostelClassGroupUpdate.
	franchiseHostelClassGroupUpdate: function (cb, args) {
		makeRequest(cb, args, "API_URN_FRANCHISE_HOSTEL_CLASS_GROUP_UPDATE", "post");
	},

	// POST franchise/hostel-class-group-change-status - Head Office twin of hostelClassGroupChangeStatus.
	franchiseHostelClassGroupChangeStatus: function (cb, args) {
		makeRequest(cb, args, "API_URN_FRANCHISE_HOSTEL_CLASS_GROUP_CHANGE_STATUS", "post");
	},

	// POST franchise/hostel-class-group-destroy - Head Office twin of hostelClassGroupDestroy.
	franchiseHostelClassGroupDestroy: function (cb, args) {
		makeRequest(cb, args, "API_URN_FRANCHISE_HOSTEL_CLASS_GROUP_DESTROY", "post");
	},

	/*
	 * ======================
	 * FRANCHISE - HOSTELS
	 * ======================
	 */

	// GET franchise/hostel-staff-dropdown - Head Office twin of getHostelStaffDropdown.
	getFranchiseHostelStaffDropdown: function (cb, args) {
		makeRequest(cb, args, "API_URN_FRANCHISE_HOSTEL_STAFF_DROPDOWN", "get", true);
	},

	// GET franchise/hostel-table-data - Head Office twin of getHostelTableData.
	getFranchiseHostelTableData: function (cb, args) {
		makeRequest(cb, args, "API_URN_FRANCHISE_HOSTEL_TABLE_DATA", "get", true);
	},

	// GET franchise/hostel-show - Head Office twin of getHostelShow.
	getFranchiseHostelShow: function (cb, args) {
		makeRequest(cb, args, "API_URN_FRANCHISE_HOSTEL_SHOW", "get", true);
	},

	// GET franchise/hostel-dropdown - Head Office twin of getHostelDropdown.
	getFranchiseHostelDropdown: function (cb, args) {
		makeRequest(cb, args, "API_URN_FRANCHISE_HOSTEL_DROPDOWN", "get", true);
	},

	// POST franchise/hostel-store - Head Office twin of hostelStore.
	franchiseHostelStore: function (cb, args) {
		makeRequest(cb, args, "API_URN_FRANCHISE_HOSTEL_STORE", "post");
	},

	// POST franchise/hostel-update - Head Office twin of hostelUpdate.
	franchiseHostelUpdate: function (cb, args) {
		makeRequest(cb, args, "API_URN_FRANCHISE_HOSTEL_UPDATE", "post");
	},

	// POST franchise/hostel-change-status - Head Office twin of hostelChangeStatus.
	franchiseHostelChangeStatus: function (cb, args) {
		makeRequest(cb, args, "API_URN_FRANCHISE_HOSTEL_CHANGE_STATUS", "post");
	},

	// POST franchise/hostel-publish - Head Office twin of hostelPublish.
	franchiseHostelPublish: function (cb, args) {
		makeRequest(cb, args, "API_URN_FRANCHISE_HOSTEL_PUBLISH", "post");
	},

	// POST franchise/hostel-destroy - Head Office twin of hostelDestroy.
	franchiseHostelDestroy: function (cb, args) {
		makeRequest(cb, args, "API_URN_FRANCHISE_HOSTEL_DESTROY", "post");
	},

	/*
	 * ======================
	 * FRANCHISE - BLOCKS AND FLOORS
	 * ======================
	 */

	// GET franchise/hostel-block-list - Head Office twin of getHostelBlockList.
	getFranchiseHostelBlockList: function (cb, args) {
		makeRequest(cb, args, "API_URN_FRANCHISE_HOSTEL_BLOCK_LIST", "get", true);
	},

	// GET franchise/hostel-block-show - Head Office twin of getHostelBlockShow.
	getFranchiseHostelBlockShow: function (cb, args) {
		makeRequest(cb, args, "API_URN_FRANCHISE_HOSTEL_BLOCK_SHOW", "get", true);
	},

	// POST franchise/hostel-block-store - Head Office twin of hostelBlockStore.
	franchiseHostelBlockStore: function (cb, args) {
		makeRequest(cb, args, "API_URN_FRANCHISE_HOSTEL_BLOCK_STORE", "post");
	},

	// POST franchise/hostel-block-update - Head Office twin of hostelBlockUpdate.
	franchiseHostelBlockUpdate: function (cb, args) {
		makeRequest(cb, args, "API_URN_FRANCHISE_HOSTEL_BLOCK_UPDATE", "post");
	},

	// POST franchise/hostel-block-change-status - Head Office twin of hostelBlockChangeStatus.
	franchiseHostelBlockChangeStatus: function (cb, args) {
		makeRequest(cb, args, "API_URN_FRANCHISE_HOSTEL_BLOCK_CHANGE_STATUS", "post");
	},

	// POST franchise/hostel-block-destroy - Head Office twin of hostelBlockDestroy.
	franchiseHostelBlockDestroy: function (cb, args) {
		makeRequest(cb, args, "API_URN_FRANCHISE_HOSTEL_BLOCK_DESTROY", "post");
	},

	// POST franchise/hostel-floor-store - Head Office twin of hostelFloorStore.
	franchiseHostelFloorStore: function (cb, args) {
		makeRequest(cb, args, "API_URN_FRANCHISE_HOSTEL_FLOOR_STORE", "post");
	},

	// POST franchise/hostel-floor-update - Head Office twin of hostelFloorUpdate.
	franchiseHostelFloorUpdate: function (cb, args) {
		makeRequest(cb, args, "API_URN_FRANCHISE_HOSTEL_FLOOR_UPDATE", "post");
	},

	// POST franchise/hostel-floor-destroy - Head Office twin of hostelFloorDestroy.
	franchiseHostelFloorDestroy: function (cb, args) {
		makeRequest(cb, args, "API_URN_FRANCHISE_HOSTEL_FLOOR_DESTROY", "post");
	},

	/*
	 * ======================
	 * FRANCHISE - ROOMS AND BEDS
	 * ======================
	 */

	// GET franchise/hostel-room-grid - Head Office twin of getHostelRoomGrid.
	getFranchiseHostelRoomGrid: function (cb, args) {
		makeRequest(cb, args, "API_URN_FRANCHISE_HOSTEL_ROOM_GRID", "get", true);
	},

	// GET franchise/hostel-room-show - Head Office twin of getHostelRoomShow.
	getFranchiseHostelRoomShow: function (cb, args) {
		makeRequest(cb, args, "API_URN_FRANCHISE_HOSTEL_ROOM_SHOW", "get", true);
	},

	// POST franchise/hostel-room-bulk-preview - Head Office twin of hostelRoomBulkPreview.
	franchiseHostelRoomBulkPreview: function (cb, args) {
		makeRequest(cb, args, "API_URN_FRANCHISE_HOSTEL_ROOM_BULK_PREVIEW", "post");
	},

	// POST franchise/hostel-room-bulk-create - Head Office twin of hostelRoomBulkCreate.
	franchiseHostelRoomBulkCreate: function (cb, args) {
		makeRequest(cb, args, "API_URN_FRANCHISE_HOSTEL_ROOM_BULK_CREATE", "post");
	},

	// GET franchise/hostel-room-import-template - Head Office twin of getHostelRoomImportTemplate.
	getFranchiseHostelRoomImportTemplate: function (cb, args) {
		makeRequest(cb, args, "API_URN_FRANCHISE_HOSTEL_ROOM_IMPORT_TEMPLATE", "get", true);
	},

	// POST franchise/hostel-room-import - Head Office twin of hostelRoomImport.
	franchiseHostelRoomImport: function (cb, args) {
		makeRequest(cb, args, "API_URN_FRANCHISE_HOSTEL_ROOM_IMPORT", "post");
	},

	// POST franchise/hostel-room-update - Head Office twin of hostelRoomUpdate.
	franchiseHostelRoomUpdate: function (cb, args) {
		makeRequest(cb, args, "API_URN_FRANCHISE_HOSTEL_ROOM_UPDATE", "post");
	},

	// POST franchise/hostel-room-change-status - Head Office twin of hostelRoomChangeStatus.
	franchiseHostelRoomChangeStatus: function (cb, args) {
		makeRequest(cb, args, "API_URN_FRANCHISE_HOSTEL_ROOM_CHANGE_STATUS", "post");
	},

	// POST franchise/hostel-room-destroy - Head Office twin of hostelRoomDestroy.
	franchiseHostelRoomDestroy: function (cb, args) {
		makeRequest(cb, args, "API_URN_FRANCHISE_HOSTEL_ROOM_DESTROY", "post");
	},

	// POST franchise/hostel-bed-update - Head Office twin of hostelBedUpdate.
	franchiseHostelBedUpdate: function (cb, args) {
		makeRequest(cb, args, "API_URN_FRANCHISE_HOSTEL_BED_UPDATE", "post");
	},

	// POST franchise/hostel-bed-block - Head Office twin of hostelBedBlock.
	franchiseHostelBedBlock: function (cb, args) {
		makeRequest(cb, args, "API_URN_FRANCHISE_HOSTEL_BED_BLOCK", "post");
	},

	// POST franchise/hostel-bed-unblock - Head Office twin of hostelBedUnblock.
	franchiseHostelBedUnblock: function (cb, args) {
		makeRequest(cb, args, "API_URN_FRANCHISE_HOSTEL_BED_UNBLOCK", "post");
	},

	// GET franchise/hostel-bulk-job-show - Head Office twin of getHostelBulkJobShow.
	getFranchiseHostelBulkJobShow: function (cb, args) {
		makeRequest(cb, args, "API_URN_FRANCHISE_HOSTEL_BULK_JOB_SHOW", "get", true);
	},

	// GET franchise/hostel-bulk-job-list - Head Office twin of getHostelBulkJobList.
	getFranchiseHostelBulkJobList: function (cb, args) {
		makeRequest(cb, args, "API_URN_FRANCHISE_HOSTEL_BULK_JOB_LIST", "get", true);
	},

	/*
	 * ======================
	 * FRANCHISE - RESIDENTS - REQUESTS
	 * ======================
	 */

	// GET franchise/hostel-request-table-data - Head Office twin of getHostelRequestTableData.
	getFranchiseHostelRequestTableData: function (cb, args) {
		makeRequest(cb, args, "API_URN_FRANCHISE_HOSTEL_REQUEST_TABLE_DATA", "get", true);
	},

	// GET franchise/hostel-request-history - Head Office twin of getHostelRequestHistory.
	getFranchiseHostelRequestHistory: function (cb, args) {
		makeRequest(cb, args, "API_URN_FRANCHISE_HOSTEL_REQUEST_HISTORY", "get", true);
	},

	// GET franchise/hostel-request-show - Head Office twin of getHostelRequestShow.
	getFranchiseHostelRequestShow: function (cb, args) {
		makeRequest(cb, args, "API_URN_FRANCHISE_HOSTEL_REQUEST_SHOW", "get", true);
	},

	// GET franchise/hostel-student-dropdown - Head Office twin of getHostelStudentDropdown.
	getFranchiseHostelStudentDropdown: function (cb, args) {
		makeRequest(cb, args, "API_URN_FRANCHISE_HOSTEL_STUDENT_DROPDOWN", "get", true);
	},

	// POST franchise/hostel-request-store - Head Office twin of hostelRequestStore.
	franchiseHostelRequestStore: function (cb, args) {
		makeRequest(cb, args, "API_URN_FRANCHISE_HOSTEL_REQUEST_STORE", "post");
	},

	// POST franchise/hostel-request-update - Head Office twin of hostelRequestUpdate.
	franchiseHostelRequestUpdate: function (cb, args) {
		makeRequest(cb, args, "API_URN_FRANCHISE_HOSTEL_REQUEST_UPDATE", "post");
	},

	// POST franchise/hostel-request-waitlist - Head Office twin of hostelRequestWaitlist.
	franchiseHostelRequestWaitlist: function (cb, args) {
		makeRequest(cb, args, "API_URN_FRANCHISE_HOSTEL_REQUEST_WAITLIST", "post");
	},

	// POST franchise/hostel-request-reject - Head Office twin of hostelRequestReject.
	franchiseHostelRequestReject: function (cb, args) {
		makeRequest(cb, args, "API_URN_FRANCHISE_HOSTEL_REQUEST_REJECT", "post");
	},

	// POST franchise/hostel-request-cancel - Head Office twin of hostelRequestCancel.
	franchiseHostelRequestCancel: function (cb, args) {
		makeRequest(cb, args, "API_URN_FRANCHISE_HOSTEL_REQUEST_CANCEL", "post");
	},

	/*
	 * ======================
	 * FRANCHISE - RESIDENTS - ALLOCATION
	 * ======================
	 */

	// GET franchise/hostel-eligible-beds - Head Office twin of getHostelEligibleBeds.
	getFranchiseHostelEligibleBeds: function (cb, args) {
		makeRequest(cb, args, "API_URN_FRANCHISE_HOSTEL_ELIGIBLE_BEDS", "get", true);
	},

	// POST franchise/hostel-allocate - Head Office twin of hostelAllocate.
	franchiseHostelAllocate: function (cb, args) {
		makeRequest(cb, args, "API_URN_FRANCHISE_HOSTEL_ALLOCATE", "post");
	},

	// POST franchise/hostel-reservation-cancel - Head Office twin of hostelReservationCancel.
	franchiseHostelReservationCancel: function (cb, args) {
		makeRequest(cb, args, "API_URN_FRANCHISE_HOSTEL_RESERVATION_CANCEL", "post");
	},

	// POST franchise/hostel-auto-allocate-preview - Head Office twin of hostelAutoAllocatePreview.
	franchiseHostelAutoAllocatePreview: function (cb, args) {
		makeRequest(cb, args, "API_URN_FRANCHISE_HOSTEL_AUTO_ALLOCATE_PREVIEW", "post");
	},

	// POST franchise/hostel-auto-allocate-confirm - Head Office twin of hostelAutoAllocateConfirm.
	franchiseHostelAutoAllocateConfirm: function (cb, args) {
		makeRequest(cb, args, "API_URN_FRANCHISE_HOSTEL_AUTO_ALLOCATE_CONFIRM", "post");
	},

	// POST franchise/hostel-allocation-bills-preview - Head Office twin of hostelAllocationBillsPreview.
	franchiseHostelAllocationBillsPreview: function (cb, args) {
		makeRequest(cb, args, "API_URN_FRANCHISE_HOSTEL_ALLOCATION_BILLS_PREVIEW", "post");
	},

	/*
	 * ======================
	 * FRANCHISE - RESIDENTS - WAITLIST
	 * ======================
	 */

	// GET franchise/hostel-waitlist-table-data - Head Office twin of getHostelWaitlistTableData.
	getFranchiseHostelWaitlistTableData: function (cb, args) {
		makeRequest(cb, args, "API_URN_FRANCHISE_HOSTEL_WAITLIST_TABLE_DATA", "get", true);
	},

	// POST franchise/hostel-waitlist-alert-dismiss - Head Office twin of hostelWaitlistAlertDismiss.
	franchiseHostelWaitlistAlertDismiss: function (cb, args) {
		makeRequest(cb, args, "API_URN_FRANCHISE_HOSTEL_WAITLIST_ALERT_DISMISS", "post");
	},

	/*
	 * ======================
	 * FRANCHISE - RESIDENTS
	 * ======================
	 */

	// GET franchise/hostel-resident-table-data - Head Office twin of getHostelResidentTableData.
	getFranchiseHostelResidentTableData: function (cb, args) {
		makeRequest(cb, args, "API_URN_FRANCHISE_HOSTEL_RESIDENT_TABLE_DATA", "get", true);
	},

	// POST franchise/hostel-resident-meal-plan-change - Head Office twin of hostelResidentMealPlanChange.
	franchiseHostelResidentMealPlanChange: function (cb, args) {
		makeRequest(cb, args, "API_URN_FRANCHISE_HOSTEL_RESIDENT_MEAL_PLAN_CHANGE", "post");
	},

	// GET franchise/hostel-resident-meal-plan-change-list - Head Office twin of getHostelResidentMealPlanChangeList.
	getFranchiseHostelResidentMealPlanChangeList: function (cb, args) {
		makeRequest(cb, args, "API_URN_FRANCHISE_HOSTEL_RESIDENT_MEAL_PLAN_CHANGE_LIST", "get", true);
	},

	/*
	 * ======================
	 * FRANCHISE - RESIDENTS - LIFECYCLE
	 * ======================
	 */

	// POST franchise/hostel-check-in - Head Office twin of hostelCheckIn.
	franchiseHostelCheckIn: function (cb, args) {
		makeRequest(cb, args, "API_URN_FRANCHISE_HOSTEL_CHECK_IN", "post");
	},

	// POST franchise/hostel-move - Head Office twin of hostelMove.
	franchiseHostelMove: function (cb, args) {
		makeRequest(cb, args, "API_URN_FRANCHISE_HOSTEL_MOVE", "post");
	},

	// POST franchise/hostel-swap - Head Office twin of hostelSwap.
	franchiseHostelSwap: function (cb, args) {
		makeRequest(cb, args, "API_URN_FRANCHISE_HOSTEL_SWAP", "post");
	},

	// POST franchise/hostel-bulk-move - Head Office twin of hostelBulkMove.
	franchiseHostelBulkMove: function (cb, args) {
		makeRequest(cb, args, "API_URN_FRANCHISE_HOSTEL_BULK_MOVE", "post");
	},

	// GET franchise/hostel-issued-items - Head Office twin of getHostelIssuedItems.
	getFranchiseHostelIssuedItems: function (cb, args) {
		makeRequest(cb, args, "API_URN_FRANCHISE_HOSTEL_ISSUED_ITEMS", "get", true);
	},

	// POST franchise/hostel-check-out - Head Office twin of hostelCheckOut.
	franchiseHostelCheckOut: function (cb, args) {
		makeRequest(cb, args, "API_URN_FRANCHISE_HOSTEL_CHECK_OUT", "post");
	},

	// GET franchise/hostel-allocation-history - Head Office twin of getHostelAllocationHistory.
	getFranchiseHostelAllocationHistory: function (cb, args) {
		makeRequest(cb, args, "API_URN_FRANCHISE_HOSTEL_ALLOCATION_HISTORY", "get", true);
	},

	// GET franchise/hostel-year-rollover-preview - Head Office twin of getHostelYearRolloverPreview.
	getFranchiseHostelYearRolloverPreview: function (cb, args) {
		makeRequest(cb, args, "API_URN_FRANCHISE_HOSTEL_YEAR_ROLLOVER_PREVIEW", "get", true);
	},

	// POST franchise/hostel-year-rollover-confirm - Head Office twin of hostelYearRolloverConfirm.
	franchiseHostelYearRolloverConfirm: function (cb, args) {
		makeRequest(cb, args, "API_URN_FRANCHISE_HOSTEL_YEAR_ROLLOVER_CONFIRM", "post");
	},

	// POST franchise/hostel-year-rollover-apply - Head Office twin of hostelYearRolloverApply.
	franchiseHostelYearRolloverApply: function (cb, args) {
		makeRequest(cb, args, "API_URN_FRANCHISE_HOSTEL_YEAR_ROLLOVER_APPLY", "post");
	},

	// GET franchise/hostel-checkout-task-list - Head Office twin of getHostelCheckoutTaskList.
	getFranchiseHostelCheckoutTaskList: function (cb, args) {
		makeRequest(cb, args, "API_URN_FRANCHISE_HOSTEL_CHECKOUT_TASK_LIST", "get", true);
	},

	// POST franchise/hostel-transfer-task-store - Head Office twin of hostelTransferTaskStore.
	franchiseHostelTransferTaskStore: function (cb, args) {
		makeRequest(cb, args, "API_URN_FRANCHISE_HOSTEL_TRANSFER_TASK_STORE", "post");
	},

	// POST franchise/hostel-checkout-task-update - Head Office twin of hostelCheckoutTaskUpdate.
	franchiseHostelCheckoutTaskUpdate: function (cb, args) {
		makeRequest(cb, args, "API_URN_FRANCHISE_HOSTEL_CHECKOUT_TASK_UPDATE", "post");
	},

	// POST franchise/hostel-laundry-update - Head Office twin of hostelLaundryUpdate.
	franchiseHostelLaundryUpdate: function (cb, args) {
		makeRequest(cb, args, "API_URN_FRANCHISE_HOSTEL_LAUNDRY_UPDATE", "post");
	},

	// POST franchise/hostel-check-in-bills-preview - Head Office twin of hostelCheckInBillsPreview.
	franchiseHostelCheckInBillsPreview: function (cb, args) {
		makeRequest(cb, args, "API_URN_FRANCHISE_HOSTEL_CHECK_IN_BILLS_PREVIEW", "post");
	},

	/*
	 * ======================
	 * FRANCHISE - BILLING - CHARGE TYPES
	 * ======================
	 */

	// GET franchise/hostel-charge-type-list - Head Office twin of getHostelChargeTypeList.
	getFranchiseHostelChargeTypeList: function (cb, args) {
		makeRequest(cb, args, "API_URN_FRANCHISE_HOSTEL_CHARGE_TYPE_LIST", "get", true);
	},

	// POST franchise/hostel-charge-type-update - Head Office twin of hostelChargeTypeUpdate.
	franchiseHostelChargeTypeUpdate: function (cb, args) {
		makeRequest(cb, args, "API_URN_FRANCHISE_HOSTEL_CHARGE_TYPE_UPDATE", "post");
	},

	// GET franchise/hostel-billing-category-dropdown - Head Office twin of getHostelBillingCategoryDropdown.
	getFranchiseHostelBillingCategoryDropdown: function (cb, args) {
		makeRequest(cb, args, "API_URN_FRANCHISE_HOSTEL_BILLING_CATEGORY_DROPDOWN", "get", true);
	},

	// GET franchise/hostel-billing-sub-category-dropdown - Head Office twin of getHostelBillingSubCategoryDropdown.
	getFranchiseHostelBillingSubCategoryDropdown: function (cb, args) {
		makeRequest(cb, args, "API_URN_FRANCHISE_HOSTEL_BILLING_SUB_CATEGORY_DROPDOWN", "get", true);
	},

	/*
	 * ======================
	 * FRANCHISE - BILLING - RATES
	 * ======================
	 */

	// GET franchise/hostel-rate-matrix-show - Head Office twin of getHostelRateMatrixShow.
	getFranchiseHostelRateMatrixShow: function (cb, args) {
		makeRequest(cb, args, "API_URN_FRANCHISE_HOSTEL_RATE_MATRIX_SHOW", "get", true);
	},

	// POST franchise/hostel-rate-matrix-update - Head Office twin of hostelRateMatrixUpdate.
	franchiseHostelRateMatrixUpdate: function (cb, args) {
		makeRequest(cb, args, "API_URN_FRANCHISE_HOSTEL_RATE_MATRIX_UPDATE", "post");
	},

	// GET franchise/hostel-rate-lookup - Head Office twin of getHostelRateLookup.
	getFranchiseHostelRateLookup: function (cb, args) {
		makeRequest(cb, args, "API_URN_FRANCHISE_HOSTEL_RATE_LOOKUP", "get", true);
	},

	// GET franchise/hostel-move-quote - Head Office twin of getHostelMoveQuote.
	getFranchiseHostelMoveQuote: function (cb, args) {
		makeRequest(cb, args, "API_URN_FRANCHISE_HOSTEL_MOVE_QUOTE", "get", true);
	},

	/*
	 * ======================
	 * FRANCHISE - BILLING - PACKAGES
	 * ======================
	 */

	// GET franchise/hostel-package-table-data - Head Office twin of getHostelPackageTableData.
	getFranchiseHostelPackageTableData: function (cb, args) {
		makeRequest(cb, args, "API_URN_FRANCHISE_HOSTEL_PACKAGE_TABLE_DATA", "get", true);
	},

	// GET franchise/hostel-package-show - Head Office twin of getHostelPackageShow.
	getFranchiseHostelPackageShow: function (cb, args) {
		makeRequest(cb, args, "API_URN_FRANCHISE_HOSTEL_PACKAGE_SHOW", "get", true);
	},

	// GET franchise/hostel-package-suggest - Head Office twin of getHostelPackageSuggest.
	getFranchiseHostelPackageSuggest: function (cb, args) {
		makeRequest(cb, args, "API_URN_FRANCHISE_HOSTEL_PACKAGE_SUGGEST", "get", true);
	},

	// POST franchise/hostel-package-store - Head Office twin of hostelPackageStore.
	franchiseHostelPackageStore: function (cb, args) {
		makeRequest(cb, args, "API_URN_FRANCHISE_HOSTEL_PACKAGE_STORE", "post");
	},

	// POST franchise/hostel-package-update - Head Office twin of hostelPackageUpdate.
	franchiseHostelPackageUpdate: function (cb, args) {
		makeRequest(cb, args, "API_URN_FRANCHISE_HOSTEL_PACKAGE_UPDATE", "post");
	},

	// POST franchise/hostel-package-change-status - Head Office twin of hostelPackageChangeStatus.
	franchiseHostelPackageChangeStatus: function (cb, args) {
		makeRequest(cb, args, "API_URN_FRANCHISE_HOSTEL_PACKAGE_CHANGE_STATUS", "post");
	},

	// POST franchise/hostel-package-destroy - Head Office twin of hostelPackageDestroy.
	franchiseHostelPackageDestroy: function (cb, args) {
		makeRequest(cb, args, "API_URN_FRANCHISE_HOSTEL_PACKAGE_DESTROY", "post");
	},

	// POST franchise/hostel-package-allocate - Head Office twin of hostelPackageAllocate.
	franchiseHostelPackageAllocate: function (cb, args) {
		makeRequest(cb, args, "API_URN_FRANCHISE_HOSTEL_PACKAGE_ALLOCATE", "post");
	},

	// POST franchise/hostel-package-allocation-end - Head Office twin of hostelPackageAllocationEnd.
	franchiseHostelPackageAllocationEnd: function (cb, args) {
		makeRequest(cb, args, "API_URN_FRANCHISE_HOSTEL_PACKAGE_ALLOCATION_END", "post");
	},

	// GET franchise/hostel-package-allocation-table-data - Head Office twin of getHostelPackageAllocationTableData.
	getFranchiseHostelPackageAllocationTableData: function (cb, args) {
		makeRequest(cb, args, "API_URN_FRANCHISE_HOSTEL_PACKAGE_ALLOCATION_TABLE_DATA", "get", true);
	},

	/*
	 * ======================
	 * FRANCHISE - BILLING - BILL RUN
	 * ======================
	 */

	// GET franchise/hostel-bill-run-preview - Head Office twin of getHostelBillRunPreview.
	getFranchiseHostelBillRunPreview: function (cb, args) {
		makeRequest(cb, args, "API_URN_FRANCHISE_HOSTEL_BILL_RUN_PREVIEW", "get", true);
	},

	// POST franchise/hostel-bill-run-confirm - Head Office twin of hostelBillRunConfirm.
	franchiseHostelBillRunConfirm: function (cb, args) {
		makeRequest(cb, args, "API_URN_FRANCHISE_HOSTEL_BILL_RUN_CONFIRM", "post");
	},

	// GET franchise/hostel-bill-run-list - Head Office twin of getHostelBillRunList.
	getFranchiseHostelBillRunList: function (cb, args) {
		makeRequest(cb, args, "API_URN_FRANCHISE_HOSTEL_BILL_RUN_LIST", "get", true);
	},

	// GET franchise/hostel-bill-table-data - Head Office twin of getHostelBillTableData.
	getFranchiseHostelBillTableData: function (cb, args) {
		makeRequest(cb, args, "API_URN_FRANCHISE_HOSTEL_BILL_TABLE_DATA", "get", true);
	},

	// POST franchise/hostel-bill-post-retry - Head Office twin of hostelBillPostRetry.
	franchiseHostelBillPostRetry: function (cb, args) {
		makeRequest(cb, args, "API_URN_FRANCHISE_HOSTEL_BILL_POST_RETRY", "post");
	},

	/*
	 * ======================
	 * FRANCHISE - BILLING - LEDGER
	 * ======================
	 */

	// GET franchise/hostel-student-ledger - Head Office twin of getHostelStudentLedger.
	getFranchiseHostelStudentLedger: function (cb, args) {
		makeRequest(cb, args, "API_URN_FRANCHISE_HOSTEL_STUDENT_LEDGER", "get", true);
	},

	// GET franchise/hostel-refund-table-data - Head Office twin of getHostelRefundTableData.
	getFranchiseHostelRefundTableData: function (cb, args) {
		makeRequest(cb, args, "API_URN_FRANCHISE_HOSTEL_REFUND_TABLE_DATA", "get", true);
	},

	// GET franchise/hostel-concession-table-data - Head Office twin of getHostelConcessionTableData.
	getFranchiseHostelConcessionTableData: function (cb, args) {
		makeRequest(cb, args, "API_URN_FRANCHISE_HOSTEL_CONCESSION_TABLE_DATA", "get", true);
	},

	// POST franchise/hostel-concession-store - Head Office twin of hostelConcessionStore.
	franchiseHostelConcessionStore: function (cb, args) {
		makeRequest(cb, args, "API_URN_FRANCHISE_HOSTEL_CONCESSION_STORE", "post");
	},

	// POST franchise/hostel-concession-change-status - Head Office twin of hostelConcessionChangeStatus.
	franchiseHostelConcessionChangeStatus: function (cb, args) {
		makeRequest(cb, args, "API_URN_FRANCHISE_HOSTEL_CONCESSION_CHANGE_STATUS", "post");
	},

	// POST franchise/hostel-concession-destroy - Head Office twin of hostelConcessionDestroy.
	franchiseHostelConcessionDestroy: function (cb, args) {
		makeRequest(cb, args, "API_URN_FRANCHISE_HOSTEL_CONCESSION_DESTROY", "post");
	},

	/*
	 * ======================
	 * FRANCHISE - BILLING - DEPOSITS AND REFUNDS
	 * ======================
	 */

	// POST franchise/hostel-checkout-settlement-preview - Head Office twin of hostelCheckoutSettlementPreview.
	franchiseHostelCheckoutSettlementPreview: function (cb, args) {
		makeRequest(cb, args, "API_URN_FRANCHISE_HOSTEL_CHECKOUT_SETTLEMENT_PREVIEW", "post");
	},

	// POST franchise/hostel-checkout-settlement-submit - Head Office twin of hostelCheckoutSettlementSubmit.
	franchiseHostelCheckoutSettlementSubmit: function (cb, args) {
		makeRequest(cb, args, "API_URN_FRANCHISE_HOSTEL_CHECKOUT_SETTLEMENT_SUBMIT", "post");
	},

	// GET franchise/hostel-refund-show - Head Office twin of getHostelRefundShow.
	getFranchiseHostelRefundShow: function (cb, args) {
		makeRequest(cb, args, "API_URN_FRANCHISE_HOSTEL_REFUND_SHOW", "get", true);
	},

	// POST franchise/hostel-refund-approve - Head Office twin of hostelRefundApprove.
	franchiseHostelRefundApprove: function (cb, args) {
		makeRequest(cb, args, "API_URN_FRANCHISE_HOSTEL_REFUND_APPROVE", "post");
	},

	// POST franchise/hostel-refund-pay - Head Office twin of hostelRefundPay.
	franchiseHostelRefundPay: function (cb, args) {
		makeRequest(cb, args, "API_URN_FRANCHISE_HOSTEL_REFUND_PAY", "post");
	},

	// POST franchise/hostel-refund-reject - Head Office twin of hostelRefundReject.
	franchiseHostelRefundReject: function (cb, args) {
		makeRequest(cb, args, "API_URN_FRANCHISE_HOSTEL_REFUND_REJECT", "post");
	},

	/*
	 * ======================
	 * FRANCHISE - BILLING - CREDIT NOTES
	 * ======================
	 */

	// GET franchise/hostel-credit-note-table-data - Head Office twin of getHostelCreditNoteTableData.
	getFranchiseHostelCreditNoteTableData: function (cb, args) {
		makeRequest(cb, args, "API_URN_FRANCHISE_HOSTEL_CREDIT_NOTE_TABLE_DATA", "get", true);
	},

	// POST franchise/hostel-credit-note-store - Head Office twin of hostelCreditNoteStore.
	franchiseHostelCreditNoteStore: function (cb, args) {
		makeRequest(cb, args, "API_URN_FRANCHISE_HOSTEL_CREDIT_NOTE_STORE", "post");
	},

	/*
	 * ======================
	 * FRANCHISE - BILLING - FINES
	 * ======================
	 */

	// GET franchise/hostel-fine-table-data - Head Office twin of getHostelFineTableData.
	getFranchiseHostelFineTableData: function (cb, args) {
		makeRequest(cb, args, "API_URN_FRANCHISE_HOSTEL_FINE_TABLE_DATA", "get", true);
	},

	// POST franchise/hostel-fine-store - Head Office twin of hostelFineStore.
	franchiseHostelFineStore: function (cb, args) {
		makeRequest(cb, args, "API_URN_FRANCHISE_HOSTEL_FINE_STORE", "post");
	},

	// POST franchise/hostel-fine-decide - Head Office twin of hostelFineDecide.
	franchiseHostelFineDecide: function (cb, args) {
		makeRequest(cb, args, "API_URN_FRANCHISE_HOSTEL_FINE_DECIDE", "post");
	},

	/*
	 * ======================
	 * FRANCHISE - BILLING - SCHOOL LEDGER
	 * ======================
	 */

	// GET franchise/hostel-school-ledger - Head Office twin of getHostelSchoolLedger.
	getFranchiseHostelSchoolLedger: function (cb, args) {
		makeRequest(cb, args, "API_URN_FRANCHISE_HOSTEL_SCHOOL_LEDGER", "get", true);
	},

	// GET franchise/hostel-school-ledger-export - Head Office twin of getHostelSchoolLedgerExport.
	getFranchiseHostelSchoolLedgerExport: function (cb, args) {
		makeRequest(cb, args, "API_URN_FRANCHISE_HOSTEL_SCHOOL_LEDGER_EXPORT", "get", true);
	},

	/*
	 * ======================
	 * FRANCHISE - BILLING - WALLET
	 * ======================
	 */

	// GET franchise/hostel-wallet-table-data - Head Office twin of getHostelWalletTableData.
	getFranchiseHostelWalletTableData: function (cb, args) {
		makeRequest(cb, args, "API_URN_FRANCHISE_HOSTEL_WALLET_TABLE_DATA", "get", true);
	},

	// GET franchise/hostel-wallet-txn-table-data - Head Office twin of getHostelWalletTxnTableData.
	getFranchiseHostelWalletTxnTableData: function (cb, args) {
		makeRequest(cb, args, "API_URN_FRANCHISE_HOSTEL_WALLET_TXN_TABLE_DATA", "get", true);
	},

	// POST franchise/hostel-wallet-topup - Head Office twin of hostelWalletTopup.
	franchiseHostelWalletTopup: function (cb, args) {
		makeRequest(cb, args, "API_URN_FRANCHISE_HOSTEL_WALLET_TOPUP", "post");
	},

	// GET franchise/hostel-wallet-payable - Head Office twin of getHostelWalletPayable.
	getFranchiseHostelWalletPayable: function (cb, args) {
		makeRequest(cb, args, "API_URN_FRANCHISE_HOSTEL_WALLET_PAYABLE", "get", true);
	},

	// POST franchise/hostel-wallet-pay - Head Office twin of hostelWalletPay.
	franchiseHostelWalletPay: function (cb, args) {
		makeRequest(cb, args, "API_URN_FRANCHISE_HOSTEL_WALLET_PAY", "post");
	},

	/*
	 * ======================
	 * FRANCHISE - OVERVIEW
	 * ======================
	 */

	// GET franchise/hostel-dashboard-admin - Head Office twin of getHostelDashboardAdmin.
	getFranchiseHostelDashboardAdmin: function (cb, args) {
		makeRequest(cb, args, "API_URN_FRANCHISE_HOSTEL_DASHBOARD_ADMIN", "get", true);
	},

	// GET franchise/hostel-dashboard-ho - Head Office dashboard. Head Office only.
	getFranchiseHostelDashboardHo: function (cb, args) {
		makeRequest(cb, args, "API_URN_FRANCHISE_HOSTEL_DASHBOARD_HO", "get", true);
	},

	// GET franchise/hostel-dashboard-warden - Head Office twin of getHostelDashboardWarden.
	getFranchiseHostelDashboardWarden: function (cb, args) {
		makeRequest(cb, args, "API_URN_FRANCHISE_HOSTEL_DASHBOARD_WARDEN", "get", true);
	},

	// GET franchise/hostel-dashboard-mess - Head Office twin of getHostelDashboardMess.
	getFranchiseHostelDashboardMess: function (cb, args) {
		makeRequest(cb, args, "API_URN_FRANCHISE_HOSTEL_DASHBOARD_MESS", "get", true);
	},

	// GET franchise/hostel-overview-movements - Head Office twin of getHostelOverviewMovements.
	getFranchiseHostelOverviewMovements: function (cb, args) {
		makeRequest(cb, args, "API_URN_FRANCHISE_HOSTEL_OVERVIEW_MOVEMENTS", "get", true);
	},

	// GET franchise/hostel-overview-alerts - Head Office twin of getHostelOverviewAlerts.
	getFranchiseHostelOverviewAlerts: function (cb, args) {
		makeRequest(cb, args, "API_URN_FRANCHISE_HOSTEL_OVERVIEW_ALERTS", "get", true);
	},

	// GET franchise/hostel-tab-counts - Head Office twin of getHostelTabCounts.
	getFranchiseHostelTabCounts: function (cb, args) {
		makeRequest(cb, args, "API_URN_FRANCHISE_HOSTEL_TAB_COUNTS", "get", true);
	},

	/*
	 * ======================
	 * FRANCHISE - REPORTS
	 * ======================
	 */

	// GET franchise/hostel-report-table-data - Head Office twin of getHostelReportTableData.
	getFranchiseHostelReportTableData: function (cb, args) {
		makeRequest(cb, args, "API_URN_FRANCHISE_HOSTEL_REPORT_TABLE_DATA", "get", true);
	},

	// GET franchise/hostel-report-export - Head Office twin of getHostelReportExport.
	getFranchiseHostelReportExport: function (cb, args) {
		makeRequest(cb, args, "API_URN_FRANCHISE_HOSTEL_REPORT_EXPORT", "get", true);
	},

	/*
	 * ======================
	 * FRANCHISE - MESS - SETUP
	 * ======================
	 */

	// GET franchise/hostel-mess-table-data - Head Office twin of getHostelMessTableData.
	getFranchiseHostelMessTableData: function (cb, args) {
		makeRequest(cb, args, "API_URN_FRANCHISE_HOSTEL_MESS_TABLE_DATA", "get", true);
	},

	// GET franchise/hostel-mess-show - Head Office twin of getHostelMessShow.
	getFranchiseHostelMessShow: function (cb, args) {
		makeRequest(cb, args, "API_URN_FRANCHISE_HOSTEL_MESS_SHOW", "get", true);
	},

	// GET franchise/hostel-mess-dropdown - Head Office twin of getHostelMessDropdown.
	getFranchiseHostelMessDropdown: function (cb, args) {
		makeRequest(cb, args, "API_URN_FRANCHISE_HOSTEL_MESS_DROPDOWN", "get", true);
	},

	// POST franchise/hostel-mess-store - Head Office twin of hostelMessStore.
	franchiseHostelMessStore: function (cb, args) {
		makeRequest(cb, args, "API_URN_FRANCHISE_HOSTEL_MESS_STORE", "post");
	},

	// POST franchise/hostel-mess-slot-update - Head Office twin of hostelMessSlotUpdate.
	franchiseHostelMessSlotUpdate: function (cb, args) {
		makeRequest(cb, args, "API_URN_FRANCHISE_HOSTEL_MESS_SLOT_UPDATE", "post");
	},

	// POST franchise/hostel-mess-change-status - Head Office twin of hostelMessChangeStatus.
	franchiseHostelMessChangeStatus: function (cb, args) {
		makeRequest(cb, args, "API_URN_FRANCHISE_HOSTEL_MESS_CHANGE_STATUS", "post");
	},

	// POST franchise/hostel-mess-destroy - Head Office twin of hostelMessDestroy.
	franchiseHostelMessDestroy: function (cb, args) {
		makeRequest(cb, args, "API_URN_FRANCHISE_HOSTEL_MESS_DESTROY", "post");
	},

	/*
	 * ======================
	 * FRANCHISE - MESS - MENU
	 * ======================
	 */

	// GET franchise/hostel-menu-cycle-show - Head Office twin of getHostelMenuCycleShow.
	getFranchiseHostelMenuCycleShow: function (cb, args) {
		makeRequest(cb, args, "API_URN_FRANCHISE_HOSTEL_MENU_CYCLE_SHOW", "get", true);
	},

	// POST franchise/hostel-menu-cycle-store - Head Office twin of hostelMenuCycleStore.
	franchiseHostelMenuCycleStore: function (cb, args) {
		makeRequest(cb, args, "API_URN_FRANCHISE_HOSTEL_MENU_CYCLE_STORE", "post");
	},

	// POST franchise/hostel-menu-publish - Head Office twin of hostelMenuPublish.
	franchiseHostelMenuPublish: function (cb, args) {
		makeRequest(cb, args, "API_URN_FRANCHISE_HOSTEL_MENU_PUBLISH", "post");
	},

	// GET franchise/hostel-special-menu-table-data - Head Office twin of getHostelSpecialMenuTableData.
	getFranchiseHostelSpecialMenuTableData: function (cb, args) {
		makeRequest(cb, args, "API_URN_FRANCHISE_HOSTEL_SPECIAL_MENU_TABLE_DATA", "get", true);
	},

	// POST franchise/hostel-special-menu-store - Head Office twin of hostelSpecialMenuStore.
	franchiseHostelSpecialMenuStore: function (cb, args) {
		makeRequest(cb, args, "API_URN_FRANCHISE_HOSTEL_SPECIAL_MENU_STORE", "post");
	},

	// POST franchise/hostel-special-menu-destroy - Head Office twin of hostelSpecialMenuDestroy.
	franchiseHostelSpecialMenuDestroy: function (cb, args) {
		makeRequest(cb, args, "API_URN_FRANCHISE_HOSTEL_SPECIAL_MENU_DESTROY", "post");
	},

	/*
	 * ======================
	 * FRANCHISE - MESS - DIETARY NOTES
	 * ======================
	 */

	// GET franchise/hostel-dietary-note-table-data - Head Office twin of getHostelDietaryNoteTableData.
	getFranchiseHostelDietaryNoteTableData: function (cb, args) {
		makeRequest(cb, args, "API_URN_FRANCHISE_HOSTEL_DIETARY_NOTE_TABLE_DATA", "get", true);
	},

	// POST franchise/hostel-dietary-note-store - Head Office twin of hostelDietaryNoteStore.
	franchiseHostelDietaryNoteStore: function (cb, args) {
		makeRequest(cb, args, "API_URN_FRANCHISE_HOSTEL_DIETARY_NOTE_STORE", "post");
	},

	/*
	 * ======================
	 * FRANCHISE - MESS - HEADCOUNT
	 * ======================
	 */

	// GET franchise/hostel-headcount - Head Office twin of getHostelHeadcount.
	getFranchiseHostelHeadcount: function (cb, args) {
		makeRequest(cb, args, "API_URN_FRANCHISE_HOSTEL_HEADCOUNT", "get", true);
	},

	// POST franchise/hostel-headcount-freeze - Head Office twin of hostelHeadcountFreeze.
	franchiseHostelHeadcountFreeze: function (cb, args) {
		makeRequest(cb, args, "API_URN_FRANCHISE_HOSTEL_HEADCOUNT_FREEZE", "post");
	},

	/*
	 * ======================
	 * FRANCHISE - MESS - ATTENDANCE
	 * ======================
	 */

	// POST franchise/hostel-meal-attendance-mark - Head Office twin of hostelMealAttendanceMark.
	franchiseHostelMealAttendanceMark: function (cb, args) {
		makeRequest(cb, args, "API_URN_FRANCHISE_HOSTEL_MEAL_ATTENDANCE_MARK", "post");
	},

	// GET franchise/hostel-meal-attendance-list - Head Office twin of getHostelMealAttendanceList.
	getFranchiseHostelMealAttendanceList: function (cb, args) {
		makeRequest(cb, args, "API_URN_FRANCHISE_HOSTEL_MEAL_ATTENDANCE_LIST", "get", true);
	},

	// POST franchise/hostel-meal-attendance-unmark - Head Office twin of hostelMealAttendanceUnmark.
	franchiseHostelMealAttendanceUnmark: function (cb, args) {
		makeRequest(cb, args, "API_URN_FRANCHISE_HOSTEL_MEAL_ATTENDANCE_UNMARK", "post");
	},

	/*
	 * ======================
	 * FRANCHISE - MESS - GUESTS
	 * ======================
	 */

	// GET franchise/hostel-guest-meal-table-data - Head Office twin of getHostelGuestMealTableData.
	getFranchiseHostelGuestMealTableData: function (cb, args) {
		makeRequest(cb, args, "API_URN_FRANCHISE_HOSTEL_GUEST_MEAL_TABLE_DATA", "get", true);
	},

	// POST franchise/hostel-guest-meal-store - Head Office twin of hostelGuestMealStore.
	franchiseHostelGuestMealStore: function (cb, args) {
		makeRequest(cb, args, "API_URN_FRANCHISE_HOSTEL_GUEST_MEAL_STORE", "post");
	},

	// POST franchise/hostel-guest-meal-destroy - Head Office twin of hostelGuestMealDestroy.
	franchiseHostelGuestMealDestroy: function (cb, args) {
		makeRequest(cb, args, "API_URN_FRANCHISE_HOSTEL_GUEST_MEAL_DESTROY", "post");
	},

	/*
	 * ======================
	 * FRANCHISE - MESS - DAY-SCHOLAR LUNCH
	 * ======================
	 */

	// GET franchise/hostel-lunch-enrollment-table-data - Head Office twin of getHostelLunchEnrollmentTableData.
	getFranchiseHostelLunchEnrollmentTableData: function (cb, args) {
		makeRequest(cb, args, "API_URN_FRANCHISE_HOSTEL_LUNCH_ENROLLMENT_TABLE_DATA", "get", true);
	},

	// POST franchise/hostel-lunch-enrollment-store - Head Office twin of hostelLunchEnrollmentStore.
	franchiseHostelLunchEnrollmentStore: function (cb, args) {
		makeRequest(cb, args, "API_URN_FRANCHISE_HOSTEL_LUNCH_ENROLLMENT_STORE", "post");
	},

	// POST franchise/hostel-lunch-enrollment-plan-change - Head Office twin of hostelLunchEnrollmentPlanChange.
	franchiseHostelLunchEnrollmentPlanChange: function (cb, args) {
		makeRequest(cb, args, "API_URN_FRANCHISE_HOSTEL_LUNCH_ENROLLMENT_PLAN_CHANGE", "post");
	},

	// POST franchise/hostel-lunch-enrollment-end - Head Office twin of hostelLunchEnrollmentEnd.
	franchiseHostelLunchEnrollmentEnd: function (cb, args) {
		makeRequest(cb, args, "API_URN_FRANCHISE_HOSTEL_LUNCH_ENROLLMENT_END", "post");
	},

	// POST franchise/hostel-lunch-enrollment-approve - Head Office twin of hostelLunchEnrollmentApprove.
	franchiseHostelLunchEnrollmentApprove: function (cb, args) {
		makeRequest(cb, args, "API_URN_FRANCHISE_HOSTEL_LUNCH_ENROLLMENT_APPROVE", "post");
	},

	// POST franchise/hostel-lunch-enrollment-reject - Head Office twin of hostelLunchEnrollmentReject.
	franchiseHostelLunchEnrollmentReject: function (cb, args) {
		makeRequest(cb, args, "API_URN_FRANCHISE_HOSTEL_LUNCH_ENROLLMENT_REJECT", "post");
	},

	// GET franchise/hostel-lunch-bill-run-preview - Head Office twin of getHostelLunchBillRunPreview.
	getFranchiseHostelLunchBillRunPreview: function (cb, args) {
		makeRequest(cb, args, "API_URN_FRANCHISE_HOSTEL_LUNCH_BILL_RUN_PREVIEW", "get", true);
	},

	// POST franchise/hostel-lunch-bill-run-confirm - Head Office twin of hostelLunchBillRunConfirm.
	franchiseHostelLunchBillRunConfirm: function (cb, args) {
		makeRequest(cb, args, "API_URN_FRANCHISE_HOSTEL_LUNCH_BILL_RUN_CONFIRM", "post");
	},

	/*
	 * ======================
	 * FRANCHISE - MESS - FEEDBACK
	 * ======================
	 */

	// GET franchise/hostel-mess-feedback-table-data - Head Office twin of getHostelMessFeedbackTableData.
	getFranchiseHostelMessFeedbackTableData: function (cb, args) {
		makeRequest(cb, args, "API_URN_FRANCHISE_HOSTEL_MESS_FEEDBACK_TABLE_DATA", "get", true);
	},

	/*
	 * ======================
	 * FRANCHISE - SAFETY - ROLL CALL
	 * ======================
	 */

	// GET franchise/hostel-rollcall-board - Head Office twin of getHostelRollcallBoard.
	getFranchiseHostelRollcallBoard: function (cb, args) {
		makeRequest(cb, args, "API_URN_FRANCHISE_HOSTEL_ROLLCALL_BOARD", "get", true);
	},

	// POST franchise/hostel-rollcall-open - Head Office twin of hostelRollcallOpen.
	franchiseHostelRollcallOpen: function (cb, args) {
		makeRequest(cb, args, "API_URN_FRANCHISE_HOSTEL_ROLLCALL_OPEN", "post");
	},

	// GET franchise/hostel-rollcall-show - Head Office twin of getHostelRollcallShow.
	getFranchiseHostelRollcallShow: function (cb, args) {
		makeRequest(cb, args, "API_URN_FRANCHISE_HOSTEL_ROLLCALL_SHOW", "get", true);
	},

	// POST franchise/hostel-rollcall-mark - Head Office twin of hostelRollcallMark.
	franchiseHostelRollcallMark: function (cb, args) {
		makeRequest(cb, args, "API_URN_FRANCHISE_HOSTEL_ROLLCALL_MARK", "post");
	},

	// POST franchise/hostel-rollcall-mark-all-present - Head Office twin of hostelRollcallMarkAllPresent.
	franchiseHostelRollcallMarkAllPresent: function (cb, args) {
		makeRequest(cb, args, "API_URN_FRANCHISE_HOSTEL_ROLLCALL_MARK_ALL_PRESENT", "post");
	},

	// POST franchise/hostel-rollcall-complete - Head Office twin of hostelRollcallComplete.
	franchiseHostelRollcallComplete: function (cb, args) {
		makeRequest(cb, args, "API_URN_FRANCHISE_HOSTEL_ROLLCALL_COMPLETE", "post");
	},

	// POST franchise/hostel-rollcall-sync - Head Office twin of hostelRollcallSync.
	franchiseHostelRollcallSync: function (cb, args) {
		makeRequest(cb, args, "API_URN_FRANCHISE_HOSTEL_ROLLCALL_SYNC", "post");
	},

	// GET franchise/hostel-rollcall-table-data - Head Office twin of getHostelRollcallTableData.
	getFranchiseHostelRollcallTableData: function (cb, args) {
		makeRequest(cb, args, "API_URN_FRANCHISE_HOSTEL_ROLLCALL_TABLE_DATA", "get", true);
	},

	// POST franchise/hostel-rollcall-reopen - Head Office twin of hostelRollcallReopen.
	franchiseHostelRollcallReopen: function (cb, args) {
		makeRequest(cb, args, "API_URN_FRANCHISE_HOSTEL_ROLLCALL_REOPEN", "post");
	},

	/*
	 * ======================
	 * FRANCHISE - SAFETY - LEAVE
	 * ======================
	 */

	// GET franchise/hostel-leave-table-data - Head Office twin of getHostelLeaveTableData.
	getFranchiseHostelLeaveTableData: function (cb, args) {
		makeRequest(cb, args, "API_URN_FRANCHISE_HOSTEL_LEAVE_TABLE_DATA", "get", true);
	},

	// GET franchise/hostel-leave-inbox - Head Office twin of getHostelLeaveInbox.
	getFranchiseHostelLeaveInbox: function (cb, args) {
		makeRequest(cb, args, "API_URN_FRANCHISE_HOSTEL_LEAVE_INBOX", "get", true);
	},

	// GET franchise/hostel-leave-show - Head Office twin of getHostelLeaveShow.
	getFranchiseHostelLeaveShow: function (cb, args) {
		makeRequest(cb, args, "API_URN_FRANCHISE_HOSTEL_LEAVE_SHOW", "get", true);
	},

	// POST franchise/hostel-leave-store - Head Office twin of hostelLeaveStore.
	franchiseHostelLeaveStore: function (cb, args) {
		makeRequest(cb, args, "API_URN_FRANCHISE_HOSTEL_LEAVE_STORE", "post");
	},

	// POST franchise/hostel-leave-approve - Head Office twin of hostelLeaveApprove.
	franchiseHostelLeaveApprove: function (cb, args) {
		makeRequest(cb, args, "API_URN_FRANCHISE_HOSTEL_LEAVE_APPROVE", "post");
	},

	// POST franchise/hostel-leave-reject - Head Office twin of hostelLeaveReject.
	franchiseHostelLeaveReject: function (cb, args) {
		makeRequest(cb, args, "API_URN_FRANCHISE_HOSTEL_LEAVE_REJECT", "post");
	},

	// POST franchise/hostel-leave-cancel - Head Office twin of hostelLeaveCancel.
	franchiseHostelLeaveCancel: function (cb, args) {
		makeRequest(cb, args, "API_URN_FRANCHISE_HOSTEL_LEAVE_CANCEL", "post");
	},

	// GET franchise/hostel-leave-balance - Head Office twin of getHostelLeaveBalance.
	getFranchiseHostelLeaveBalance: function (cb, args) {
		makeRequest(cb, args, "API_URN_FRANCHISE_HOSTEL_LEAVE_BALANCE", "get", true);
	},

	// POST franchise/hostel-leave-update - Head Office twin of hostelLeaveUpdate.
	franchiseHostelLeaveUpdate: function (cb, args) {
		makeRequest(cb, args, "API_URN_FRANCHISE_HOSTEL_LEAVE_UPDATE", "post");
	},

	// POST franchise/hostel-leave-destroy - Head Office twin of hostelLeaveDestroy.
	franchiseHostelLeaveDestroy: function (cb, args) {
		makeRequest(cb, args, "API_URN_FRANCHISE_HOSTEL_LEAVE_DESTROY", "post");
	},

	/*
	 * ======================
	 * FRANCHISE - SAFETY - GATE
	 * ======================
	 */

	// GET franchise/hostel-gate-scan - Head Office twin of getHostelGateScan.
	getFranchiseHostelGateScan: function (cb, args) {
		makeRequest(cb, args, "API_URN_FRANCHISE_HOSTEL_GATE_SCAN", "get", true);
	},

	// POST franchise/hostel-gate-exit - Head Office twin of hostelGateExit.
	franchiseHostelGateExit: function (cb, args) {
		makeRequest(cb, args, "API_URN_FRANCHISE_HOSTEL_GATE_EXIT", "post");
	},

	// POST franchise/hostel-gate-return - Head Office twin of hostelGateReturn.
	franchiseHostelGateReturn: function (cb, args) {
		makeRequest(cb, args, "API_URN_FRANCHISE_HOSTEL_GATE_RETURN", "post");
	},

	// POST franchise/hostel-gate-emergency-exit - Head Office twin of hostelGateEmergencyExit.
	franchiseHostelGateEmergencyExit: function (cb, args) {
		makeRequest(cb, args, "API_URN_FRANCHISE_HOSTEL_GATE_EMERGENCY_EXIT", "post");
	},

	// GET franchise/hostel-gate-log-table-data - Head Office twin of getHostelGateLogTableData.
	getFranchiseHostelGateLogTableData: function (cb, args) {
		makeRequest(cb, args, "API_URN_FRANCHISE_HOSTEL_GATE_LOG_TABLE_DATA", "get", true);
	},

	/*
	 * ======================
	 * FRANCHISE - HOSTEL LIFE - ROUTINE
	 * ======================
	 */

	// GET franchise/hostel-routine-show - Head Office twin of getHostelRoutineShow.
	getFranchiseHostelRoutineShow: function (cb, args) {
		makeRequest(cb, args, "API_URN_FRANCHISE_HOSTEL_ROUTINE_SHOW", "get", true);
	},

	// POST franchise/hostel-routine-update - Head Office twin of hostelRoutineUpdate.
	franchiseHostelRoutineUpdate: function (cb, args) {
		makeRequest(cb, args, "API_URN_FRANCHISE_HOSTEL_ROUTINE_UPDATE", "post");
	},

	/*
	 * ======================
	 * FRANCHISE - HOSTEL LIFE - ACTIVITIES
	 * ======================
	 */

	// GET franchise/hostel-activity-table-data - Head Office twin of getHostelActivityTableData.
	getFranchiseHostelActivityTableData: function (cb, args) {
		makeRequest(cb, args, "API_URN_FRANCHISE_HOSTEL_ACTIVITY_TABLE_DATA", "get", true);
	},

	// GET franchise/hostel-activity-show - Head Office twin of getHostelActivityShow.
	getFranchiseHostelActivityShow: function (cb, args) {
		makeRequest(cb, args, "API_URN_FRANCHISE_HOSTEL_ACTIVITY_SHOW", "get", true);
	},

	// POST franchise/hostel-activity-store - Head Office twin of hostelActivityStore.
	franchiseHostelActivityStore: function (cb, args) {
		makeRequest(cb, args, "API_URN_FRANCHISE_HOSTEL_ACTIVITY_STORE", "post");
	},

	// POST franchise/hostel-activity-change-status - Head Office twin of hostelActivityChangeStatus.
	franchiseHostelActivityChangeStatus: function (cb, args) {
		makeRequest(cb, args, "API_URN_FRANCHISE_HOSTEL_ACTIVITY_CHANGE_STATUS", "post");
	},

	// POST franchise/hostel-activity-destroy - Head Office twin of hostelActivityDestroy.
	franchiseHostelActivityDestroy: function (cb, args) {
		makeRequest(cb, args, "API_URN_FRANCHISE_HOSTEL_ACTIVITY_DESTROY", "post");
	},

	// GET franchise/hostel-activity-eligible-students - Head Office twin of getHostelActivityEligibleStudents.
	getFranchiseHostelActivityEligibleStudents: function (cb, args) {
		makeRequest(cb, args, "API_URN_FRANCHISE_HOSTEL_ACTIVITY_ELIGIBLE_STUDENTS", "get", true);
	},

	// POST franchise/hostel-activity-enroll - Head Office twin of hostelActivityEnroll.
	franchiseHostelActivityEnroll: function (cb, args) {
		makeRequest(cb, args, "API_URN_FRANCHISE_HOSTEL_ACTIVITY_ENROLL", "post");
	},

	// POST franchise/hostel-activity-enrollment-update - Head Office twin of hostelActivityEnrollmentUpdate.
	franchiseHostelActivityEnrollmentUpdate: function (cb, args) {
		makeRequest(cb, args, "API_URN_FRANCHISE_HOSTEL_ACTIVITY_ENROLLMENT_UPDATE", "post");
	},

	// GET franchise/hostel-activity-attendance - Head Office twin of getHostelActivityAttendance.
	getFranchiseHostelActivityAttendance: function (cb, args) {
		makeRequest(cb, args, "API_URN_FRANCHISE_HOSTEL_ACTIVITY_ATTENDANCE", "get", true);
	},

	// POST franchise/hostel-activity-attendance-mark - Head Office twin of hostelActivityAttendanceMark.
	franchiseHostelActivityAttendanceMark: function (cb, args) {
		makeRequest(cb, args, "API_URN_FRANCHISE_HOSTEL_ACTIVITY_ATTENDANCE_MARK", "post");
	},

	// POST franchise/hostel-activity-outing-depart - Head Office twin of hostelActivityOutingDepart.
	franchiseHostelActivityOutingDepart: function (cb, args) {
		makeRequest(cb, args, "API_URN_FRANCHISE_HOSTEL_ACTIVITY_OUTING_DEPART", "post");
	},

	// POST franchise/hostel-activity-outing-return - Head Office twin of hostelActivityOutingReturn.
	franchiseHostelActivityOutingReturn: function (cb, args) {
		makeRequest(cb, args, "API_URN_FRANCHISE_HOSTEL_ACTIVITY_OUTING_RETURN", "post");
	},

	// POST franchise/hostel-activity-remark-store - Head Office twin of hostelActivityRemarkStore.
	franchiseHostelActivityRemarkStore: function (cb, args) {
		makeRequest(cb, args, "API_URN_FRANCHISE_HOSTEL_ACTIVITY_REMARK_STORE", "post");
	},

	// GET franchise/hostel-student-activities - Head Office twin of getHostelStudentActivities.
	getFranchiseHostelStudentActivities: function (cb, args) {
		makeRequest(cb, args, "API_URN_FRANCHISE_HOSTEL_STUDENT_ACTIVITIES", "get", true);
	},

	// POST franchise/hostel-activity-consent-remind - Head Office twin of hostelActivityConsentRemind.
	franchiseHostelActivityConsentRemind: function (cb, args) {
		makeRequest(cb, args, "API_URN_FRANCHISE_HOSTEL_ACTIVITY_CONSENT_REMIND", "post");
	},

	/*
	 * ======================
	 * FRANCHISE - HOSTEL LIFE - CALENDAR
	 * ======================
	 */

	// GET franchise/hostel-calendar - Head Office twin of getHostelCalendar.
	getFranchiseHostelCalendar: function (cb, args) {
		makeRequest(cb, args, "API_URN_FRANCHISE_HOSTEL_CALENDAR", "get", true);
	},

	/*
	 * ======================
	 * FRANCHISE - REGISTERS - GUARDIANS
	 * ======================
	 */

	// GET franchise/hostel-guardian-table-data - Head Office twin of getHostelGuardianTableData.
	getFranchiseHostelGuardianTableData: function (cb, args) {
		makeRequest(cb, args, "API_URN_FRANCHISE_HOSTEL_GUARDIAN_TABLE_DATA", "get", true);
	},

	// POST franchise/hostel-guardian-store - Head Office twin of hostelGuardianStore.
	franchiseHostelGuardianStore: function (cb, args) {
		makeRequest(cb, args, "API_URN_FRANCHISE_HOSTEL_GUARDIAN_STORE", "post");
	},

	// POST franchise/hostel-guardian-decide - Head Office twin of hostelGuardianDecide.
	franchiseHostelGuardianDecide: function (cb, args) {
		makeRequest(cb, args, "API_URN_FRANCHISE_HOSTEL_GUARDIAN_DECIDE", "post");
	},

	// POST franchise/hostel-guardian-change-status - Head Office twin of hostelGuardianChangeStatus.
	franchiseHostelGuardianChangeStatus: function (cb, args) {
		makeRequest(cb, args, "API_URN_FRANCHISE_HOSTEL_GUARDIAN_CHANGE_STATUS", "post");
	},

	/*
	 * ======================
	 * FRANCHISE - REGISTERS - VISITS
	 * ======================
	 */

	// GET franchise/hostel-visiting-rule-show - Head Office twin of getHostelVisitingRuleShow.
	getFranchiseHostelVisitingRuleShow: function (cb, args) {
		makeRequest(cb, args, "API_URN_FRANCHISE_HOSTEL_VISITING_RULE_SHOW", "get", true);
	},

	// POST franchise/hostel-visiting-rule-update - Head Office twin of hostelVisitingRuleUpdate.
	franchiseHostelVisitingRuleUpdate: function (cb, args) {
		makeRequest(cb, args, "API_URN_FRANCHISE_HOSTEL_VISITING_RULE_UPDATE", "post");
	},

	// GET franchise/hostel-visit-board - Head Office twin of getHostelVisitBoard.
	getFranchiseHostelVisitBoard: function (cb, args) {
		makeRequest(cb, args, "API_URN_FRANCHISE_HOSTEL_VISIT_BOARD", "get", true);
	},

	// GET franchise/hostel-visit-check - Head Office twin of getHostelVisitCheck.
	getFranchiseHostelVisitCheck: function (cb, args) {
		makeRequest(cb, args, "API_URN_FRANCHISE_HOSTEL_VISIT_CHECK", "get", true);
	},

	// POST franchise/hostel-visit-entry - Head Office twin of hostelVisitEntry.
	franchiseHostelVisitEntry: function (cb, args) {
		makeRequest(cb, args, "API_URN_FRANCHISE_HOSTEL_VISIT_ENTRY", "post");
	},

	// POST franchise/hostel-visit-exit - Head Office twin of hostelVisitExit.
	franchiseHostelVisitExit: function (cb, args) {
		makeRequest(cb, args, "API_URN_FRANCHISE_HOSTEL_VISIT_EXIT", "post");
	},

	// GET franchise/hostel-visit-table-data - Head Office twin of getHostelVisitTableData.
	getFranchiseHostelVisitTableData: function (cb, args) {
		makeRequest(cb, args, "API_URN_FRANCHISE_HOSTEL_VISIT_TABLE_DATA", "get", true);
	},

	/*
	 * ======================
	 * FRANCHISE - REGISTERS - COMPLAINTS
	 * ======================
	 */

	// GET franchise/hostel-complaint-category-table-data - Head Office twin of getHostelComplaintCategoryTableData.
	getFranchiseHostelComplaintCategoryTableData: function (cb, args) {
		makeRequest(cb, args, "API_URN_FRANCHISE_HOSTEL_COMPLAINT_CATEGORY_TABLE_DATA", "get", true);
	},

	// GET franchise/hostel-complaint-category-dropdown - Head Office twin of getHostelComplaintCategoryDropdown.
	getFranchiseHostelComplaintCategoryDropdown: function (cb, args) {
		makeRequest(cb, args, "API_URN_FRANCHISE_HOSTEL_COMPLAINT_CATEGORY_DROPDOWN", "get", true);
	},

	// POST franchise/hostel-complaint-category-store - Head Office twin of hostelComplaintCategoryStore.
	franchiseHostelComplaintCategoryStore: function (cb, args) {
		makeRequest(cb, args, "API_URN_FRANCHISE_HOSTEL_COMPLAINT_CATEGORY_STORE", "post");
	},

	// POST franchise/hostel-complaint-category-update - Head Office twin of hostelComplaintCategoryUpdate.
	franchiseHostelComplaintCategoryUpdate: function (cb, args) {
		makeRequest(cb, args, "API_URN_FRANCHISE_HOSTEL_COMPLAINT_CATEGORY_UPDATE", "post");
	},

	// POST franchise/hostel-complaint-category-change-status - Head Office twin of hostelComplaintCategoryChangeStatus.
	franchiseHostelComplaintCategoryChangeStatus: function (cb, args) {
		makeRequest(cb, args, "API_URN_FRANCHISE_HOSTEL_COMPLAINT_CATEGORY_CHANGE_STATUS", "post");
	},

	// POST franchise/hostel-complaint-category-destroy - Head Office twin of hostelComplaintCategoryDestroy.
	franchiseHostelComplaintCategoryDestroy: function (cb, args) {
		makeRequest(cb, args, "API_URN_FRANCHISE_HOSTEL_COMPLAINT_CATEGORY_DESTROY", "post");
	},

	// GET franchise/hostel-complaint-table-data - Head Office twin of getHostelComplaintTableData.
	getFranchiseHostelComplaintTableData: function (cb, args) {
		makeRequest(cb, args, "API_URN_FRANCHISE_HOSTEL_COMPLAINT_TABLE_DATA", "get", true);
	},

	// GET franchise/hostel-complaint-show - Head Office twin of getHostelComplaintShow.
	getFranchiseHostelComplaintShow: function (cb, args) {
		makeRequest(cb, args, "API_URN_FRANCHISE_HOSTEL_COMPLAINT_SHOW", "get", true);
	},

	// POST franchise/hostel-complaint-store - Head Office twin of hostelComplaintStore.
	franchiseHostelComplaintStore: function (cb, args) {
		makeRequest(cb, args, "API_URN_FRANCHISE_HOSTEL_COMPLAINT_STORE", "post");
	},

	// POST franchise/hostel-complaint-update-status - Head Office twin of hostelComplaintUpdateStatus.
	franchiseHostelComplaintUpdateStatus: function (cb, args) {
		makeRequest(cb, args, "API_URN_FRANCHISE_HOSTEL_COMPLAINT_UPDATE_STATUS", "post");
	},

	// POST franchise/hostel-complaint-block - Head Office twin of hostelComplaintBlock.
	franchiseHostelComplaintBlock: function (cb, args) {
		makeRequest(cb, args, "API_URN_FRANCHISE_HOSTEL_COMPLAINT_BLOCK", "post");
	},

	// POST franchise/hostel-complaint-update - Head Office twin of hostelComplaintUpdate.
	franchiseHostelComplaintUpdate: function (cb, args) {
		makeRequest(cb, args, "API_URN_FRANCHISE_HOSTEL_COMPLAINT_UPDATE", "post");
	},

	/*
	 * ======================
	 * FRANCHISE - REGISTERS - SICK BAY
	 * ======================
	 */

	// GET franchise/hostel-sickbay-table-data - Head Office twin of getHostelSickbayTableData.
	getFranchiseHostelSickbayTableData: function (cb, args) {
		makeRequest(cb, args, "API_URN_FRANCHISE_HOSTEL_SICKBAY_TABLE_DATA", "get", true);
	},

	// POST franchise/hostel-sickbay-store - Head Office twin of hostelSickbayStore.
	franchiseHostelSickbayStore: function (cb, args) {
		makeRequest(cb, args, "API_URN_FRANCHISE_HOSTEL_SICKBAY_STORE", "post");
	},

	// POST franchise/hostel-sickbay-discharge - Head Office twin of hostelSickbayDischarge.
	franchiseHostelSickbayDischarge: function (cb, args) {
		makeRequest(cb, args, "API_URN_FRANCHISE_HOSTEL_SICKBAY_DISCHARGE", "post");
	},

	// POST franchise/hostel-sickbay-archive - Head Office twin of hostelSickbayArchive.
	franchiseHostelSickbayArchive: function (cb, args) {
		makeRequest(cb, args, "API_URN_FRANCHISE_HOSTEL_SICKBAY_ARCHIVE", "post");
	},

	/*
	 * ======================
	 * STUDENT - PARENT APP
	 * Parent app routes under student/, called with the student login.
	 * ======================
	 */

	// GET student/hostel-options - Hostel options (parent).
	getStudentHostelOptions: function (cb, args) {
		makeRequest(cb, args, "API_URN_STUDENT_HOSTEL_OPTIONS", "get", true);
	},

	// GET student/hostel-my-hostel - My hostel (parent).
	getStudentHostelMyHostel: function (cb, args) {
		makeRequest(cb, args, "API_URN_STUDENT_HOSTEL_MY_HOSTEL", "get", true);
	},

	// POST student/hostel-request-store - Request a hostel (parent) (params: hostel_id, room_type_id, meal_plan_id, join_date, notes).
	studentHostelRequestStore: function (cb, args) {
		makeRequest(cb, args, "API_URN_STUDENT_HOSTEL_REQUEST_STORE", "post");
	},

	// POST student/hostel-request-cancel - Withdraw request (parent) (params: id, reason).
	studentHostelRequestCancel: function (cb, args) {
		makeRequest(cb, args, "API_URN_STUDENT_HOSTEL_REQUEST_CANCEL", "post");
	},

	// GET student/hostel-fees - Parent app - Hostel fees (params: year).
	getStudentHostelFees: function (cb, args) {
		makeRequest(cb, args, "API_URN_STUDENT_HOSTEL_FEES", "get", true);
	},

	// GET student/hostel-wallet - Parent app - Wallet.
	getStudentHostelWallet: function (cb, args) {
		makeRequest(cb, args, "API_URN_STUDENT_HOSTEL_WALLET", "get", true);
	},

	// GET student/hostel-menu - Parent app - Mess menu.
	getStudentHostelMenu: function (cb, args) {
		makeRequest(cb, args, "API_URN_STUDENT_HOSTEL_MENU", "get", true);
	},

	// GET student/hostel-lunch - Day-scholar lunch (parent).
	getStudentHostelLunch: function (cb, args) {
		makeRequest(cb, args, "API_URN_STUDENT_HOSTEL_LUNCH", "get", true);
	},

	// POST student/hostel-lunch-request - Request lunch (parent) (params: meal_plan_id, from_date).
	studentHostelLunchRequest: function (cb, args) {
		makeRequest(cb, args, "API_URN_STUDENT_HOSTEL_LUNCH_REQUEST", "post");
	},

	// POST student/hostel-mess-feedback-store - Rate a meal (parent) (params: date, slot_key, rating, comment).
	studentHostelMessFeedbackStore: function (cb, args) {
		makeRequest(cb, args, "API_URN_STUDENT_HOSTEL_MESS_FEEDBACK_STORE", "post");
	},

	// GET student/hostel-leave - Leave & gate pass (parent).
	getStudentHostelLeave: function (cb, args) {
		makeRequest(cb, args, "API_URN_STUDENT_HOSTEL_LEAVE", "get", true);
	},

	// POST student/hostel-leave-store - Request leave (parent) (params: leave_type_id, from_at, to_at, destination, reason, pickup_name, pickup_relation, pickup_phone, pickup_id_type, pickup_id_last4).
	studentHostelLeaveStore: function (cb, args) {
		makeRequest(cb, args, "API_URN_STUDENT_HOSTEL_LEAVE_STORE", "post");
	},

	// POST student/hostel-leave-approve - Approve leave (parent) (params: id).
	studentHostelLeaveApprove: function (cb, args) {
		makeRequest(cb, args, "API_URN_STUDENT_HOSTEL_LEAVE_APPROVE", "post");
	},

	// POST student/hostel-leave-reject - Reject leave (parent) (params: id, reason).
	studentHostelLeaveReject: function (cb, args) {
		makeRequest(cb, args, "API_URN_STUDENT_HOSTEL_LEAVE_REJECT", "post");
	},

	// POST student/hostel-leave-cancel - Cancel leave (parent) (params: id, reason).
	studentHostelLeaveCancel: function (cb, args) {
		makeRequest(cb, args, "API_URN_STUDENT_HOSTEL_LEAVE_CANCEL", "post");
	},

	// GET student/hostel-routine - Today's routine (parent app).
	getStudentHostelRoutine: function (cb, args) {
		makeRequest(cb, args, "API_URN_STUDENT_HOSTEL_ROUTINE", "get", true);
	},

	// GET student/hostel-activity - Activities (parent app).
	getStudentHostelActivity: function (cb, args) {
		makeRequest(cb, args, "API_URN_STUDENT_HOSTEL_ACTIVITY", "get", true);
	},

	// POST student/hostel-activity-request - Ask to join (parent app) (params: activity_id, consent).
	studentHostelActivityRequest: function (cb, args) {
		makeRequest(cb, args, "API_URN_STUDENT_HOSTEL_ACTIVITY_REQUEST", "post");
	},

	// POST student/hostel-activity-consent - Give / decline consent (parent app) (params: activity_id, decision).
	studentHostelActivityConsent: function (cb, args) {
		makeRequest(cb, args, "API_URN_STUDENT_HOSTEL_ACTIVITY_CONSENT", "post");
	},

	// GET student/hostel-guardian-list - My child's guardians (parent app).
	getStudentHostelGuardianList: function (cb, args) {
		makeRequest(cb, args, "API_URN_STUDENT_HOSTEL_GUARDIAN_LIST", "get", true);
	},

	// POST student/hostel-guardian-request - Request a guardian (parent app) (params: name, relation, phone, id_type, id_last4, photo).
	studentHostelGuardianRequest: function (cb, args) {
		makeRequest(cb, args, "API_URN_STUDENT_HOSTEL_GUARDIAN_REQUEST", "post");
	},

	// GET student/hostel-visit-slots - Visit slots (parent app) (params: date).
	getStudentHostelVisitSlots: function (cb, args) {
		makeRequest(cb, args, "API_URN_STUDENT_HOSTEL_VISIT_SLOTS", "get", true);
	},

	// POST student/hostel-visit-book - Book a visit (parent app) (params: slot_start, guardian_id, visitor_count).
	studentHostelVisitBook: function (cb, args) {
		makeRequest(cb, args, "API_URN_STUDENT_HOSTEL_VISIT_BOOK", "post");
	},

	// POST student/hostel-visit-cancel - Cancel a booking (parent app) (params: id).
	studentHostelVisitCancel: function (cb, args) {
		makeRequest(cb, args, "API_URN_STUDENT_HOSTEL_VISIT_CANCEL", "post");
	},

	// GET student/hostel-visit-list - My visits (parent app).
	getStudentHostelVisitList: function (cb, args) {
		makeRequest(cb, args, "API_URN_STUDENT_HOSTEL_VISIT_LIST", "get", true);
	},

	// GET student/hostel-complaint-list - My complaints (parent app) (params: page, perPage, id).
	getStudentHostelComplaintList: function (cb, args) {
		makeRequest(cb, args, "API_URN_STUDENT_HOSTEL_COMPLAINT_LIST", "get", true);
	},

	// GET student/hostel-complaint-show - My complaints (parent app) (complaint show) (params: page, perPage, id).
	getStudentHostelComplaintShow: function (cb, args) {
		makeRequest(cb, args, "API_URN_STUDENT_HOSTEL_COMPLAINT_SHOW", "get", true);
	},

	// POST student/hostel-complaint-store - Raise a complaint (parent app) (params: category_id, description, priority, photos).
	studentHostelComplaintStore: function (cb, args) {
		makeRequest(cb, args, "API_URN_STUDENT_HOSTEL_COMPLAINT_STORE", "post");
	},

	// POST student/hostel-complaint-action - Close / reopen / withdraw (parent app) (params: id, action, remark).
	studentHostelComplaintAction: function (cb, args) {
		makeRequest(cb, args, "API_URN_STUDENT_HOSTEL_COMPLAINT_ACTION", "post");
	},

	// GET student/hostel-health - Health (parent app) (params: page, perPage).
	getStudentHostelHealth: function (cb, args) {
		makeRequest(cb, args, "API_URN_STUDENT_HOSTEL_HEALTH", "get", true);
	},

	// GET student/hostel-fines - Fines (parent).
	getStudentHostelFines: function (cb, args) {
		makeRequest(cb, args, "API_URN_STUDENT_HOSTEL_FINES", "get", true);
	},

	// GET student/hostel-wallet-bills - Wallet bills (parent).
	getStudentHostelWalletBills: function (cb, args) {
		makeRequest(cb, args, "API_URN_STUDENT_HOSTEL_WALLET_BILLS", "get", true);
	},

	// POST student/hostel-wallet-pay - Pay a bill (parent) (params: billing_id).
	studentHostelWalletPay: function (cb, args) {
		makeRequest(cb, args, "API_URN_STUDENT_HOSTEL_WALLET_PAY", "post");
	},

	// POST student/hostel-wallet-auto - Auto-pay on / off (parent) (params: enabled).
	studentHostelWalletAuto: function (cb, args) {
		makeRequest(cb, args, "API_URN_STUDENT_HOSTEL_WALLET_AUTO", "post");
	}
};
///////////////////////////Public Functions ENDS////////////////////////////////
