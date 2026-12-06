import {
  HttpErrorResponse
} from "./chunk-JYSCMXH2.js";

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

export {
  apiErrorMessages,
  apiErrorMessage
};
//# sourceMappingURL=chunk-5PGENASA.js.map
