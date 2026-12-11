// Info: Contains Core Functions Related to the branch Expense Manager (expenses filed, approved and paid in a school)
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
	return ExpenseManager;
};

//////////////////////////// Module-Loader END /////////////////////////////////

// Every Expense Manager read depends on who is signed in (their rights, their own expenses, the
// approvals waiting for their designation) or on the branch, and changes under other people's
// hands (an approval, a payment, a reversal). noCache is therefore forced on, as in support-desk:
// the SDK's 5-minute GET cache is not keyed by user and survives reloads, which would show one
// login's expenses to the next one on the same browser and hide decisions made since.
// Every call needs serverType: "node" in params; these endpoints exist only on the Node API.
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
// params (lines, overrides) are sent JSON-stringified. Files sit in params under their own keys:
// receipts[0] ... receipts[4] for receipts, proof for a payment proof.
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
const ExpenseManager = {
	/*
	 * ======================
	 * CONTEXT AND SETTINGS
	 * ======================
	 */

	// GET expense-manager-context - Who the signed-in user is in the module: their rights, tabs and option lists.
	getExpenseManagerContextAdmin: function (cb, args) {
		makeRequest(cb, args, "API_URN_EXPENSE_MANAGER_CONTEXT_ADMIN");
	},

	// GET expense-manager-dashboard - The Dashboard tab: figures, category breakdown and pending actions for the signed-in user's scope (params: from_date?, to_date?).
	getExpenseManagerDashboardAdmin: function (cb, args) {
		makeRequest(cb, args, "API_URN_EXPENSE_MANAGER_DASHBOARD_ADMIN");
	},

	// GET expense-manager-category-list - The branch's expense categories (params: search?, include_archived?).
	getExpenseManagerCategoryListAdmin: function (cb, args) {
		makeRequest(cb, args, "API_URN_EXPENSE_MANAGER_CATEGORY_LIST_ADMIN");
	},

	// POST expense-manager-category-store - Add a category (params: name, receipt_rule?, receipt_min_amount?).
	expenseManagerCategoryStoreAdmin: function (cb, args) {
		makeWrite(cb, args, "API_URN_EXPENSE_MANAGER_CATEGORY_STORE_ADMIN");
	},

	// POST expense-manager-category-update - Rename a category or change its receipt rule (params: expenses_type_id, name, receipt_rule?, receipt_min_amount?).
	expenseManagerCategoryUpdateAdmin: function (cb, args) {
		makeWrite(cb, args, "API_URN_EXPENSE_MANAGER_CATEGORY_UPDATE_ADMIN");
	},

	// POST expense-manager-category-archive - Archive or restore a category (params: expenses_type_id, is_archived 1|0).
	expenseManagerCategoryArchiveAdmin: function (cb, args) {
		makeWrite(cb, args, "API_URN_EXPENSE_MANAGER_CATEGORY_ARCHIVE_ADMIN");
	},

	// GET expense-manager-approval-setting-show - Who decides: the branch default and the overrides per category.
	getExpenseManagerApprovalSettingShowAdmin: function (cb, args) {
		makeRequest(cb, args, "API_URN_EXPENSE_MANAGER_APPROVAL_SETTING_SHOW_ADMIN");
	},

	// POST expense-manager-approval-setting-update - Save who decides (params: default_designation_id, fallback_designation_id?, overrides? JSON).
	expenseManagerApprovalSettingUpdateAdmin: function (cb, args) {
		makeWrite(cb, args, "API_URN_EXPENSE_MANAGER_APPROVAL_SETTING_UPDATE_ADMIN");
	},

	// GET expense-manager-staff-dropdown - Active staff of the branch, for "owed to" and the filters (params: search?).
	getExpenseManagerStaffDropdownAdmin: function (cb, args) {
		makeRequest(cb, args, "API_URN_EXPENSE_MANAGER_STAFF_DROPDOWN_ADMIN");
	},

	// GET expense-manager-designation-dropdown - The branch's designations, for the approval settings (params: search?).
	getExpenseManagerDesignationDropdownAdmin: function (cb, args) {
		makeRequest(cb, args, "API_URN_EXPENSE_MANAGER_DESIGNATION_DROPDOWN_ADMIN");
	},

	/*
	 * ======================
	 * EXPENSES
	 * ======================
	 */

	// GET expense-manager-expense-table-data - Paginated expenses (params: scope? mine|all, search?, date_type?, from_date?, to_date?, expenses_type_id?, staff_id?, kind?, status?, payment_status?, order?, dir?, page?, perPage?).
	getExpenseManagerExpenseTableDataAdmin: function (cb, args) {
		makeRequest(cb, args, "API_URN_EXPENSE_MANAGER_EXPENSE_TABLE_DATA_ADMIN");
	},

	// GET expense-manager-expense-export - Every expense the filters match, as rows (same filters as table-data, without page).
	getExpenseManagerExpenseExportAdmin: function (cb, args) {
		makeRequest(cb, args, "API_URN_EXPENSE_MANAGER_EXPENSE_EXPORT_ADMIN");
	},

	// GET expense-manager-expense-show - One expense with its lines, receipts, payments, history and register check (params: expense_id).
	getExpenseManagerExpenseShowAdmin: function (cb, args) {
		makeRequest(cb, args, "API_URN_EXPENSE_MANAGER_EXPENSE_SHOW_ADMIN");
	},

	// POST expense-manager-expense-store - Save a new draft (params: kind, title, purpose?, owed_staff_id?, lines? JSON, entry_paid?, entry_payment_date?, entry_payment_mode?, entry_payment_reference?).
	expenseManagerExpenseStoreAdmin: function (cb, args) {
		makeWrite(cb, args, "API_URN_EXPENSE_MANAGER_EXPENSE_STORE_ADMIN");
	},

	// POST expense-manager-expense-update - Edit a draft or an expense returned for correction (params: expense_id plus the store params).
	expenseManagerExpenseUpdateAdmin: function (cb, args) {
		makeWrite(cb, args, "API_URN_EXPENSE_MANAGER_EXPENSE_UPDATE_ADMIN");
	},

	// POST expense-manager-expense-destroy - Delete a draft that was never submitted (params: expense_id).
	expenseManagerExpenseDestroyAdmin: function (cb, args) {
		makeWrite(cb, args, "API_URN_EXPENSE_MANAGER_EXPENSE_DESTROY_ADMIN");
	},

	// POST expense-manager-expense-submit - Submit for approval; the school admin's expense is approved at once (params: expense_id).
	expenseManagerExpenseSubmitAdmin: function (cb, args) {
		makeWrite(cb, args, "API_URN_EXPENSE_MANAGER_EXPENSE_SUBMIT_ADMIN");
	},

	// POST expense-manager-expense-withdraw - Take back an expense waiting for a decision or returned for correction (params: expense_id).
	expenseManagerExpenseWithdrawAdmin: function (cb, args) {
		makeWrite(cb, args, "API_URN_EXPENSE_MANAGER_EXPENSE_WITHDRAW_ADMIN");
	},

	/*
	 * ======================
	 * DECISIONS
	 * ======================
	 */

	// GET expense-manager-approval-table-data - Paginated approvals queue of the signed-in user (params: view?, search?, order?, dir?, page?, perPage?).
	getExpenseManagerApprovalTableDataAdmin: function (cb, args) {
		makeRequest(cb, args, "API_URN_EXPENSE_MANAGER_APPROVAL_TABLE_DATA_ADMIN");
	},

	// POST expense-manager-expense-approve - Approve, optionally with reduced line amounts (params: expense_id, lines? JSON, reason?).
	expenseManagerExpenseApproveAdmin: function (cb, args) {
		makeWrite(cb, args, "API_URN_EXPENSE_MANAGER_EXPENSE_APPROVE_ADMIN");
	},

	// POST expense-manager-expense-reject - Reject (params: expense_id, reason).
	expenseManagerExpenseRejectAdmin: function (cb, args) {
		makeWrite(cb, args, "API_URN_EXPENSE_MANAGER_EXPENSE_REJECT_ADMIN");
	},

	// POST expense-manager-expense-return - Return for correction (params: expense_id, reason).
	expenseManagerExpenseReturnAdmin: function (cb, args) {
		makeWrite(cb, args, "API_URN_EXPENSE_MANAGER_EXPENSE_RETURN_ADMIN");
	},

	// POST expense-manager-expense-cancel - Cancel an approved, unpaid expense; the school admin only (params: expense_id, reason).
	expenseManagerExpenseCancelAdmin: function (cb, args) {
		makeWrite(cb, args, "API_URN_EXPENSE_MANAGER_EXPENSE_CANCEL_ADMIN");
	},

	/*
	 * ======================
	 * RECEIPTS
	 * ======================
	 */

	// POST expense-manager-attachment-store - Add receipts to the expense, or to one of its lines (params: expense_id, line_no?, files receipts[0] ... receipts[4]).
	expenseManagerAttachmentStoreAdmin: function (cb, args) {
		makeWrite(cb, args, "API_URN_EXPENSE_MANAGER_ATTACHMENT_STORE_ADMIN");
	},

	// POST expense-manager-attachment-destroy - Remove a receipt (params: attachment_id).
	expenseManagerAttachmentDestroyAdmin: function (cb, args) {
		makeWrite(cb, args, "API_URN_EXPENSE_MANAGER_ATTACHMENT_DESTROY_ADMIN");
	},

	/*
	 * ======================
	 * PAYMENTS
	 * ======================
	 */

	// GET expense-manager-payment-table-data - Paginated approved expenses to pay and paid (params: search?, payment_status?, date_type?, from_date?, to_date?, order?, dir?, page?, perPage?).
	getExpenseManagerPaymentTableDataAdmin: function (cb, args) {
		makeRequest(cb, args, "API_URN_EXPENSE_MANAGER_PAYMENT_TABLE_DATA_ADMIN");
	},

	// POST expense-manager-payment-store - Pay an approved expense (params: expense_id, payment_date, payment_mode 1-4, reference_no?, notes?, file proof?).
	expenseManagerPaymentStoreAdmin: function (cb, args) {
		makeWrite(cb, args, "API_URN_EXPENSE_MANAGER_PAYMENT_STORE_ADMIN");
	},

	// POST expense-manager-payment-reverse - Reverse a payment; its rows leave Fees › Transactions (params: payment_id, reason).
	expenseManagerPaymentReverseAdmin: function (cb, args) {
		makeWrite(cb, args, "API_URN_EXPENSE_MANAGER_PAYMENT_REVERSE_ADMIN");
	},
};
///////////////////////////Public Functions ENDS////////////////////////////////
