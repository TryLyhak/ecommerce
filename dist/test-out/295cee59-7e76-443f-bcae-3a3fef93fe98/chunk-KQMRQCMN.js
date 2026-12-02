import {
  HttpErrorResponse,
  init_http
} from "./chunk-YM5LHGCA.js";
import {
  __esm
} from "./chunk-FWMZPJRE.js";

// src/app/utils/api-error.ts
function apiErrorMessages(error) {
  if (error instanceof HttpErrorResponse) {
    if (error.status === 0) {
      return ["Cannot reach the server. Please try again later."];
    }
    if (error.status === 404) {
      return ["We could not find that. It may have been removed."];
    }
    const errors = error.error?.errors;
    if (errors && typeof errors === "object") {
      const all = Object.values(errors).flat();
      if (all.length > 0) {
        return all;
      }
    }
    if (error.error?.message) {
      return [error.error.message];
    }
    return ["Something went wrong. Please try again."];
  }
  if (error instanceof Error) {
    return [error.message];
  }
  return ["Something went wrong. Please try again."];
}
function apiErrorMessage(error) {
  return apiErrorMessages(error).join(" ");
}
var init_api_error = __esm({
  "src/app/utils/api-error.ts"() {
    "use strict";
    init_http();
  }
});

export {
  apiErrorMessages,
  apiErrorMessage,
  init_api_error
};
//# sourceMappingURL=chunk-KQMRQCMN.js.map
