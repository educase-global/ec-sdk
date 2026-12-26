// Info: Contains Core Functions Related to AI Text (writing or rewording a staff member's message with AI)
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
	return AiText;
};

//////////////////////////// Module-Loader END /////////////////////////////////

// The list of AI modules says what is switched on for the signed-in person and how many
// suggestions they have left today, and a switch can change at any time. noCache is therefore
// forced on, as in support-desk: the SDK's 5-minute GET cache is not keyed by user and survives
// reloads, which would show one login's list to the next one on the same browser.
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

// Writes go out as multipart POSTs, like every other write in the SDK. Leave out a param that
// has no value: undefined and null are sent as the texts "undefined" and "null".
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
const AiText = {
	// GET ai-modules - Every module with AI suggestions: whether it is on for the signed-in person, and how many suggestions they have left today.
	getAiModules: function (cb, args) {
		makeRequest(cb, args, "API_URN_AI_TEXT_MODULE_LIST");
	},

	// POST enhance-text - Ask for a full message from a request or points, or a better wording of a finished one; can take up to 25 seconds (params: text_type "title"|"description", context, text, max_length?).
	enhanceText: function (cb, args) {
		makeWrite(cb, args, "API_URN_AI_TEXT_ENHANCE");
	},

	// POST enhance-text-change - Change a message that enhanceText returned; as slow as enhanceText, and not a new message (params: first_request_id, change "longer"|"shorter"|"again"|a tone code from getAiModules, context, text, tone?, max_length?).
	// first_request_id is always the request_id of enhanceText. For "again", text is what the person first sent and tone the one they last chose; otherwise text is the message on screen.
	changeText: function (cb, args) {
		makeWrite(cb, args, "API_URN_AI_TEXT_ENHANCE_CHANGE");
	},

	// POST enhance-text-outcome - Record what the person did with a suggestion (params: request_id of enhanceText or changeText, whichever returned the text, outcome "used"|"not_used", reason? "wrong_meaning"|"wrong_tone"|"other").
	enhanceTextOutcome: function (cb, args) {
		makeWrite(cb, args, "API_URN_AI_TEXT_ENHANCE_OUTCOME");
	},
};
///////////////////////////Public Functions ENDS////////////////////////////////
