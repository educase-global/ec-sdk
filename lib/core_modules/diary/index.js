// Info: Contains Core Functions Related to Customer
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
	// Shared Dependencies (Managed my Main Entry Module)
	Lib = shared_libs;

	// Module Configuration
	CONFIG = config;

	// Export Public Funtions of this module
	return Diary;
};

//////////////////////////// Module-Loader END /////////////////////////////////

///////////////////////////Public Functions START//////////////////////////////
const Diary = {
	// Public functions accessible by other modules

	/********************************************************************
  Get Brand Customers List
  @param {Function} cb - Callback function to be invoked once async execution of this function is finished

  @param {Set} args - Array List of Parameters
  * @param {String} auth -  Authentication
  * @param {String} org_id -  Org ID
  * @param {String} brand_id -  Brand ID
  * @param {Number} start - Start Pagination Key

  @return - Thru Callback

  @callback(err, customers list, page data) - Request Callback.
  * @callback {Error} err - Http Error
  * @callback {Set} c_l - Customers List
  * @callback {Set} pg_d - Page data
  *********************************************************************/
	getDiaryListAdmin: function (cb, args) {
		// Construct params
		let params = args["params"];

		// console.log(CONFIG["API_URN_GET_DIARY_LIST_ADMIN"])

		// http call
		Lib.Commons.httpHandler(
			// callback
			function (err, http_status, http_headers, data) {
				if (err) {
					return cb(err); // Return error and exit
				}

				// Success
				cb(
					false, // null in case of no error
					data
				);
			},
			CONFIG["API_URN_GET_DIARY_LIST_ADMIN"], // api urn
			"get", // method
			params, // request-params
			args["auth"] // auth
		);
	},

	viewDiaryAdmin: function (cb, args) {
		// Construct params
		let params = args["params"];

		// console.log(CONFIG["API_URN_VIEW_DIARY_DADMIN"])

		// http call
		Lib.Commons.httpHandler(
			// callback
			function (err, http_status, http_headers, data) {
				if (err) {
					return cb(err); // Return error and exit
				}

				// Success
				cb(
					false, // null in case of no error
					data
				);
			},
			CONFIG["API_URN_VIEW_DIARY_ADMIN"], // api urn
			"get", // method
			params, // request-params
			args["auth"] // auth
		);
	},

	deleteDiaryAdmin: function (cb, args) {
		// Construct params
		let params = args["params"];

		// console.log(CONFIG["API_URN_DELETE_DIARY_ADMIN"])

		// http call
		Lib.Commons.httpHandler(
			// callback
			function (err, http_status, http_headers, data) {
				if (err) {
					return cb(err); // Return error and exit
				}

				// Success
				cb(
					false, // null in case of no error
					data
				);
			},
			CONFIG["API_URN_DELETE_DIARY_ADMIN"], // api urn
			"post", // method
			params, // request-params
			args["auth"] // auth
		);
	},

	addDiaryAdmin: function (cb, args) {
		// Construct params
		let params = args["params"];

		// console.log(CONFIG["API_URN_ADD_DIARY_ADMIN"])

		// http call
		Lib.Commons.httpHandler(
			// callback
			function (err, http_status, http_headers, data) {
				if (err) {
					return cb(err); // Return error and exit
				}

				// Success
				cb(
					false, // null in case of no error
					data
				);
			},
			CONFIG["API_URN_ADD_DIARY_ADMIN"], // api urn
			"post", // method
			params, // request-params
			args["auth"] // auth
		);
	},

	editDiaryAdmin: function (cb, args) {
		// Construct params
		let params = args["params"];

		// console.log(CONFIG["API_URN_EDIT_DIARY_ADMIN"])

		// http call
		Lib.Commons.httpHandler(
			// callback
			function (err, http_status, http_headers, data) {
				if (err) {
					return cb(err); // Return error and exit
				}

				// Success
				cb(
					false, // null in case of no error
					data
				);
			},
			CONFIG["API_URN_EDIT_DIARY_ADMIN"], // api urn
			"get", // method
			params, // request-params
			args["auth"] // auth
		);
	},

	updateDiaryAdmin: function (cb, args) {
		// Construct params
		let params = args["params"];

		// console.log(CONFIG["API_URN_UPDATE_DIARY_ADMIN"])

		// http call
		Lib.Commons.httpHandler(
			// callback
			function (err, http_status, http_headers, data) {
				if (err) {
					return cb(err); // Return error and exit
				}

				// Success
				cb(
					false, // null in case of no error
					data
				);
			},
			CONFIG["API_URN_UPDATE_DIARY_ADMIN"], // api urn
			"post", // method
			params, // request-params
			args["auth"] // auth
		);
	},

	getGroupListAdmin: function (cb, args) {
		// Construct params
		let params = args["params"];

		// console.log(CONFIG["API_URN_GET_GROUP_LIST_ADMIN"])

		// http call
		Lib.Commons.httpHandler(
			// callback
			function (err, http_status, http_headers, data) {
				if (err) {
					return cb(err); // Return error and exit
				}

				// Success
				cb(
					false, // null in case of no error
					data
				);
			},
			CONFIG["API_URN_GET_GROUP_LIST_ADMIN"], // api urn
			"get", // method
			params, // request-params
			args["auth"] // auth
		);
	},

	viewGroupAdmin: function (cb, args) {
		// Construct params
		let params = args["params"];

		// console.log(CONFIG["API_URN_VIEW_GROUP_DADMIN"])

		// http call
		Lib.Commons.httpHandler(
			// callback
			function (err, http_status, http_headers, data) {
				if (err) {
					return cb(err); // Return error and exit
				}

				// Success
				cb(
					false, // null in case of no error
					data
				);
			},
			CONFIG["API_URN_VIEW_GROUP_ADMIN"], // api urn
			"get", // method
			params, // request-params
			args["auth"] // auth
		);
	},

	deleteGroupAdmin: function (cb, args) {
		// Construct params
		let params = args["params"];

		// console.log(CONFIG["API_URN_DELETE_GROUP_ADMIN"])

		// http call
		Lib.Commons.httpHandler(
			// callback
			function (err, http_status, http_headers, data) {
				if (err) {
					return cb(err); // Return error and exit
				}

				// Success
				cb(
					false, // null in case of no error
					data
				);
			},
			CONFIG["API_URN_DELETE_GROUP_ADMIN"], // api urn
			"post", // method
			params, // request-params
			args["auth"] // auth
		);
	},

	addGroupAdmin: function (cb, args) {
		// Construct params
		let params = args["params"];

		// console.log(CONFIG["API_URN_ADD_GROUP_ADMIN"])

		// http call
		Lib.Commons.httpHandler(
			// callback
			function (err, http_status, http_headers, data) {
				if (err) {
					return cb(err); // Return error and exit
				}

				// Success
				cb(
					false, // null in case of no error
					data
				);
			},
			CONFIG["API_URN_ADD_GROUP_ADMIN"], // api urn
			"post", // method
			params, // request-params
			args["auth"] // auth
		);
	},

	editGroupAdmin: function (cb, args) {
		// Construct params
		let params = args["params"];

		// console.log(CONFIG["API_URN_EDIT_GROUP_ADMIN"])

		// http call
		Lib.Commons.httpHandler(
			// callback
			function (err, http_status, http_headers, data) {
				if (err) {
					return cb(err); // Return error and exit
				}

				// Success
				cb(
					false, // null in case of no error
					data
				);
			},
			CONFIG["API_URN_EDIT_GROUP_ADMIN"], // api urn
			"get", // method
			params, // request-params
			args["auth"] // auth
		);
	},

	updateGroupAdmin: function (cb, args) {
		// Construct params
		let params = args["params"];

		// console.log(CONFIG["API_URN_UPDATE_GROUP_ADMIN"])

		// http call
		Lib.Commons.httpHandler(
			// callback
			function (err, http_status, http_headers, data) {
				if (err) {
					return cb(err); // Return error and exit
				}

				// Success
				cb(
					false, // null in case of no error
					data
				);
			},
			CONFIG["API_URN_UPDATE_GROUP_ADMIN"], // api urn
			"post", // method
			params, // request-params
			args["auth"] // auth
		);
	},

	getSubjectCommunicationListAdmin: function (cb, args) {
		// Construct params
		let params = args["params"];

		// console.log(CONFIG["API_URN_GET_SUBJECT_COMMUNICATION_ADMIN"])

		// http call
		Lib.Commons.httpHandler(
			// callback
			function (err, http_status, http_headers, data) {
				if (err) {
					return cb(err); // Return error and exit
				}

				// Success
				cb(
					false, // null in case of no error
					data
				);
			},
			CONFIG["API_URN_GET_SUBJECT_COMMUNICATION_ADMIN"], // api urn
			"get", // method
			params, // request-params
			args["auth"] // auth
		);
	},

	viewSubjectCommunicationAdmin: function (cb, args) {
		// Construct params
		let params = args["params"];

		// console.log(CONFIG["API_URN_VIEW_SUBJECT_COMMUNICATION_DADMIN"])

		// http call
		Lib.Commons.httpHandler(
			// callback
			function (err, http_status, http_headers, data) {
				if (err) {
					return cb(err); // Return error and exit
				}

				// Success
				cb(
					false, // null in case of no error
					data
				);
			},
			CONFIG["API_URN_VIEW_SUBJECT_COMMUNICATION_ADMIN"], // api urn
			"get", // method
			params, // request-params
			args["auth"] // auth
		);
	},

	deleteSubjectCommunicationAdmin: function (cb, args) {
		// Construct params
		let params = args["params"];

		// console.log(CONFIG["API_URN_DELETE_SUBJECT_COMMUNICATION_ADMIN"])

		// http call
		Lib.Commons.httpHandler(
			// callback
			function (err, http_status, http_headers, data) {
				if (err) {
					return cb(err); // Return error and exit
				}

				// Success
				cb(
					false, // null in case of no error
					data
				);
			},
			CONFIG["API_URN_DELETE_SUBJECT_COMMUNICATION_ADMIN"], // api urn
			"post", // method
			params, // request-params
			args["auth"] // auth
		);
	},

	addSubjectCommunicationAdmin: function (cb, args) {
		// Construct params
		let params = args["params"];

		// console.log(CONFIG["API_URN_ADD_SUBJECT_COMMUNICATION_ADMIN"])

		// http call
		Lib.Commons.httpHandler(
			// callback
			function (err, http_status, http_headers, data) {
				if (err) {
					return cb(err); // Return error and exit
				}

				// Success
				cb(
					false, // null in case of no error
					data
				);
			},
			CONFIG["API_URN_ADD_SUBJECT_COMMUNICATION_ADMIN"], // api urn
			"post", // method
			params, // request-params
			args["auth"] // auth
		);
	},

	editSubjectCommunicationAdmin: function (cb, args) {
		// Construct params
		let params = args["params"];

		// console.log(CONFIG["API_URN_EDIT_SUBJECT_COMMUNICATION_ADMIN"])

		// http call
		Lib.Commons.httpHandler(
			// callback
			function (err, http_status, http_headers, data) {
				if (err) {
					return cb(err); // Return error and exit
				}

				// Success
				cb(
					false, // null in case of no error
					data
				);
			},
			CONFIG["API_URN_EDIT_SUBJECT_COMMUNICATION_ADMIN"], // api urn
			"get", // method
			params, // request-params
			args["auth"] // auth
		);
	},

	updateSubjectCommunicationAdmin: function (cb, args) {
		// Construct params
		let params = args["params"];

		// console.log(CONFIG["API_URN_UPDATE_SUBJECT_COMMUNICATION_ADMIN"])

		// http call
		Lib.Commons.httpHandler(
			// callback
			function (err, http_status, http_headers, data) {
				if (err) {
					return cb(err); // Return error and exit
				}

				// Success
				cb(
					false, // null in case of no error
					data
				);
			},
			CONFIG["API_URN_UPDATE_SUBJECT_COMMUNICATION_ADMIN"], // api urn
			"post", // method
			params, // request-params
			args["auth"] // auth
		);
	},

	AllocateStudentAdmin: function (cb, args) {
		// Construct params
		let params = args["params"];

		// console.log(CONFIG["API_URN_ALLOCATE_STUDENT_ADMIN"])

		// http call
		Lib.Commons.httpHandler(
			// callback
			function (err, http_status, http_headers, data) {
				if (err) {
					return cb(err); // Return error and exit
				}

				// Success
				cb(
					false, // null in case of no error
					data
				);
			},
			CONFIG["API_URN_ALLOCATE_STUDENT_ADMIN"], // api urn
			"post", // method
			params, // request-params
			args["auth"] // auth
		);
	},

	DeallocateStudentAdmin: function (cb, args) {
		// Construct params
		let params = args["params"];

		// console.log(CONFIG["API_URN_DEALLOCATE_STUDENT_ADMIN"])

		// http call
		Lib.Commons.httpHandler(
			// callback
			function (err, http_status, http_headers, data) {
				if (err) {
					return cb(err); // Return error and exit
				}

				// Success
				cb(
					false, // null in case of no error
					data
				);
			},
			CONFIG["API_URN_DEALLOCATE_STUDENT_ADMIN"], // api urn
			"post", // method
			params, // request-params
			args["auth"] // auth
		);
	},

	getDiaryStudentListAdmin: function (cb, args) {
		// Construct params
		let params = args["params"];

		// console.log(CONFIG["API_URN_GET_DIARY_STUDENT_LIST_ADMIN"])

		// http call
		Lib.Commons.httpHandler(
			// callback
			function (err, http_status, http_headers, data) {
				if (err) {
					return cb(err); // Return error and exit
				}

				// Success
				cb(
					false, // null in case of no error
					data
				);
			},
			CONFIG["API_URN_GET_DIARY_STUDENT_LIST_ADMIN"], // api urn
			"get", // method
			params, // request-params
			args["auth"] // auth
		);
	},

	getGroupSubjectAdmin: function (cb, args) {
		// Construct params
		let params = args["params"];

		// console.log(CONFIG["API_URN_GET_GROUP_SUBJECT_ADMIN"])

		// http call
		Lib.Commons.httpHandler(
			// callback
			function (err, http_status, http_headers, data) {
				if (err) {
					return cb(err); // Return error and exit
				}

				// Success
				cb(
					false, // null in case of no error
					data
				);
			},
			CONFIG["API_URN_GET_GROUP_SUBJECT_ADMIN"], // api urn
			"get", // method
			params, // request-params
			args["auth"] // auth
		);
	},

	getGroupParent: function (cb, args) {
		// Construct params
		let params = args["params"];

		// console.log(CONFIG["API_URN_GET_GROUP_PARENT"])

		// http call
		Lib.Commons.httpHandler(
			// callback
			function (err, http_status, http_headers, data) {
				if (err) {
					return cb(err); // Return error and exit
				}

				// Success
				cb(
					false, // null in case of no error
					data
				);
			},
			CONFIG["API_URN_GET_GROUP_PARENT"], // api urn
			"get", // method
			params, // request-params
			args["auth"] // auth
		);
	},

	getGroupDetailParent: function (cb, args) {
		// Construct params
		let params = args["params"];

		// console.log(CONFIG["API_URN_GET_GROUP_DETAIL_PARENT"])

		// http call
		Lib.Commons.httpHandler(
			// callback
			function (err, http_status, http_headers, data) {
				if (err) {
					return cb(err); // Return error and exit
				}

				// Success
				cb(
					false, // null in case of no error
					data
				);
			},
			CONFIG["API_URN_GET_GROUP_DETAIL_PARENT"], // api urn
			"get", // method
			params, // request-params
			args["auth"] // auth
		);
	},

	getSchoolDiaryListParent: function (cb, args) {
		// Construct params
		let params = args["params"];

		// console.log(CONFIG["API_URN_GET_SCHOOL_DIARY_LIST_PARENT"])

		// http call
		Lib.Commons.httpHandler(
			// callback
			function (err, http_status, http_headers, data) {
				if (err) {
					return cb(err); // Return error and exit
				}

				// Success
				cb(
					false, // null in case of no error
					data
				);
			},
			CONFIG["API_URN_GET_SCHOOL_DIARY_LIST_PARENT"], // api urn
			"get", // method
			params, // request-params
			args["auth"] // auth
		);
	},

	diaryDaycareStudentListAdmin: function (cb, args) {
		// Construct params
		let params = args["params"];

		// console.log(CONFIG["API_URN_GET_SCHOOL_DIARY_LIST_PARENT"])

		// http call
		Lib.Commons.httpHandler(
			// callback
			function (err, http_status, http_headers, data) {
				if (err) {
					return cb(err); // Return error and exit
				}

				// Success
				cb(
					false, // null in case of no error
					data
				);
			},
			CONFIG["API_URN_DIARY_DAYCARE_STUDENT_LIST_ADMIN"], // api urn
			"get", // method
			params, // request-params
			args["auth"] // auth
		);
	},

	schoolDiarySettingEditAdmin: function (cb, args) {
		// Construct params
		let params = args["params"];

		// console.log(CONFIG["API_URN_GET_SCHOOL_DIARY_LIST_PARENT"])

		// http call
		Lib.Commons.httpHandler(
			// callback
			function (err, http_status, http_headers, data) {
				if (err) {
					return cb(err); // Return error and exit
				}

				// Success
				cb(
					false, // null in case of no error
					data
				);
			},
			CONFIG["API_URN_SCHOOL_DIARY_SETTING_EDIT"], // api urn
			"get", // method
			params, // request-params
			args["auth"] // auth
		);
	},

	schoolDiarySettingActivitiesAdmin: function (cb, args) {
		// Construct params
		let params = args["params"];

		// console.log(CONFIG["API_URN_GET_SCHOOL_DIARY_LIST_PARENT"])

		// http call
		Lib.Commons.httpHandler(
			// callback
			function (err, http_status, http_headers, data) {
				if (err) {
					return cb(err); // Return error and exit
				}

				// Success
				cb(
					false, // null in case of no error
					data
				);
			},
			CONFIG["API_URN_SCHOOL_DIARY_SETTING_ACTIVITIES"], // api urn
			"get", // method
			params, // request-params
			args["auth"] // auth
		);
	},

	schoolDiarySettingShowAdmin: function (cb, args) {
		// Construct params
		let params = args["params"];

		// console.log(CONFIG["API_URN_GET_SCHOOL_DIARY_LIST_PARENT"])

		// http call
		Lib.Commons.httpHandler(
			// callback
			function (err, http_status, http_headers, data) {
				if (err) {
					return cb(err); // Return error and exit
				}

				// Success
				cb(
					false, // null in case of no error
					data
				);
			},
			CONFIG["API_URN_SCHOOL_DIARY_SETTING_SHOW"], // api urn
			"get", // method
			params, // request-params
			args["auth"] // auth
		);
	},

	schoolDiarySettingDestoryAdmin: function (cb, args) {
		// Construct params
		let params = args["params"];

		// console.log(CONFIG["API_URN_GET_SCHOOL_DIARY_LIST_PARENT"])

		// http call
		Lib.Commons.httpHandler(
			// callback
			function (err, http_status, http_headers, data) {
				if (err) {
					return cb(err); // Return error and exit
				}

				// Success
				cb(
					false, // null in case of no error
					data
				);
			},
			CONFIG["API_URN_SCHOOL_DIARY_SETTING_DESTORY"], // api urn
			"post", // method
			params, // request-params
			args["auth"] // auth
		);
	},

	schoolDiarySettingStoreAdmin: function (cb, args) {
		// Construct params
		let params = args["params"];

		// console.log(CONFIG["API_URN_GET_SCHOOL_DIARY_LIST_PARENT"])

		// http call
		Lib.Commons.httpHandler(
			// callback
			function (err, http_status, http_headers, data) {
				if (err) {
					return cb(err); // Return error and exit
				}

				// Success
				cb(
					false, // null in case of no error
					data
				);
			},
			CONFIG["API_URN_SCHOOL_DIARY_SETTING_STORE"], // api urn
			"post", // method
			params, // request-params
			args["auth"] // auth
		);
	},

	schoolDiarySettingChangeStatusAdmin: function (cb, args) {
		// Construct params
		let params = args["params"];

		// console.log(CONFIG["API_URN_GET_SCHOOL_DIARY_LIST_PARENT"])

		// http call
		Lib.Commons.httpHandler(
			// callback
			function (err, http_status, http_headers, data) {
				if (err) {
					return cb(err); // Return error and exit
				}

				// Success
				cb(
					false, // null in case of no error
					data
				);
			},
			CONFIG["API_URN_SCHOOL_DIARY_SETTING_CHANGE_STATUS"], // api urn
			"post", // method
			params, // request-params
			args["auth"] // auth
		);
	},

	newSchoolDairyStoreAdmin: function (cb, args) {
		// Construct params
		let params = args["params"];

		// console.log(CONFIG["API_URN_GET_SCHOOL_DIARY_LIST_PARENT"])

		// http call
		Lib.Commons.httpHandler(
			// callback
			function (err, http_status, http_headers, data) {
				if (err) {
					return cb(err); // Return error and exit
				}

				// Success
				cb(
					false, // null in case of no error
					data
				);
			},
			CONFIG["API_URN_NEW_SCHOOL_DIARY_STORE"], // api urn
			"post", // method
			params, // request-params
			args["auth"] // auth
		);
	},

	newSchoolDairyUpdateAdmin: function (cb, args) {
		// Construct params
		let params = args["params"];

		// console.log(CONFIG["API_URN_GET_SCHOOL_DIARY_LIST_PARENT"])

		// http call
		Lib.Commons.httpHandler(
			// callback
			function (err, http_status, http_headers, data) {
				if (err) {
					return cb(err); // Return error and exit
				}

				// Success
				cb(
					false, // null in case of no error
					data
				);
			},
			CONFIG["API_URN_NEW_SCHOOL_DIARY_UPDATE"], // api urn
			"post", // method
			params, // request-params
			args["auth"] // auth
		);
	},

	newSchoolDairyStudentUpdateAdmin: function (cb, args) {
		// Construct params
		let params = args["params"];

		// console.log(CONFIG["API_URN_GET_SCHOOL_DIARY_LIST_PARENT"])

		// http call
		Lib.Commons.httpHandler(
			// callback
			function (err, http_status, http_headers, data) {
				if (err) {
					return cb(err); // Return error and exit
				}

				// Success
				cb(
					false, // null in case of no error
					data
				);
			},
			CONFIG["API_URN_NEW_SCHOOL_DIARY_STUDENT_UPDATE"], // api urn
			"post", // method
			params, // request-params
			args["auth"] // auth
		);
	},

	newSchoolDairyGetStudentListAdmin: function (cb, args) {
		// Construct params
		let params = args["params"];

		// console.log(CONFIG["API_URN_GET_SCHOOL_DIARY_LIST_PARENT"])

		// http call
		Lib.Commons.httpHandler(
			// callback
			function (err, http_status, http_headers, data) {
				if (err) {
					return cb(err); // Return error and exit
				}

				// Success
				cb(
					false, // null in case of no error
					data
				);
			},
			CONFIG["API_URN_NEW_SCHOOL_DIARY_GET_STUDENT_LIST"], // api urn
			"get", // method
			params, // request-params
			args["auth"] // auth
		);
	},

	newSchoolDairyGetStudentListAdmin: function (cb, args) {
		// Construct params
		let params = args["params"];

		// console.log(CONFIG["API_URN_GET_SCHOOL_DIARY_LIST_PARENT"])

		// http call
		Lib.Commons.httpHandler(
			// callback
			function (err, http_status, http_headers, data) {
				if (err) {
					return cb(err); // Return error and exit
				}

				// Success
				cb(
					false, // null in case of no error
					data
				);
			},
			CONFIG["API_URN_NEW_SCHOOL_DIARY_GET_STUDENT_LIST"], // api urn
			"get", // method
			params, // request-params
			args["auth"] // auth
		);
	},

	newSchoolDairyEditAdmin: function (cb, args) {
		// Construct params
		let params = args["params"];

		// console.log(CONFIG["API_URN_GET_SCHOOL_DIARY_LIST_PARENT"])

		// http call
		Lib.Commons.httpHandler(
			// callback
			function (err, http_status, http_headers, data) {
				if (err) {
					return cb(err); // Return error and exit
				}

				// Success
				cb(
					false, // null in case of no error
					data
				);
			},
			CONFIG["API_URN_NEW_SCHOOL_DIARY_EDIT"], // api urn
			"get", // method
			params, // request-params
			args["auth"] // auth
		);
	},

	newSchoolDairyStudentTableDataAdmin: function (cb, args) {
		// Construct params
		let params = args["params"];

		// console.log(CONFIG["API_URN_GET_SCHOOL_DIARY_LIST_PARENT"])

		// http call
		Lib.Commons.httpHandler(
			// callback
			function (err, http_status, http_headers, data) {
				if (err) {
					return cb(err); // Return error and exit
				}

				// Success
				cb(
					false, // null in case of no error
					data
				);
			},
			CONFIG["API_URN_NEW_SCHOOL_DIARY_STUDENT_TABLE_DATA"], // api urn
			"get", // method
			params, // request-params
			args["auth"] // auth
		);
	},
	FranchiserDiaryTemplateList: function (cb, args) {

		let params = args["params"];
		Lib.Commons.httpHandler(
			function (err, http_status, http_headers, data) {
				if (err) {
					return cb(err);
				}
				cb(false, data);
			},
			CONFIG["API_URN_FRANCHISER_DIARY_TEMPLATE_LIST"],
			"get",
			params,
			args["auth"]
		);
	},
	FranchiserDiaryTemplateExcludeSchools: function (cb, args) {

		let params = args["params"];
		Lib.Commons.httpHandler(
			function (err, http_status, http_headers, data) {
				if (err) {
					return cb(err);
				}
				cb(false, data);
			},
			CONFIG["API_URN_FRANCHISER_DIARY_TEMPLATE_EXCLUDE_SCHOOLS"],
			"post",
			params,
			args["auth"]
		);
	},
	
	FranchiserDiaryTemplateStore: function (cb, args) {
	
		let params = args["params"];
		Lib.Commons.httpHandler(
			function (err, http_status, http_headers, data) {
				if (err) {
					return cb(err);
				}
				cb(false, data);
			},
			CONFIG["API_URN_FRANCHISER_DIARY_TEMPLATE_STORE"],
			"post",
			params,
			args["auth"]
		);
	},
	
	FranchiserDiaryTemplateShow: function (cb, args) {
	
		let params = args["params"];
		Lib.Commons.httpHandler(
			function (err, http_status, http_headers, data) {
				if (err) {
					return cb(err);
				}
				cb(false, data);
			},
			CONFIG["API_URN_FRANCHISER_DIARY_TEMPLATE_SHOW"],
			"get",
			params,
			args["auth"]
		);
	},
	
	FranchiserDiaryTemplateUpdate: function (cb, args) {
	
		let params = args["params"];
		Lib.Commons.httpHandler(
			function (err, http_status, http_headers, data) {
				if (err) {
					return cb(err);
				}
				cb(false, data);
			},
			CONFIG["API_URN_FRANCHISER_DIARY_TEMPLATE_UPDATE"],
			"post",
			params,
			args["auth"]
		);
	},
	
	FranchiserDiaryTemplateToggleStatus: function (cb, args) {
	
		let params = args["params"];
		Lib.Commons.httpHandler(
			function (err, http_status, http_headers, data) {
				if (err) {
					return cb(err);
				}
				cb(false, data);
			},
			CONFIG["API_URN_FRANCHISER_DIARY_TEMPLATE_TOGGLE_STATUS"],
			"post",
			params,
			args["auth"]
		);
	},
	
	FranchiserDiaryTemplateDestroy: function (cb, args) {
	
		let params = args["params"];
		Lib.Commons.httpHandler(
			function (err, http_status, http_headers, data) {
				if (err) {
					return cb(err);
				}
				cb(false, data);
			},
			CONFIG["API_URN_FRANCHISER_DIARY_TEMPLATE_DESTROY"],
			"post",
			params,
			args["auth"]
		);
	},
	
	FranchiserDiaryTemplateDropdown: function (cb, args) {
	
		let params = args["params"];
		Lib.Commons.httpHandler(
			function (err, http_status, http_headers, data) {
				if (err) {
					return cb(err);
				}
				cb(false, data);
			},
			CONFIG["API_URN_FRANCHISER_DIARY_TEMPLATE_DROPDOWN"],
			"get",
			params,
			args["auth"]
		);
	},
	FranchiserDiaryFormComponent: function (cb, args) {
	
		let params = args["params"];
		Lib.Commons.httpHandler(
			function (err, http_status, http_headers, data) {
				if (err) {
					return cb(err);
				}
				cb(false, data);
			},
			CONFIG["API_URN_FRANCHISER_DIARY_FORM_COMPONENT"],
			"get",
			params,
			args["auth"]
		);
	},
	FranchiserDiaryOptionList: function (cb, args) {

		let params = args["params"];
		Lib.Commons.httpHandler(
			function (err, http_status, http_headers, data) {
				if (err) {
					return cb(err);
				}
				cb(false, data);
			},
			CONFIG["API_URN_FRANCHISER_DIARY_OPTION_LIST"],
			"get",
			params,
			args["auth"]
		);
	},
	
	FranchiserDiaryOptionStore: function (cb, args) {
	
		let params = args["params"];
		Lib.Commons.httpHandler(
			function (err, http_status, http_headers, data) {
				if (err) {
					return cb(err);
				}
				cb(false, data);
			},
			CONFIG["API_URN_FRANCHISER_DIARY_OPTION_STORE"],
			"post",
			params,
			args["auth"]
		);
	},
	
	FranchiserDiaryOptionChildStore: function (cb, args) {
	
		let params = args["params"];
		Lib.Commons.httpHandler(
			function (err, http_status, http_headers, data) {
				if (err) {
					return cb(err);
				}
				cb(false, data);
			},
			CONFIG["API_URN_FRANCHISER_DIARY_OPTION_CHILD_STORE"],
			"post",
			params,
			args["auth"]
		);
	},
	
	FranchiserDiaryOptionShow: function (cb, args) {
	
		let params = args["params"];
		Lib.Commons.httpHandler(
			function (err, http_status, http_headers, data) {
				if (err) {
					return cb(err);
				}
				cb(false, data);
			},
			CONFIG["API_URN_FRANCHISER_DIARY_OPTION_SHOW"],
			"get",
			params,
			args["auth"]
		);
	},
	
	FranchiserDiaryOptionUpdateSingle: function (cb, args) {
	
		let params = args["params"];
		Lib.Commons.httpHandler(
			function (err, http_status, http_headers, data) {
				if (err) {
					return cb(err);
				}
				cb(false, data);
			},
			CONFIG["API_URN_FRANCHISER_DIARY_OPTION_UPDATE_SINGLE"],
			"post",
			params,
			args["auth"]
		);
	},
	FranchiserDiaryOptionUpdate: function (cb, args) {
	
		let params = args["params"];
		Lib.Commons.httpHandler(
			function (err, http_status, http_headers, data) {
				if (err) {
					return cb(err);
				}
				cb(false, data);
			},
			CONFIG["API_URN_FRANCHISER_DIARY_OPTION_UPDATE"],
			"post",
			params,
			args["auth"]
		);
	},
	
	FranchiserDiaryOptionDelete: function (cb, args) {
	
		let params = args["params"];
		Lib.Commons.httpHandler(
			function (err, http_status, http_headers, data) {
				if (err) {
					return cb(err);
				}
				cb(false, data);
			},
			CONFIG["API_URN_FRANCHISER_DIARY_OPTION_DELETE"],
			"post",
			params,
			args["auth"]
		);
	},
	
	FranchiserDiaryOptionChildDelete: function (cb, args) {
	
		let params = args["params"];
		Lib.Commons.httpHandler(
			function (err, http_status, http_headers, data) {
				if (err) {
					return cb(err);
				}
				cb(false, data);
			},
			CONFIG["API_URN_FRANCHISER_DIARY_OPTION_CHILD_DELETE"],
			"post",
			params,
			args["auth"]
		);
	},
	FranchiserDiaryOptionTypeDropdown: function (cb, args) {
	
		let params = args["params"];
		Lib.Commons.httpHandler(
			function (err, http_status, http_headers, data) {
				if (err) {
					return cb(err);
				}
				cb(false, data);
			},
			CONFIG["API_URN_FRANCHISER_DIARY_OPTION_TYPE_DROPDOWN"],
			"get",
			params,
			args["auth"]
		);
	},
	FranchiserDiaryOptionParentStore: function (cb, args) {
	
		let params = args["params"];
		Lib.Commons.httpHandler(
			function (err, http_status, http_headers, data) {
				if (err) {
					return cb(err);
				}
				cb(false, data);
			},
			CONFIG["API_URN_FRANCHISER_DIARY_OPTION_PARENT_STORE"],
			"post",
			params,
			args["auth"]
		);
	},
	FranchiserDiaryOptionParentUpdate: function (cb, args) {
	
		let params = args["params"];
		Lib.Commons.httpHandler(
			function (err, http_status, http_headers, data) {
				if (err) {
					return cb(err);
				}
				cb(false, data);
			},
			CONFIG["API_URN_FRANCHISER_DIARY_OPTION_PARENT_UPDATE"],
			"post",
			params,
			args["auth"]
		);
	},
	FranchiserDiaryOptionParentDelete: function (cb, args) {
	
		let params = args["params"];
		Lib.Commons.httpHandler(
			function (err, http_status, http_headers, data) {
				if (err) {
					return cb(err);
				}
				cb(false, data);
			},
			CONFIG["API_URN_FRANCHISER_DIARY_OPTION_PARENT_DELETE"],
			"post",
			params,
			args["auth"]
		);
	},
	AdminDiaryStudentShow: function (cb, args) {
		let params = args["params"];
		Lib.Commons.httpHandler(
			function (err, http_status, http_headers, data) {
				if (err) {
					return cb(err);
				}
				cb(false, data);
			},
			CONFIG["API_URN_ADMIN_DIARY_STUDENT_SHOW"],
			"get",
			params,
			args["auth"]
		);
	},
	AdminDiaryList: function (cb, args) {
		let params = args["params"];
		Lib.Commons.httpHandler(
			function (err, http_status, http_headers, data) {
				if (err) {
					return cb(err);
				}
				cb(false, data);
			},
			CONFIG["API_URN_ADMIN_DIARY_LIST"],
			"get",
			params,
			args["auth"]
		);
	},
	AdminDiaryEditShow: function (cb, args) {
		let params = args["params"];
		Lib.Commons.httpHandler(
			function (err, http_status, http_headers, data) {
				if (err) {
					return cb(err);
				}
				cb(false, data);
			},
			CONFIG["API_URN_ADMIN_DIARY_EDIT_SHOW"],
			"get",
			params,
			args["auth"]
		);
	},
	AdminDiaryStudentList: function (cb, args) {
		let params = args["params"];
		Lib.Commons.httpHandler(
			function (err, http_status, http_headers, data) {
				if (err) {
					return cb(err);
				}
				cb(false, data);
			},
			CONFIG["API_URN_ADMIN_DIARY_STUDENT_LIST"],
			"get",
			params,
			args["auth"]
		);
	},
	AdminDiaryUpdate: function (cb, args) {
		let params = args["params"];
		Lib.Commons.httpHandler(
			function (err, http_status, http_headers, data) {
				if (err) {
					return cb(err);
				}
				cb(false, data);
			},
			CONFIG["API_URN_ADMIN_DIARY_UPDATE"],
			"post",
			params,
			args["auth"]
		);
	},
	AdminDiaryStatusUpdate: function (cb, args) {
		let params = args["params"];
		Lib.Commons.httpHandler(
			function (err, http_status, http_headers, data) {
				if (err) {
					return cb(err);
				}
				cb(false, data);
			},
			CONFIG["API_URN_ADMIN_DIARY_STATUS_UPDATE"],
			"post",
			params,
			args["auth"]
		);
	},
	AdminDiaryPinUnpin: function (cb, args) {
		let params = args["params"];
		Lib.Commons.httpHandler(
			function (err, http_status, http_headers, data) {
				if (err) {
					return cb(err);
				}
				cb(false, data);
			},
			CONFIG["API_URN_ADMIN_DIARY_PIN_UNPIN"],
			"post",
			params,
			args["auth"]
		);
	},
	AdminDiaryTemplateShow: function (cb, args) {
		let params = args["params"];
		Lib.Commons.httpHandler(
			function (err, http_status, http_headers, data) {
				if (err) {
					return cb(err);
				}
				cb(false, data);
			},
			CONFIG["API_URN_ADMIN_DIARY_TEMPLATE_SHOW"],
			"get",
			params,
			args["auth"]
		);
	},
	AdminDiaryTemplateDropdown: function (cb, args) {
		let params = args["params"];
		Lib.Commons.httpHandler(
			function (err, http_status, http_headers, data) {
				if (err) {
					return cb(err);
				}
				cb(false, data);
			},
			CONFIG["API_URN_ADMIN_DIARY_TEMPLATE_DROPDOWN"],
			"get",
			params,
			args["auth"]
		);
	},
	AdminDiaryShow: function (cb, args) {
		let params = args["params"];
		Lib.Commons.httpHandler(
			function (err, http_status, http_headers, data) {
				if (err) {
					return cb(err);
				}
				cb(false, data);
			},
			CONFIG["API_URN_ADMIN_DIARY_SHOW"],
			"get",
			params,
			args["auth"]
		);
	},
	AdminDiaryStore: function (cb, args) {
		let params = args["params"];
		Lib.Commons.httpHandler(
			function (err, http_status, http_headers, data) {
				if (err) {
					return cb(err);
				}
				cb(false, data);
			},
			CONFIG["API_URN_ADMIN_DIARY_STORE"],
			"post",
			params,
			args["auth"]
		);
	},
	AdminDiaryNoteStore: function (cb, args) {
		let params = args["params"];
		Lib.Commons.httpHandler(
			function (err, http_status, http_headers, data) {
				if (err) {
					return cb(err);
				}
				cb(false, data);
			},
			CONFIG["API_URN_ADMIN_DIARY_NOTE_STORE"],
			"post",
			params,
			args["auth"]
		);
	},
	AdminDiaryDestroy: function (cb, args) {
		let params = args["params"];
		Lib.Commons.httpHandler(
			function (err, http_status, http_headers, data) {
				if (err) {
					return cb(err);
				}
				cb(false, data);
			},
			CONFIG["API_URN_ADMIN_DIARY_DESTROY"],
			"post",
			params,
			args["auth"]
		);
	},
	AdminDiaryMediaDelete: function (cb, args) {
		let params = args["params"];
		Lib.Commons.httpHandler(
			function (err, http_status, http_headers, data) {
				if (err) {
					return cb(err);
				}
				cb(false, data);
			},
			CONFIG["API_URN_ADMIN_DIARY_MEDIA_DELETE"],
			"post",
			params,
			args["auth"]
		);
	},
	StudentDiaryList: function (cb, args) {
		let params = args["params"];
		Lib.Commons.httpHandler(
			function (err, http_status, http_headers, data) {
				if (err) {
					return cb(err);
				}
				cb(false, data);
			},
			CONFIG["API_URN_STUDENT_DIARY_LIST"],
			"get",
			params,
			args["auth"]
		);
	},
	StudentDiaryShow: function (cb, args) {
		let params = args["params"];
		Lib.Commons.httpHandler(
			function (err, http_status, http_headers, data) {
				if (err) {
					return cb(err);
				}
				cb(false, data);
			},
			CONFIG["API_URN_STUDENT_DIARY_SHOW"],
			"get",
			params,
			args["auth"]
		);
	},
	StudentDiaryRead: function (cb, args) {
		let params = args["params"];
		Lib.Commons.httpHandler(
			function (err, http_status, http_headers, data) {
				if (err) {
					return cb(err);
				}
				cb(false, data);
			},
			CONFIG["API_URN_STUDENT_DIARY_READ"],
			"post",
			params,
			args["auth"]
		);
	},
	StudentDiaryAcknowledge: function (cb, args) {
		let params = args["params"];
		Lib.Commons.httpHandler(
			function (err, http_status, http_headers, data) {
				if (err) {
					return cb(err);
				}
				cb(false, data);
			},
			CONFIG["API_URN_STUDENT_DIARY_ACKNOWLEDGE"],
			"post",
			params,
			args["auth"]
		);
	},
	StudentDiaryFeedback: function (cb, args) {
		let params = args["params"];
		Lib.Commons.httpHandler(
			function (err, http_status, http_headers, data) {
				if (err) {
					return cb(err);
				}
				cb(false, data);
			},
			CONFIG["API_URN_STUDENT_DIARY_FEEDBACK"],
			"post",
			params,
			args["auth"]
		);
	},
	StudentDiaryAcknowledgementList: function (cb, args) {
		let params = args["params"];
		Lib.Commons.httpHandler(
			function (err, http_status, http_headers, data) {
				if (err) {
					return cb(err);
				}
				cb(false, data);
			},
			CONFIG["API_URN_STUDENT_DIARY_ACKNOWLEDGEMENT_LIST"],
			"get",
			params,
			args["auth"]
		);
	},
	StudentDiaryCategoryList: function (cb, args) {
		let params = args["params"];
		Lib.Commons.httpHandler(
			function (err, http_status, http_headers, data) {
				if (err) {
					return cb(err);
				}
				cb(false, data);
			},
			CONFIG["API_URN_STUDENT_DIARY_CATEGORY_LIST"],
			"get",
			params,
			args["auth"]
		);
	},
	StudentDiaryMetaData: function (cb, args) {
		let params = args["params"];
		Lib.Commons.httpHandler(
			function (err, http_status, http_headers, data) {
				if (err) {
					return cb(err);
				}
				cb(false, data);
			},
			CONFIG["API_URN_STUDENT_DIARY_META_DATA"],
			"get",
			params,
			args["auth"]
		);
	},
	StudentDiaryTemplateDropdown: function (cb, args) {
		let params = args["params"];
		Lib.Commons.httpHandler(
			function (err, http_status, http_headers, data) {
				if (err) {
					return cb(err);
				}
				cb(false, data);
			},
			CONFIG["API_URN_STUDENT_DIARY_TEMPLATE_DROPDOWN"],
			"get",
			params,
			args["auth"]
		);
	},
};
