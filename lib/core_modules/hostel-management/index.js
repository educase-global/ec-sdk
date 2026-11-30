// Info: Contains Core Functions Related to Hostel Management (settings, masters, setup wizard, class groups, hostels, blocks and floors, rooms and beds, residents, billing, dashboards and reports, mess, safety, parent app)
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

	/*
	 * ======================
	 * ADMIN - OVERVIEW
	 * ======================
	 */

	// GET hostel-dashboard-admin - Hostel dashboard (params: school_id, hostel_id).
	getHostelDashboardAdmin: function (cb, args) {
		makeRequest(cb, args, "API_URN_HOSTEL_DASHBOARD_ADMIN", "get", true);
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
	}
};
///////////////////////////Public Functions ENDS////////////////////////////////
