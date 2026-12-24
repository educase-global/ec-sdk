// Info: Contains Core Functions Related to Customer
"use strict"

// Shared Dependencies (Managed by Loader)
var Lib

// Exclusive Dependencies
var CONFIG // Module Configration (Managed by Loader)

/////////////////////////// Module-Loader START ////////////////////////////////

/********************************************************************
  Module Constructor and Exporter

  @param {Set} shared_libs - Reference to libraries already loaded in memory by other modules
  @param {Set} config - Module configuration in key-value pairs

  @return {Set[]} - Sub-Modules in specific Sequence
  *********************************************************************/
module.exports = function (shared_libs, config) {
  // Shared Dependencies (Managed my Main Entry Module)
  Lib = shared_libs

  // Module Configuration
  CONFIG = config

  // Export Public Funtions of this module
  return Enquiry
}

//////////////////////////// Module-Loader END /////////////////////////////////

///////////////////////////Public Functions START//////////////////////////////
const Enquiry = {
  // Public functions accessible by other modules

  /********************************************************************
  Get Brand Customers Sources
  @param {Function} cb - Callback function to be invoked once async execution of this function is finished

  @param {Set} args - Array Sources of Parameters
  * @param {String} auth -  Authentication
  * @param {String} org_id -  Org ID
  * @param {String} brand_id -  Brand ID
  * @param {Number} start - Start Pagination Key

  @return - Thru Callback

  @callback(err, customers Sources, page data) - Request Callback.
  * @callback {Error} err - Http Error
  * @callback {Set} c_l - Customers Sources
  * @callback {Set} pg_d - Page data
  *********************************************************************/
  getEnquiryListAdmin: function (cb, args) {
    // Construct params
    let params = args["params"]

    // http call
    Lib.Commons.httpHandler(
      // callback
      function (err, http_status, http_headers, data) {
        if (err) {
          return cb(err) // Return error and exit
        }

        // Success
        cb(
          false, // null in case of no error
          data
        )
      },
      CONFIG["API_URN_GET_ENQUIRY_LIST"], // api urn
      "get", // method
      params, // request-params
      args["auth"], // auth
      null
    )
  },

  addEnquirySourcesAdmin: function (cb, args) {
    // Construct params
    let params = args["params"]

    // http call
    Lib.Commons.httpHandler(
      // callback
      function (err, http_status, http_headers, data) {
        if (err) {
          return cb(err) // Return error and exit
        }

        // Success
        cb(
          false, // null in case of no error
          data
        )
      },
      CONFIG["API_URN_ADD_ENQUIRY_SOURCES"], // api urn
      "post", // method
      params, // request-params
      args["auth"] // auth
    )
  },

  viewEnquirySourcesAdmin: function (cb, args) {
    // Construct params
    let params = args["params"]

    // http call
    Lib.Commons.httpHandler(
      // callback
      function (err, http_status, http_headers, data) {
        if (err) {
          return cb(err) // Return error and exit
        }

        // Success
        cb(
          false, // null in case of no error
          data
        )
      },
      CONFIG["API_URN_VIEW_ENQUIRY_SOURCES"], // api urn
      "get", // method
      params, // request-params
      args["auth"] // auth
    )
  },

  editEnquirySourcesAdmin: function (cb, args) {
    // Construct params
    let params = args["params"]

    // http call
    Lib.Commons.httpHandler(
      // callback
      function (err, http_status, http_headers, data) {
        if (err) {
          return cb(err) // Return error and exit
        }

        // Success
        cb(
          false, // null in case of no error
          data
        )
      },
      CONFIG["API_URN_EDIT_ENQUIRY_SOURCES"], // api urn
      "get", // method
      params, // request-params
      args["auth"] // auth
    )
  },

  updateEnquirySourcesAdmin: function (cb, args) {
    // Construct params
    let params = args["params"]
    // http call
    Lib.Commons.httpHandler(
      // callback
      function (err, http_status, http_headers, data) {
        if (err) {
          return cb(err) // Return error and exit
        }

        // Success
        cb(
          false, // null in case of no error
          data
        )
      },
      CONFIG["API_URN_UPDATE_ENQUIRY_SOURCES"], // api urn
      "post", // method
      params, // request-params
      args["auth"] // auth
    )
  },

  deleteEnquirySourcesAdmin: function (cb, args) {
    // Construct params
    let params = args["params"]

    // http call
    Lib.Commons.httpHandler(
      // callback
      function (err, http_status, http_headers, data) {
        if (err) {
          return cb(err) // Return error and exit
        }

        // Success
        cb(
          false, // null in case of no error
          data
        )
      },
      CONFIG["API_URN_DELETE_ENQUIRY_SOURCES"], // api urn
      "post", // method
      params, // request-params
      args["auth"] // auth
    )
  },
  getEnquirySourcesListAdmin: function (cb, args) {
    // Construct params
    let params = args["params"]
    // http call
    Lib.Commons.httpHandler(
      // callback
      function (err, http_status, http_headers, data) {
        if (err) {
          return cb(err) // Return error and exit
        }

        // Success
        cb(
          false, // null in case of no error
          data
        )
      },
      CONFIG["API_URN_ENQUIRY_SOURCES_LIST"], // api urn
      "get", // method
      params, // request-params
      args["auth"] // auth
    )
  },

  addEnquiryReasonAdmin: function (cb, args) {
    // Construct params
    let params = args["params"]

    // http call
    Lib.Commons.httpHandler(
      // callback
      function (err, http_status, http_headers, data) {
        if (err) {
          return cb(err) // Return error and exit
        }

        // Success
        cb(
          false, // null in case of no error
          data
        )
      },
      CONFIG["API_URN_ADD_ENQUIRY_REASON"], // api urn
      "post", // method
      params, // request-params
      args["auth"] // auth
    )
  },

  viewEnquiryReasonAdmin: function (cb, args) {
    // Construct params
    let params = args["params"]

    // http call
    Lib.Commons.httpHandler(
      // callback
      function (err, http_status, http_headers, data) {
        if (err) {
          return cb(err) // Return error and exit
        }

        // Success
        cb(
          false, // null in case of no error
          data
        )
      },
      CONFIG["API_URN_VIEW_ENQUIRY_REASON"], // api urn
      "get", // method
      params, // request-params
      args["auth"] // auth
    )
  },

  editEnquiryReasonAdmin: function (cb, args) {
    // Construct params
    let params = args["params"]

    // http call
    Lib.Commons.httpHandler(
      // callback
      function (err, http_status, http_headers, data) {
        if (err) {
          return cb(err) // Return error and exit
        }

        // Success
        cb(
          false, // null in case of no error
          data
        )
      },
      CONFIG["API_URN_EDIT_ENQUIRY_REASON"], // api urn
      "get", // method
      params, // request-params
      args["auth"] // auth
    )
  },

  updateEnquiryReasonAdmin: function (cb, args) {
    // Construct params
    let params = args["params"]
    // http call
    Lib.Commons.httpHandler(
      // callback
      function (err, http_status, http_headers, data) {
        if (err) {
          return cb(err) // Return error and exit
        }

        // Success
        cb(
          false, // null in case of no error
          data
        )
      },
      CONFIG["API_URN_UPDATE_ENQUIRY_REASON"], // api urn
      "post", // method
      params, // request-params
      args["auth"]
    )
  },

  deleteEnquiryReasonAdmin: function (cb, args) {
    // Construct params
    let params = args["params"]

    // http call
    Lib.Commons.httpHandler(
      // callback
      function (err, http_status, http_headers, data) {
        if (err) {
          return cb(err) // Return error and exit
        }

        // Success
        cb(
          false, // null in case of no error
          data
        )
      },
      CONFIG["API_URN_DELETE_ENQUIRY_REASON"], // api urn
      "post", // method
      params, // request-params
      args["auth"] // auth
    )
  },
  getEnquiryReasonListAdmin: function (cb, args) {
    // Construct params
    let params = args["params"]
    // http call
    Lib.Commons.httpHandler(
      // callback
      function (err, http_status, http_headers, data) {
        if (err) {
          return cb(err) // Return error and exit
        }

        // Success
        cb(
          false, // null in case of no error
          data
        )
      },
      CONFIG["API_URN_ENQUIRY_REASON_LIST"], // api urn
      "get", // method
      params, // request-params
      args["auth"] // auth
    )
  },

  addEnquiryAdmin: function (cb, args) {
    // Construct params
    let params = args["params"]

    // http call
    Lib.Commons.httpHandler(
      // callback
      function (err, http_status, http_headers, data) {
        if (err) {
          return cb(err) // Return error and exit
        }

        // Success
        cb(
          false, // null in case of no error
          data
        )
      },
      CONFIG["API_URN_ADD_ENQUIRY"], // api urn
      "post", // method
      params, // request-params
      args["auth"] // auth
    )
  },
  studentEnquiryExportFranchise: function (cb, args) {
    // Construct params
    let params = args["params"]

    // http call
    Lib.Commons.httpHandler(
      // callback
      function (err, http_status, http_headers, data) {
        if (err) {
          return cb(err) // Return error and exit
        }

        // Success
        cb(
          false, // null in case of no error
          data
        )
      },
      CONFIG["API_URN_STUDENT_ENQUIRY_EXPORT"], // api urn
      "get", // method
      params, // request-params
      args["auth"] // auth
    )
  },
  addStudentEnquiryGenerateFormAdmin: function (cb, args) {
    // Construct params
    let params = args["params"]

    // http call
    Lib.Commons.httpHandler(
      // callback
      function (err, http_status, http_headers, data) {
        if (err) {
          return cb(err) // Return error and exit
        }

        // Success
        cb(
          false, // null in case of no error
          data
        )
      },
      CONFIG["API_URN_STUDENT_ENQUIRY_GENERATE_FORM"], // api urn
      "post", // method
      params, // request-params
      args["auth"] // auth
    )
  },

  convertEnquiryAdmin: function (cb, args) {
    // Construct params
    let params = args["params"]

    // http call
    Lib.Commons.httpHandler(
      // callback
      function (err, http_status, http_headers, data) {
        if (err) {
          return cb(err) // Return error and exit
        }

        // Success
        cb(
          false, // null in case of no error
          data
        )
      },
      CONFIG["API_URN_ENQUIRY_CONVERT"], // api urn
      "post", // method
      params, // request-params
      args["auth"] // auth
    )
  },
  convertPreAdmissionEnquiryAdmin: function (cb, args) {
    // Construct params
    let params = args["params"]

    // http call
    Lib.Commons.httpHandler(
      // callback
      function (err, http_status, http_headers, data) {
        if (err) {
          return cb(err) // Return error and exit
        }

        // Success
        cb(
          false, // null in case of no error
          data
        )
      },
      CONFIG["API_URN_ENQUIRY_CONVERT_PRE_ADMISSION"], // api urn
      "post", // method
      params, // request-params
      args["auth"] // auth
    )
  },
  getPreAdmissionPaymentStatus: function (cb, args) {
    // Construct params
    let params = args["params"]

    // http call
    Lib.Commons.httpHandler(
      // callback
      function (err, http_status, http_headers, data) {
        if (err) {
          return cb(err) // Return error and exit
        }

        // Success
        cb(
          false, // null in case of no error
          data
        )
      },
      CONFIG["API_URN_PRE_ADMISSION_STUDENT_GET_PAYMENT_STATUS"], // api urn
      "get", // method
      params, // request-params
      args["auth"] // auth
    )
  },

  dropEnquiryAdmin: function (cb, args) {
    // Construct params
    let params = args["params"]

    // http call
    Lib.Commons.httpHandler(
      // callback
      function (err, http_status, http_headers, data) {
        if (err) {
          return cb(err) // Return error and exit
        }

        // Success
        cb(
          false, // null in case of no error
          data
        )
      },
      CONFIG["API_URN_ENQUIRY_DROP"], // api urn
      "post", // method
      params, // request-params
      args["auth"] // auth
    )
  },

  updateEnquiryAdmin: function (cb, args) {
    // Construct params
    let params = args["params"]
    // http call
    Lib.Commons.httpHandler(
      // callback
      function (err, http_status, http_headers, data) {
        if (err) {
          return cb(err) // Return error and exit
        }

        // Success
        cb(
          false, // null in case of no error
          data
        )
      },
      CONFIG["API_URN_UPDATE_ENQUIRY"], // api urn
      "post", // method
      params, // request-params
      args["auth"] // auth
    )
  },

  showEnquiryAdmin: function (cb, args) {
    // Construct params
    let params = args["params"]

    // http call
    Lib.Commons.httpHandler(
      // callback
      function (err, http_status, http_headers, data) {
        if (err) {
          return cb(err) // Return error and exit
        }

        // Success
        cb(
          false, // null in case of no error
          data
        )
      },
      CONFIG["API_URN_SHOW_ENQUIRY"], // api urn
      "get", // method
      params, // request-params
      args["auth"] // auth
    )
  },

  editEnquiryAdmin: function (cb, args) {
    // Construct params
    let params = args["params"]
    // http call
    Lib.Commons.httpHandler(
      // callback
      function (err, http_status, http_headers, data) {
        if (err) {
          return cb(err) // Return error and exit
        }

        // Success
        cb(
          false, // null in case of no error
          data
        )
      },
      CONFIG["API_URN_EDIT_ENQUIRY"], // api urn
      "get", // method
      params, // request-params
      args["auth"] // auth
    )
  },

  deleteEnquiryAdmin: function (cb, args) {
    // Construct params
    let params = args["params"]
    // http call
    Lib.Commons.httpHandler(
      // callback
      function (err, http_status, http_headers, data) {
        if (err) {
          return cb(err) // Return error and exit
        }

        // Success
        cb(
          false, // null in case of no error
          data
        )
      },
      CONFIG["API_URN_DELETE_ENQUIRY"], // api urn
      "post", // method
      params, // request-params
      args["auth"] // auth
    )
  },

  exportEnquiryAdmin: function (cb, args) {
    // Construct params
    let params = args["params"]

    // http call
    Lib.Commons.httpHandler(
      // callback
      function (err, http_status, http_headers, data) {
        if (err) {
          return cb(err) // Return error and exit
        }

        // Success
        cb(
          false, // null in case of no error
          data
        )
      },
      CONFIG["API_URN_EXPORT_ENQUIRY"], // api urn
      "post", // method
      params, // request-params
      args["auth"] // auth
    )
  },

  importEnquiryAdmin: function (cb, args) {
    // Construct params
    let params = args["params"]

    // http call
    Lib.Commons.httpHandler(
      // callback
      function (err, http_status, http_headers, data) {
        if (err) {
          return cb(err) // Return error and exit
        }

        // Success
        cb(
          false, // null in case of no error
          data
        )
      },
      CONFIG["API_URN_IMPORT_ENQUIRY"], // api urn
      "post", // method
      params, // request-params
      args["auth"] // auth
    )
  },

  followupUpdateEnquiryAdmin: function (cb, args) {
    // Construct params
    let params = args["params"]

    // http call
    Lib.Commons.httpHandler(
      // callback
      function (err, http_status, http_headers, data) {
        if (err) {
          return cb(err) // Return error and exit
        }

        // Success
        cb(
          false, // null in case of no error
          data
        )
      },
      CONFIG["API_URN_ENQUIRY_FOLLOWUP_UPDATE"], // api urn
      "post", // method
      params, // request-params
      args["auth"] // auth
    )
  },

  sendSmsEnquiryAdmin: function (cb, args) {
    // Construct params
    let params = args["params"]

    // http call
    Lib.Commons.httpHandler(
      // callback
      function (err, http_status, http_headers, data) {
        if (err) {
          return cb(err) // Return error and exit
        }

        // Success
        cb(
          false, // null in case of no error
          data
        )
      },
      CONFIG["API_URN_ENQUIRY_SEND_SMS"], // api urn
      "post", // method
      params, // request-params
      args["auth"] // auth
    )
  },

  sendEmailEnquiryAdmin: function (cb, args) {
    // Construct params
    let params = args["params"]

    // http call
    Lib.Commons.httpHandler(
      // callback
      function (err, http_status, http_headers, data) {
        if (err) {
          return cb(err) // Return error and exit
        }

        // Success
        cb(
          false, // null in case of no error
          data
        )
      },
      CONFIG["API_URN_ENQUIRY_SEND_EMAIL"], // api urn
      "post", // method
      params, // request-params
      args["auth"] // auth
    )
  },

  enquirySourceChangeStatus: function (cb, args) {
    // Construct params
    let params = args["params"]

    // http call
    Lib.Commons.httpHandler(
      // callback
      function (err, http_status, http_headers, data) {
        if (err) {
          return cb(err) // Return error and exit
        }

        // Success
        cb(
          false, // null in case of no error
          data
        )
      },
      CONFIG["API_URN_ENQUIRY_SOURCE_CHANGE_STATUS"], // api urn
      "post", // method
      params, // request-params
      args["auth"] // auth
    )
  },

  enquiryLeadStatusChangeAdmin: function (cb, args) {
    // Construct params
    let params = args["params"]

    // http call
    Lib.Commons.httpHandler(
      // callback
      function (err, http_status, http_headers, data) {
        if (err) {
          return cb(err) // Return error and exit
        }

        // Success
        cb(
          false, // null in case of no error
          data
        )
      },
      CONFIG["API_URN_ENQUIRY_LEAD_STATUS_CHANGE_ADMIN"], // api urn
      "post", // method
      params, // request-params
      args["auth"] // auth
    )
  },

  enquiryLeadStatusStoreAdmin: function (cb, args) {
    // Construct params
    let params = args["params"]

    // http call
    Lib.Commons.httpHandler(
      // callback
      function (err, http_status, http_headers, data) {
        if (err) {
          return cb(err) // Return error and exit
        }

        // Success
        cb(
          false, // null in case of no error
          data
        )
      },
      CONFIG["API_URN_ENQUIRY_LEAD_STATUS_STORE_ADMIN"], // api urn
      "post", // method
      params, // request-params
      args["auth"] // auth
    )
  },

  enquiryLeadStatusShowAdmin: function (cb, args) {
    // Construct params
    let params = args["params"]

    // http call
    Lib.Commons.httpHandler(
      // callback
      function (err, http_status, http_headers, data) {
        if (err) {
          return cb(err) // Return error and exit
        }

        // Success
        cb(
          false, // null in case of no error
          data
        )
      },
      CONFIG["API_URN_ENQUIRY_LEAD_STATUS_SHOW_ADMIN"], // api urn
      "get", // method
      params, // request-params
      args["auth"] // auth
    )
  },
  EnquiryLeadStageDropdown: function (cb, args) {
    // Construct params
    let params = args["params"]

    // http call
    Lib.Commons.httpHandler(
      // callback
      function (err, http_status, http_headers, data) {
        if (err) {
          return cb(err) // Return error and exit
        }

        // Success
        cb(
          false, // null in case of no error
          data
        )
      },
      CONFIG["API_URN_ENQUIRY_FOLLOWUP_LEAD_STAGE_DROPDOWN"], // api urn
      "get", // method
      params, // request-params
      args["auth"] // auth
    )
  },

  enquiryLeadStatusEditAdmin: function (cb, args) {
    // Construct params
    let params = args["params"]

    // http call
    Lib.Commons.httpHandler(
      // callback
      function (err, http_status, http_headers, data) {
        if (err) {
          return cb(err) // Return error and exit
        }

        // Success
        cb(
          false, // null in case of no error
          data
        )
      },
      CONFIG["API_URN_ENQUIRY_LEAD_STATUS_EDIT_ADMIN"], // api urn
      "get", // method
      params, // request-params
      args["auth"] // auth
    )
  },

  enquiryLeadStatusUpdateAdmin: function (cb, args) {
    // Construct params
    let params = args["params"]

    // http call
    Lib.Commons.httpHandler(
      // callback
      function (err, http_status, http_headers, data) {
        if (err) {
          return cb(err) // Return error and exit
        }

        // Success
        cb(
          false, // null in case of no error
          data
        )
      },
      CONFIG["API_URN_ENQUIRY_LEAD_STATUS_UPDATE_ADMIN"], // api urn
      "post", // method
      params, // request-params
      args["auth"] // auth
    )
  },

  enquiryLeadStatusTableDataAdmin: function (cb, args) {
    // Construct params
    let params = args["params"]

    // http call
    Lib.Commons.httpHandler(
      // callback
      function (err, http_status, http_headers, data) {
        if (err) {
          return cb(err) // Return error and exit
        }

        // Success
        cb(
          false, // null in case of no error
          data
        )
      },
      CONFIG["API_URN_ENQUIRY_LEAD_STATUS_TABLE_DATA_ADMIN"], // api urn
      "get", // method
      params, // request-params
      args["auth"] // auth
    )
  },

  enquiryLeadStatusDestroyAdmin: function (cb, args) {
    // Construct params
    let params = args["params"]

    // http call
    Lib.Commons.httpHandler(
      // callback
      function (err, http_status, http_headers, data) {
        if (err) {
          return cb(err) // Return error and exit
        }

        // Success
        cb(
          false, // null in case of no error
          data
        )
      },
      CONFIG["API_URN_ENQUIRY_LEAD_STATUS_DESTROY_ADMIN"], // api urn
      "post", // method
      params, // request-params
      args["auth"] // auth
    )
  },

  enquiryStudentFormView: function (cb, args) {
    // Construct params
    let params = args["params"]

    // http call
    Lib.Commons.httpHandler(
      // callback
      function (err, http_status, http_headers, data) {
        if (err) {
          return cb(err) // Return error and exit
        }

        // Success
        cb(
          false, // null in case of no error
          data
        )
      },
      CONFIG["API_URN_VEIW_STUDENT_ENQUIRY_FORM"], // api urn
      "get", // method
      params, // request-params
      args["auth"] // auth
    )
  },

  enquiryStudentFormUpdate: function (cb, args) {
    // Construct params
    let params = args["params"]

    // http call
    Lib.Commons.httpHandler(
      // callback
      function (err, http_status, http_headers, data) {
        if (err) {
          return cb(err) // Return error and exit
        }

        // Success
        cb(
          false, // null in case of no error
          data
        )
      },
      CONFIG["API_URN_UPDATE_STUDENT_ENQUIRY_FORM"], // api urn
      "post", // method
      params, // request-params
      args["auth"] // auth
    )
  },
  enquiryAddGuestStudentEnquiry: function (cb, args) {
    // Construct params
    let params = args["params"]

    // http call
    Lib.Commons.httpHandler(
      // callback
      function (err, http_status, http_headers, data) {
        if (err) {
          return cb(err) // Return error and exit
        }

        // Success
        cb(
          false, // null in case of no error
          data
        )
      },
      CONFIG["API_URN_ADD_GUEST_ADMISSION_ENQUIRY"], // api urn
      "post", // method
      params, // request-params
      args["auth"] // auth
    )
  },
  enquirySettingsUpdateAdmin: function (cb, args) {
    // Construct params
    let params = args["params"]

    // http call
    Lib.Commons.httpHandler(
      // callback
      function (err, http_status, http_headers, data) {
        if (err) {
          return cb(err) // Return error and exit
        }

        // Success
        cb(
          false, // null in case of no error
          data
        )
      },
      CONFIG["API_URN_ENQUIRY_SETTING_UPDATE_ADMIN"], // api urn
      "post", // method
      params, // request-params
      args["auth"] // auth
    )
  },
  enquirySettingsShowAdmin: function (cb, args) {
    // Construct params
    let params = args["params"]

    // http call
    Lib.Commons.httpHandler(
      // callback
      function (err, http_status, http_headers, data) {
        if (err) {
          return cb(err) // Return error and exit
        }

        // Success
        cb(
          false, // null in case of no error
          data
        )
      },
      CONFIG["API_URN_ENQUIRY_SETTING_SHOW_ADMIN"], // api urn
      "get", // method
      params, // request-params
      args["auth"] // auth
    )
  },

  // Enquiry pipelines (Node): franchise-controlled pipelines / stages, franchise
  // dropped reasons, and the branch's read-only views + stage moves
  enquiryPipelineTableDataFranchise: function (cb, args) {
    // Construct params
    let params = args["params"]

    // http call
    Lib.Commons.httpHandler(
      // callback
      function (err, http_status, http_headers, data) {
        if (err) {
          return cb(err) // Return error and exit
        }

        // Success
        cb(
          false, // null in case of no error
          data
        )
      },
      CONFIG["API_URN_ENQUIRY_PIPELINE_TABLE_DATA_FRANCHISE"], // api urn
      "get", // method
      params, // request-params
      args["auth"] // auth
    )
  },
  enquiryPipelineShowFranchise: function (cb, args) {
    // Construct params
    let params = args["params"]

    // http call
    Lib.Commons.httpHandler(
      // callback
      function (err, http_status, http_headers, data) {
        if (err) {
          return cb(err) // Return error and exit
        }

        // Success
        cb(
          false, // null in case of no error
          data
        )
      },
      CONFIG["API_URN_ENQUIRY_PIPELINE_SHOW_FRANCHISE"], // api urn
      "get", // method
      params, // request-params
      args["auth"] // auth
    )
  },
  enquiryPipelineDropdownFranchise: function (cb, args) {
    // Construct params
    let params = args["params"]

    // http call
    Lib.Commons.httpHandler(
      // callback
      function (err, http_status, http_headers, data) {
        if (err) {
          return cb(err) // Return error and exit
        }

        // Success
        cb(
          false, // null in case of no error
          data
        )
      },
      CONFIG["API_URN_ENQUIRY_PIPELINE_DROPDOWN_FRANCHISE"], // api urn
      "get", // method
      params, // request-params
      args["auth"] // auth
    )
  },
  enquiryPipelineStoreFranchise: function (cb, args) {
    // Construct params
    let params = args["params"]

    // http call
    Lib.Commons.httpHandler(
      // callback
      function (err, http_status, http_headers, data) {
        if (err) {
          return cb(err) // Return error and exit
        }

        // Success
        cb(
          false, // null in case of no error
          data
        )
      },
      CONFIG["API_URN_ENQUIRY_PIPELINE_STORE_FRANCHISE"], // api urn
      "post", // method
      params, // request-params
      args["auth"] // auth
    )
  },
  enquiryPipelineUpdateFranchise: function (cb, args) {
    // Construct params
    let params = args["params"]

    // http call
    Lib.Commons.httpHandler(
      // callback
      function (err, http_status, http_headers, data) {
        if (err) {
          return cb(err) // Return error and exit
        }

        // Success
        cb(
          false, // null in case of no error
          data
        )
      },
      CONFIG["API_URN_ENQUIRY_PIPELINE_UPDATE_FRANCHISE"], // api urn
      "post", // method
      params, // request-params
      args["auth"] // auth
    )
  },
  enquiryPipelineDestroyFranchise: function (cb, args) {
    // Construct params
    let params = args["params"]

    // http call
    Lib.Commons.httpHandler(
      // callback
      function (err, http_status, http_headers, data) {
        if (err) {
          return cb(err) // Return error and exit
        }

        // Success
        cb(
          false, // null in case of no error
          data
        )
      },
      CONFIG["API_URN_ENQUIRY_PIPELINE_DESTROY_FRANCHISE"], // api urn
      "post", // method
      params, // request-params
      args["auth"] // auth
    )
  },
  enquiryPipelineBranchDefaultUpdateFranchise: function (cb, args) {
    // Construct params
    let params = args["params"]

    // http call
    Lib.Commons.httpHandler(
      // callback
      function (err, http_status, http_headers, data) {
        if (err) {
          return cb(err) // Return error and exit
        }

        // Success
        cb(
          false, // null in case of no error
          data
        )
      },
      CONFIG["API_URN_ENQUIRY_PIPELINE_BRANCH_DEFAULT_UPDATE_FRANCHISE"], // api urn
      "post", // method
      params, // request-params
      args["auth"] // auth
    )
  },
  enquiryPipelineBranchAssignFranchise: function (cb, args) {
    // Construct params
    let params = args["params"]

    // http call
    Lib.Commons.httpHandler(
      // callback
      function (err, http_status, http_headers, data) {
        if (err) {
          return cb(err) // Return error and exit
        }

        // Success
        cb(
          false, // null in case of no error
          data
        )
      },
      CONFIG["API_URN_ENQUIRY_PIPELINE_BRANCH_ASSIGN_FRANCHISE"], // api urn
      "post", // method
      params, // request-params
      args["auth"] // auth
    )
  },
  enquiryPipelineBranchRemoveFranchise: function (cb, args) {
    // Construct params
    let params = args["params"]

    // http call
    Lib.Commons.httpHandler(
      // callback
      function (err, http_status, http_headers, data) {
        if (err) {
          return cb(err) // Return error and exit
        }

        // Success
        cb(
          false, // null in case of no error
          data
        )
      },
      CONFIG["API_URN_ENQUIRY_PIPELINE_BRANCH_REMOVE_FRANCHISE"], // api urn
      "post", // method
      params, // request-params
      args["auth"] // auth
    )
  },
  enquiryStageHistoryFranchise: function (cb, args) {
    // Construct params
    let params = args["params"]

    // http call
    Lib.Commons.httpHandler(
      // callback
      function (err, http_status, http_headers, data) {
        if (err) {
          return cb(err) // Return error and exit
        }

        // Success
        cb(
          false, // null in case of no error
          data
        )
      },
      CONFIG["API_URN_ENQUIRY_STAGE_HISTORY_FRANCHISE"], // api urn
      "get", // method
      params, // request-params
      args["auth"] // auth
    )
  },
  enquiryDropReasonTableDataFranchise: function (cb, args) {
    // Construct params
    let params = args["params"]

    // http call
    Lib.Commons.httpHandler(
      // callback
      function (err, http_status, http_headers, data) {
        if (err) {
          return cb(err) // Return error and exit
        }

        // Success
        cb(
          false, // null in case of no error
          data
        )
      },
      CONFIG["API_URN_ENQUIRY_DROP_REASON_TABLE_DATA_FRANCHISE"], // api urn
      "get", // method
      params, // request-params
      args["auth"] // auth
    )
  },
  enquiryDropReasonDropdownFranchise: function (cb, args) {
    // Construct params
    let params = args["params"]

    // http call
    Lib.Commons.httpHandler(
      // callback
      function (err, http_status, http_headers, data) {
        if (err) {
          return cb(err) // Return error and exit
        }

        // Success
        cb(
          false, // null in case of no error
          data
        )
      },
      CONFIG["API_URN_ENQUIRY_DROP_REASON_DROPDOWN_FRANCHISE"], // api urn
      "get", // method
      params, // request-params
      args["auth"] // auth
    )
  },
  enquiryDropReasonEditFranchise: function (cb, args) {
    // Construct params
    let params = args["params"]

    // http call
    Lib.Commons.httpHandler(
      // callback
      function (err, http_status, http_headers, data) {
        if (err) {
          return cb(err) // Return error and exit
        }

        // Success
        cb(
          false, // null in case of no error
          data
        )
      },
      CONFIG["API_URN_ENQUIRY_DROP_REASON_EDIT_FRANCHISE"], // api urn
      "get", // method
      params, // request-params
      args["auth"] // auth
    )
  },
  enquiryDropReasonStoreFranchise: function (cb, args) {
    // Construct params
    let params = args["params"]

    // http call
    Lib.Commons.httpHandler(
      // callback
      function (err, http_status, http_headers, data) {
        if (err) {
          return cb(err) // Return error and exit
        }

        // Success
        cb(
          false, // null in case of no error
          data
        )
      },
      CONFIG["API_URN_ENQUIRY_DROP_REASON_STORE_FRANCHISE"], // api urn
      "post", // method
      params, // request-params
      args["auth"] // auth
    )
  },
  enquiryDropReasonUpdateFranchise: function (cb, args) {
    // Construct params
    let params = args["params"]

    // http call
    Lib.Commons.httpHandler(
      // callback
      function (err, http_status, http_headers, data) {
        if (err) {
          return cb(err) // Return error and exit
        }

        // Success
        cb(
          false, // null in case of no error
          data
        )
      },
      CONFIG["API_URN_ENQUIRY_DROP_REASON_UPDATE_FRANCHISE"], // api urn
      "post", // method
      params, // request-params
      args["auth"] // auth
    )
  },
  enquiryDropReasonDestroyFranchise: function (cb, args) {
    // Construct params
    let params = args["params"]

    // http call
    Lib.Commons.httpHandler(
      // callback
      function (err, http_status, http_headers, data) {
        if (err) {
          return cb(err) // Return error and exit
        }

        // Success
        cb(
          false, // null in case of no error
          data
        )
      },
      CONFIG["API_URN_ENQUIRY_DROP_REASON_DESTROY_FRANCHISE"], // api urn
      "post", // method
      params, // request-params
      args["auth"] // auth
    )
  },
  enquiryPipelineTableDataAdmin: function (cb, args) {
    // Construct params
    let params = args["params"]

    // http call
    Lib.Commons.httpHandler(
      // callback
      function (err, http_status, http_headers, data) {
        if (err) {
          return cb(err) // Return error and exit
        }

        // Success
        cb(
          false, // null in case of no error
          data
        )
      },
      CONFIG["API_URN_ENQUIRY_PIPELINE_TABLE_DATA_ADMIN"], // api urn
      "get", // method
      params, // request-params
      args["auth"] // auth
    )
  },
  enquiryPipelineDropdownAdmin: function (cb, args) {
    // Construct params
    let params = args["params"]

    // http call
    Lib.Commons.httpHandler(
      // callback
      function (err, http_status, http_headers, data) {
        if (err) {
          return cb(err) // Return error and exit
        }

        // Success
        cb(
          false, // null in case of no error
          data
        )
      },
      CONFIG["API_URN_ENQUIRY_PIPELINE_DROPDOWN_ADMIN"], // api urn
      "get", // method
      params, // request-params
      args["auth"] // auth
    )
  },
  enquiryStageUpdateAdmin: function (cb, args) {
    // Construct params
    let params = args["params"]

    // http call
    Lib.Commons.httpHandler(
      // callback
      function (err, http_status, http_headers, data) {
        if (err) {
          return cb(err) // Return error and exit
        }

        // Success
        cb(
          false, // null in case of no error
          data
        )
      },
      CONFIG["API_URN_ENQUIRY_STAGE_UPDATE_ADMIN"], // api urn
      "post", // method
      params, // request-params
      args["auth"] // auth
    )
  },
  // params: { enquiry_id, counsellor_id ("" = Unassigned), serverType: "node" }
  enquiryCounsellorUpdateAdmin: function (cb, args) {
    // Construct params
    let params = args["params"]

    // http call
    Lib.Commons.httpHandler(
      // callback
      function (err, http_status, http_headers, data) {
        if (err) {
          return cb(err) // Return error and exit
        }

        // Success
        cb(
          false, // null in case of no error
          data
        )
      },
      CONFIG["API_URN_ENQUIRY_COUNSELLOR_UPDATE_ADMIN"], // api urn
      "post", // method
      params, // request-params
      args["auth"] // auth
    )
  },
  enquiryStageHistoryAdmin: function (cb, args) {
    // Construct params
    let params = args["params"]

    // http call
    Lib.Commons.httpHandler(
      // callback
      function (err, http_status, http_headers, data) {
        if (err) {
          return cb(err) // Return error and exit
        }

        // Success
        cb(
          false, // null in case of no error
          data
        )
      },
      CONFIG["API_URN_ENQUIRY_STAGE_HISTORY_ADMIN"], // api urn
      "get", // method
      params, // request-params
      args["auth"] // auth
    )
  },
  enquiryDropReasonDropdownAdmin: function (cb, args) {
    // Construct params
    let params = args["params"]

    // http call
    Lib.Commons.httpHandler(
      // callback
      function (err, http_status, http_headers, data) {
        if (err) {
          return cb(err) // Return error and exit
        }

        // Success
        cb(
          false, // null in case of no error
          data
        )
      },
      CONFIG["API_URN_ENQUIRY_DROP_REASON_DROPDOWN_ADMIN"], // api urn
      "get", // method
      params, // request-params
      args["auth"] // auth
    )
  },
  enquiryDropReasonTableDataAdmin: function (cb, args) {
    // Construct params
    let params = args["params"]

    // http call
    Lib.Commons.httpHandler(
      // callback
      function (err, http_status, http_headers, data) {
        if (err) {
          return cb(err) // Return error and exit
        }

        // Success
        cb(
          false, // null in case of no error
          data
        )
      },
      CONFIG["API_URN_ENQUIRY_DROP_REASON_TABLE_DATA_ADMIN"], // api urn
      "get", // method
      params, // request-params
      args["auth"] // auth
    )
  },
  enquiryFollowupTableDataAdmin: function (cb, args) {
    // Construct params
    let params = args["params"]

    // http call
    Lib.Commons.httpHandler(
      // callback
      function (err, http_status, http_headers, data) {
        if (err) {
          return cb(err) // Return error and exit
        }

        // Success
        cb(
          false, // null in case of no error
          data
        )
      },
      CONFIG["API_URN_ENQUIRY_FOLLOWUP_TABLE_DATA_ADMIN"], // api urn
      "get", // method
      params, // request-params
      args["auth"] // auth
    )
  },
  enquiryFollowupListAdmin: function (cb, args) {
    // Construct params
    let params = args["params"]

    // http call
    Lib.Commons.httpHandler(
      // callback
      function (err, http_status, http_headers, data) {
        if (err) {
          return cb(err) // Return error and exit
        }

        // Success
        cb(
          false, // null in case of no error
          data
        )
      },
      CONFIG["API_URN_ENQUIRY_FOLLOWUP_LIST_ADMIN"], // api urn
      "get", // method
      params, // request-params
      args["auth"] // auth
    )
  },
  enquiryFollowupStoreAdmin: function (cb, args) {
    // Construct params
    let params = args["params"]

    // http call
    Lib.Commons.httpHandler(
      // callback
      function (err, http_status, http_headers, data) {
        if (err) {
          return cb(err) // Return error and exit
        }

        // Success
        cb(
          false, // null in case of no error
          data
        )
      },
      CONFIG["API_URN_ENQUIRY_FOLLOWUP_STORE_ADMIN"], // api urn
      "post", // method
      params, // request-params
      args["auth"] // auth
    )
  },
  enquiryFollowupDoneAdmin: function (cb, args) {
    // Construct params
    let params = args["params"]

    // http call
    Lib.Commons.httpHandler(
      // callback
      function (err, http_status, http_headers, data) {
        if (err) {
          return cb(err) // Return error and exit
        }

        // Success
        cb(
          false, // null in case of no error
          data
        )
      },
      CONFIG["API_URN_ENQUIRY_FOLLOWUP_DONE_ADMIN"], // api urn
      "post", // method
      params, // request-params
      args["auth"] // auth
    )
  },
  enquiryFollowupCancelAdmin: function (cb, args) {
    // Construct params
    let params = args["params"]

    // http call
    Lib.Commons.httpHandler(
      // callback
      function (err, http_status, http_headers, data) {
        if (err) {
          return cb(err) // Return error and exit
        }

        // Success
        cb(
          false, // null in case of no error
          data
        )
      },
      CONFIG["API_URN_ENQUIRY_FOLLOWUP_CANCEL_ADMIN"], // api urn
      "post", // method
      params, // request-params
      args["auth"] // auth
    )
  },
  enquiryFollowupRescheduleAdmin: function (cb, args) {
    // Construct params
    let params = args["params"]

    // http call
    Lib.Commons.httpHandler(
      // callback
      function (err, http_status, http_headers, data) {
        if (err) {
          return cb(err) // Return error and exit
        }

        // Success
        cb(
          false, // null in case of no error
          data
        )
      },
      CONFIG["API_URN_ENQUIRY_FOLLOWUP_RESCHEDULE_ADMIN"], // api urn
      "post", // method
      params, // request-params
      args["auth"] // auth
    )
  },
  enquiryFollowupAssigneeDropdownAdmin: function (cb, args) {
    // Construct params
    let params = args["params"]

    // http call
    Lib.Commons.httpHandler(
      // callback
      function (err, http_status, http_headers, data) {
        if (err) {
          return cb(err) // Return error and exit
        }

        // Success
        cb(
          false, // null in case of no error
          data
        )
      },
      CONFIG["API_URN_ENQUIRY_FOLLOWUP_ASSIGNEE_DROPDOWN_ADMIN"], // api urn
      "get", // method
      params, // request-params
      args["auth"] // auth
    )
  },
  enquiryFollowupTypeDropdownAdmin: function (cb, args) {
    // Construct params
    let params = args["params"]

    // http call
    Lib.Commons.httpHandler(
      // callback
      function (err, http_status, http_headers, data) {
        if (err) {
          return cb(err) // Return error and exit
        }

        // Success
        cb(
          false, // null in case of no error
          data
        )
      },
      CONFIG["API_URN_ENQUIRY_FOLLOWUP_TYPE_DROPDOWN_ADMIN"], // api urn
      "get", // method
      params, // request-params
      args["auth"] // auth
    )
  },
  enquiryFollowupTableDataFranchise: function (cb, args) {
    // Construct params
    let params = args["params"]

    // http call
    Lib.Commons.httpHandler(
      // callback
      function (err, http_status, http_headers, data) {
        if (err) {
          return cb(err) // Return error and exit
        }

        // Success
        cb(
          false, // null in case of no error
          data
        )
      },
      CONFIG["API_URN_ENQUIRY_FOLLOWUP_TABLE_DATA_FRANCHISE"], // api urn
      "get", // method
      params, // request-params
      args["auth"] // auth
    )
  },
  enquiryFollowupListFranchise: function (cb, args) {
    // Construct params
    let params = args["params"]

    // http call
    Lib.Commons.httpHandler(
      // callback
      function (err, http_status, http_headers, data) {
        if (err) {
          return cb(err) // Return error and exit
        }

        // Success
        cb(
          false, // null in case of no error
          data
        )
      },
      CONFIG["API_URN_ENQUIRY_FOLLOWUP_LIST_FRANCHISE"], // api urn
      "get", // method
      params, // request-params
      args["auth"] // auth
    )
  },
  enquiryVisibilitySettingEditFranchise: function (cb, args) {
    // Construct params
    let params = args["params"]

    // http call
    Lib.Commons.httpHandler(
      // callback
      function (err, http_status, http_headers, data) {
        if (err) {
          return cb(err) // Return error and exit
        }

        // Success
        cb(
          false, // null in case of no error
          data
        )
      },
      CONFIG["API_URN_ENQUIRY_VISIBILITY_SETTING_EDIT_FRANCHISE"], // api urn
      "get", // method
      params, // request-params
      args["auth"] // auth
    )
  },
  enquiryVisibilitySettingStoreFranchise: function (cb, args) {
    // Construct params
    let params = args["params"]

    // http call
    Lib.Commons.httpHandler(
      // callback
      function (err, http_status, http_headers, data) {
        if (err) {
          return cb(err) // Return error and exit
        }

        // Success
        cb(
          false, // null in case of no error
          data
        )
      },
      CONFIG["API_URN_ENQUIRY_VISIBILITY_SETTING_STORE_FRANCHISE"], // api urn
      "post", // method
      params, // request-params
      args["auth"] // auth
    )
  },
  enquiryFollowupAssigneeDropdownFranchise: function (cb, args) {
    // Construct params
    let params = args["params"]

    // http call
    Lib.Commons.httpHandler(
      // callback
      function (err, http_status, http_headers, data) {
        if (err) {
          return cb(err) // Return error and exit
        }

        // Success
        cb(
          false, // null in case of no error
          data
        )
      },
      CONFIG["API_URN_ENQUIRY_FOLLOWUP_ASSIGNEE_DROPDOWN_FRANCHISE"], // api urn
      "get", // method
      params, // request-params
      args["auth"] // auth
    )
  },
  enquiryFollowupTypeDropdownFranchise: function (cb, args) {
    // Construct params
    let params = args["params"]

    // http call
    Lib.Commons.httpHandler(
      // callback
      function (err, http_status, http_headers, data) {
        if (err) {
          return cb(err) // Return error and exit
        }

        // Success
        cb(
          false, // null in case of no error
          data
        )
      },
      CONFIG["API_URN_ENQUIRY_FOLLOWUP_TYPE_DROPDOWN_FRANCHISE"], // api urn
      "get", // method
      params, // request-params
      args["auth"] // auth
    )
  },
  enquiryStageUpdateFranchise: function (cb, args) {
    // Construct params
    let params = args["params"]

    // http call
    Lib.Commons.httpHandler(
      // callback
      function (err, http_status, http_headers, data) {
        if (err) {
          return cb(err) // Return error and exit
        }

        // Success
        cb(
          false, // null in case of no error
          data
        )
      },
      CONFIG["API_URN_ENQUIRY_STAGE_UPDATE_FRANCHISE"], // api urn
      "post", // method
      params, // request-params
      args["auth"] // auth
    )
  },
  enquiryFollowupStoreFranchise: function (cb, args) {
    // Construct params
    let params = args["params"]

    // http call
    Lib.Commons.httpHandler(
      // callback
      function (err, http_status, http_headers, data) {
        if (err) {
          return cb(err) // Return error and exit
        }

        // Success
        cb(
          false, // null in case of no error
          data
        )
      },
      CONFIG["API_URN_ENQUIRY_FOLLOWUP_STORE_FRANCHISE"], // api urn
      "post", // method
      params, // request-params
      args["auth"] // auth
    )
  },
  enquiryFollowupDoneFranchise: function (cb, args) {
    // Construct params
    let params = args["params"]

    // http call
    Lib.Commons.httpHandler(
      // callback
      function (err, http_status, http_headers, data) {
        if (err) {
          return cb(err) // Return error and exit
        }

        // Success
        cb(
          false, // null in case of no error
          data
        )
      },
      CONFIG["API_URN_ENQUIRY_FOLLOWUP_DONE_FRANCHISE"], // api urn
      "post", // method
      params, // request-params
      args["auth"] // auth
    )
  },
  enquiryFollowupCancelFranchise: function (cb, args) {
    // Construct params
    let params = args["params"]

    // http call
    Lib.Commons.httpHandler(
      // callback
      function (err, http_status, http_headers, data) {
        if (err) {
          return cb(err) // Return error and exit
        }

        // Success
        cb(
          false, // null in case of no error
          data
        )
      },
      CONFIG["API_URN_ENQUIRY_FOLLOWUP_CANCEL_FRANCHISE"], // api urn
      "post", // method
      params, // request-params
      args["auth"] // auth
    )
  },
  enquiryFollowupRescheduleFranchise: function (cb, args) {
    // Construct params
    let params = args["params"]

    // http call
    Lib.Commons.httpHandler(
      // callback
      function (err, http_status, http_headers, data) {
        if (err) {
          return cb(err) // Return error and exit
        }

        // Success
        cb(
          false, // null in case of no error
          data
        )
      },
      CONFIG["API_URN_ENQUIRY_FOLLOWUP_RESCHEDULE_FRANCHISE"], // api urn
      "post", // method
      params, // request-params
      args["auth"] // auth
    )
  },

  // GET enquiry-kanban-list - the school Kanban board: each stage's first enquiries
  // (data), every stage's count (stage_count) and the cards per column used (per_page).
  // Not cached: the board must show other people's moves on every open, and a cached
  // GET is never called back with the fresh answer. "Show more" uses getEnquiryListAdmin.
  getEnquiryKanbanListAdmin: function (cb, args) {
    // Construct params
    let params = args["params"]

    // http call
    Lib.Commons.httpHandler(
      // callback
      function (err, http_status, http_headers, data) {
        if (err) {
          return cb(err) // Return error and exit
        }

        // Success
        cb(
          false, // null in case of no error
          data
        )
      },
      CONFIG["API_URN_ENQUIRY_KANBAN_LIST_ADMIN"], // api urn
      "get", // method
      params, // request-params
      args["auth"], // auth
      true // noCache
    )
  },

  // GET franchise/enquiry-kanban-list - the franchise Kanban board, with the same response
  // and the same reason for noCache as getEnquiryKanbanListAdmin. "Show more" uses
  // Franchise.FranchiseGetStudentEnquiryTable.
  getEnquiryKanbanListFranchise: function (cb, args) {
    // Construct params
    let params = args["params"]

    // http call
    Lib.Commons.httpHandler(
      // callback
      function (err, http_status, http_headers, data) {
        if (err) {
          return cb(err) // Return error and exit
        }

        // Success
        cb(
          false, // null in case of no error
          data
        )
      },
      CONFIG["API_URN_ENQUIRY_KANBAN_LIST_FRANCHISE"], // api urn
      "get", // method
      params, // request-params
      args["auth"], // auth
      true // noCache
    )
  },

  // POST enquiry-followup-log - logs a pending follow-up (id) or a contact nobody planned
  // (enquiry_id): outcome, spoke_to, close_note, followup_type_id, an optional stage move
  // (pipeline_stage_id, dropped_reason_id) and the next follow-up (next_scheduled_at,
  // next_followup_type_id, next_assigned_to). Send none of the next_* params when nothing
  // is scheduled. data: { id: the next follow-up's id or '', followup_id }.
  enquiryFollowupLogAdmin: function (cb, args) {
    // Construct params
    let params = args["params"]

    // http call
    Lib.Commons.httpHandler(
      // callback
      function (err, http_status, http_headers, data) {
        if (err) {
          return cb(err) // Return error and exit
        }

        // Success
        cb(
          false, // null in case of no error
          data
        )
      },
      CONFIG["API_URN_ENQUIRY_FOLLOWUP_LOG_ADMIN"], // api urn
      "post", // method
      params, // request-params
      args["auth"] // auth
    )
  },

  // POST franchise/enquiry-followup-log - the same log on the enquiries the franchise still
  // holds back. data also carries is_branch_visible (true when the log handed it over).
  enquiryFollowupLogFranchise: function (cb, args) {
    // Construct params
    let params = args["params"]

    // http call
    Lib.Commons.httpHandler(
      // callback
      function (err, http_status, http_headers, data) {
        if (err) {
          return cb(err) // Return error and exit
        }

        // Success
        cb(
          false, // null in case of no error
          data
        )
      },
      CONFIG["API_URN_ENQUIRY_FOLLOWUP_LOG_FRANCHISE"], // api urn
      "post", // method
      params, // request-params
      args["auth"] // auth
    )
  },

  // GET enquiry-counsellor-team-list - the branch's counsellor teams (school admin only):
  // [{ id, name, pipeline_id ("" = every other pipeline), pipeline_name, pipeline_in_branch,
  // assign_mode ("lead" | "auto"), lead_id, lead_name, lead_active, members: [{ id, name,
  // active }] }]; "0" in an active flag = no longer active staff. params: { serverType: "node" }.
  // Not cached: the GET cache key holds no user, and another admin's edit must show on the
  // next open (only this browser's own writes clear the cache).
  enquiryCounsellorTeamListAdmin: function (cb, args) {
    // Construct params
    let params = args["params"]

    // http call
    Lib.Commons.httpHandler(
      // callback
      function (err, http_status, http_headers, data) {
        if (err) {
          return cb(err) // Return error and exit
        }

        // Success
        cb(
          false, // null in case of no error
          data
        )
      },
      CONFIG["API_URN_ENQUIRY_COUNSELLOR_TEAM_LIST_ADMIN"], // api urn
      "get", // method
      params, // request-params
      args["auth"], // auth
      true // noCache
    )
  },

  // POST enquiry-counsellor-team-store - params: { name, pipeline_id ("" = every other
  // pipeline), assign_mode ("lead" | "auto"), member_ids (JSON array of users.id), lead_id,
  // serverType: "node" }. data: { id }. Refusals come back as status "failed" with a message.
  enquiryCounsellorTeamStoreAdmin: function (cb, args) {
    // Construct params
    let params = args["params"]

    // http call
    Lib.Commons.httpHandler(
      // callback
      function (err, http_status, http_headers, data) {
        if (err) {
          return cb(err) // Return error and exit
        }

        // Success
        cb(
          false, // null in case of no error
          data
        )
      },
      CONFIG["API_URN_ENQUIRY_COUNSELLOR_TEAM_STORE_ADMIN"], // api urn
      "post", // method
      params, // request-params
      args["auth"] // auth
    )
  },

  // POST enquiry-counsellor-team-update - params: { id } plus the store's params. Always
  // send pipeline_id ("" = every other pipeline): the server refuses an update without it.
  enquiryCounsellorTeamUpdateAdmin: function (cb, args) {
    // Construct params
    let params = args["params"]

    // http call
    Lib.Commons.httpHandler(
      // callback
      function (err, http_status, http_headers, data) {
        if (err) {
          return cb(err) // Return error and exit
        }

        // Success
        cb(
          false, // null in case of no error
          data
        )
      },
      CONFIG["API_URN_ENQUIRY_COUNSELLOR_TEAM_UPDATE_ADMIN"], // api urn
      "post", // method
      params, // request-params
      args["auth"] // auth
    )
  },

  // POST enquiry-counsellor-team-destroy - params: { id, serverType: "node" }. Enquiries
  // keep their counsellors; the team's members are in no team afterwards.
  enquiryCounsellorTeamDestroyAdmin: function (cb, args) {
    // Construct params
    let params = args["params"]

    // http call
    Lib.Commons.httpHandler(
      // callback
      function (err, http_status, http_headers, data) {
        if (err) {
          return cb(err) // Return error and exit
        }

        // Success
        cb(
          false, // null in case of no error
          data
        )
      },
      CONFIG["API_URN_ENQUIRY_COUNSELLOR_TEAM_DESTROY_ADMIN"], // api urn
      "post", // method
      params, // request-params
      args["auth"] // auth
    )
  },

  // GET enquiry-counsellor-dropdown - whom enquiryCounsellorUpdateAdmin would accept from
  // this school login for one enquiry. params: { enquiry_id, serverType: "node" }. data:
  // { mode ("admin" | "lead" | "self" | "none"), can_clear, options: [{ value, label,
  // user_type }] }. Not cached, for the same reasons as enquiryCounsellorTeamListAdmin: the
  // answer depends on the login and on who holds the enquiry now.
  enquiryCounsellorDropdownAdmin: function (cb, args) {
    // Construct params
    let params = args["params"]

    // http call
    Lib.Commons.httpHandler(
      // callback
      function (err, http_status, http_headers, data) {
        if (err) {
          return cb(err) // Return error and exit
        }

        // Success
        cb(
          false, // null in case of no error
          data
        )
      },
      CONFIG["API_URN_ENQUIRY_COUNSELLOR_DROPDOWN_ADMIN"], // api urn
      "get", // method
      params, // request-params
      args["auth"], // auth
      true // noCache
    )
  },

  // GET guest-enquiry-form-config (guest) - what a branch's public enquiry form asks for besides
  // the details. params: { school_id, serverType: "node" }. data: { school_id, otp_channels
  // (["sms", "email"]; [] = no code), terms_enabled ("1" | "0"), terms ({ terms_id, version_no,
  // terms_type ("1" text | "2" PDF), content, file_url, file_name, file_size } or null),
  // picture_url (the photo behind the form, "" = the school's colour), welcome_text ("" = the
  // app's default line) }. content is HTML as the school typed it: show it only in a sandboxed
  // iframe; welcome_text is plain text. Not cached: a parent must accept the terms the branch
  // uses now.
  guestEnquiryFormConfig: function (cb, args) {
    // Construct params
    let params = args["params"]

    // http call
    Lib.Commons.httpHandler(
      // callback
      function (err, http_status, http_headers, data) {
        if (err) {
          return cb(err) // Return error and exit
        }

        // Success
        cb(
          false, // null in case of no error
          data
        )
      },
      CONFIG["API_URN_GUEST_ENQUIRY_FORM_CONFIG"], // api urn
      "get", // method
      params, // request-params
      args["auth"], // auth
      true // noCache
    )
  },

  // POST guest-enquiry-store (guest) - saves the enquiry; it never sends a code. params: {
  // school_id, type, student_name, father_mobile, terms_id (while the terms are on), the form's
  // other fields, serverType: "node" }. data: { enquiry_id, enquiry_form_no, verification_status
  // ("unverified" | "" = no code asked), otp_channels ([{ channel, contact (masked) }]) }. A
  // "failed" response can carry data.terms (the current terms, when they were not accepted or
  // have changed) or data.field (the answer refused).
  guestEnquiryStore: function (cb, args) {
    // Construct params
    let params = args["params"]

    // http call
    Lib.Commons.httpHandler(
      // callback
      function (err, http_status, http_headers, data) {
        if (err) {
          return cb(err) // Return error and exit
        }

        // Success
        cb(
          false, // null in case of no error
          data
        )
      },
      CONFIG["API_URN_GUEST_ENQUIRY_STORE"], // api urn
      "post", // method
      params, // request-params
      args["auth"] // auth
    )
  },

  // POST guest-enquiry-otp-send (guest, the session that saved the enquiry) - sends a new code,
  // which replaces the last. params: { enquiry_id, channel ("sms" | "email"), serverType: "node" }.
  // data: { verification_status, channel, contact, expires_in, retry_after (seconds) }, or only
  // verification_status when it is verified already. A "failed" response can carry data.reason
  // ("wait" with data.retry_after, "no_more_sends", "daily_limit", "not_sent").
  guestEnquiryOtpSend: function (cb, args) {
    // Construct params
    let params = args["params"]

    // http call
    Lib.Commons.httpHandler(
      // callback
      function (err, http_status, http_headers, data) {
        if (err) {
          return cb(err) // Return error and exit
        }

        // Success
        cb(
          false, // null in case of no error
          data
        )
      },
      CONFIG["API_URN_GUEST_ENQUIRY_OTP_SEND"], // api urn
      "post", // method
      params, // request-params
      args["auth"] // auth
    )
  },

  // POST guest-enquiry-otp-verify (guest, the session that saved the enquiry). params: {
  // enquiry_id, otp, serverType: "node" }. data: { verification_status: "verified" }. A "failed"
  // response can carry data.reason ("wrong_code", "code_expired", "too_many_attempts", "no_code").
  guestEnquiryOtpVerify: function (cb, args) {
    // Construct params
    let params = args["params"]

    // http call
    Lib.Commons.httpHandler(
      // callback
      function (err, http_status, http_headers, data) {
        if (err) {
          return cb(err) // Return error and exit
        }

        // Success
        cb(
          false, // null in case of no error
          data
        )
      },
      CONFIG["API_URN_GUEST_ENQUIRY_OTP_VERIFY"], // api urn
      "post", // method
      params, // request-params
      args["auth"] // auth
    )
  },

  // GET enquiry-guest-setting-show (school admin only) - the branch's guest form settings.
  // params: { serverType: "node" }. data: { otp_mode ("0" off | "1" SMS | "2" email | "3" both),
  // sms_available (boolean), terms_enabled ("1" | "0"), terms (as in guestEnquiryFormConfig, plus
  // saved_at) or null, picture_url, welcome_text }. Not cached: the GET cache key holds no user or
  // branch.
  enquiryGuestSettingShowAdmin: function (cb, args) {
    // Construct params
    let params = args["params"]

    // http call
    Lib.Commons.httpHandler(
      // callback
      function (err, http_status, http_headers, data) {
        if (err) {
          return cb(err) // Return error and exit
        }

        // Success
        cb(
          false, // null in case of no error
          data
        )
      },
      CONFIG["API_URN_ENQUIRY_GUEST_SETTING_SHOW_ADMIN"], // api urn
      "get", // method
      params, // request-params
      args["auth"], // auth
      true // noCache
    )
  },

  // POST enquiry-guest-setting-update (school admin only). params: { otp_mode, terms_enabled,
  // serverType: "node" }, and for new terms { terms_type: "1", terms_content } or { terms_type:
  // "2", terms_file (File) }. Without a file, "2" keeps the saved PDF. For the look: welcome_text
  // (at most 120 characters, "" = the default line), and picture_file (File, a JPG or PNG of at
  // most 5 MB) or picture_remove: "1"; what is not sent stays as it is. data: the settings as
  // saved. Refusals come back as status "failed" with a message.
  enquiryGuestSettingUpdateAdmin: function (cb, args) {
    // Construct params
    let params = args["params"]

    // http call
    Lib.Commons.httpHandler(
      // callback
      function (err, http_status, http_headers, data) {
        if (err) {
          return cb(err) // Return error and exit
        }

        // Success
        cb(
          false, // null in case of no error
          data
        )
      },
      CONFIG["API_URN_ENQUIRY_GUEST_SETTING_UPDATE_ADMIN"], // api urn
      "post", // method
      params, // request-params
      args["auth"] // auth
    )
  },

  // GET enquiry-guest-terms-show (school admin, school staff) - the version of the terms accepted
  // on an enquiry. params: { id (the enquiry), serverType: "node" }. data: the terms as in
  // guestEnquiryFormConfig, plus terms_accepted_at; [] when none were accepted. Not cached, for
  // the same reason as enquiryGuestSettingShowAdmin.
  enquiryGuestTermsShowAdmin: function (cb, args) {
    // Construct params
    let params = args["params"]

    // http call
    Lib.Commons.httpHandler(
      // callback
      function (err, http_status, http_headers, data) {
        if (err) {
          return cb(err) // Return error and exit
        }

        // Success
        cb(
          false, // null in case of no error
          data
        )
      },
      CONFIG["API_URN_ENQUIRY_GUEST_TERMS_SHOW_ADMIN"], // api urn
      "get", // method
      params, // request-params
      args["auth"], // auth
      true // noCache
    )
  },

  // GET franchise/enquiry-guest-terms-show (franchise owner, franchise staff) - the same, for an
  // enquiry of one of their branches.
  enquiryGuestTermsShowFranchise: function (cb, args) {
    // Construct params
    let params = args["params"]

    // http call
    Lib.Commons.httpHandler(
      // callback
      function (err, http_status, http_headers, data) {
        if (err) {
          return cb(err) // Return error and exit
        }

        // Success
        cb(
          false, // null in case of no error
          data
        )
      },
      CONFIG["API_URN_ENQUIRY_GUEST_TERMS_SHOW_FRANCHISE"], // api urn
      "get", // method
      params, // request-params
      args["auth"], // auth
      true // noCache
    )
  },
}
