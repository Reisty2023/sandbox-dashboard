import SnackbarUtils from "./SnacbarUtils";


export const handleAxiosGlobalError = (error) => {
    // ✅ Skip if already handled by token refresh logic
    if (error?.config?._retry) return Promise.reject(error);

    const status = error.response?.status;

    if (error.code === 'ERR_NETWORK') {
        SnackbarUtils.error("We couldn't connect. Please check your internet and try again.");
    } 
    else if (status >= 500) {
        SnackbarUtils.error("Something went wrong on our end. Please try again in a few minutes.");
    } 
    else if (status === 404) {
        SnackbarUtils.error("The page or item you are looking for doesn't exist.");
    } 
    else if (status === 405) {
        SnackbarUtils.error("This action isn't allowed. Please contact support if you need help.");
    } 
    else if (status === 403) {
         console.warn("403 Forbidden error suppressed:", error.config?.url);
    } 
    else if (status === 400) {
        SnackbarUtils.error("There was a problem with your request. Please check and try again.");
    } 
    else {
        SnackbarUtils.error("Something went wrong. Please try again or contact support.");
    }

    return Promise.reject(error);
};
