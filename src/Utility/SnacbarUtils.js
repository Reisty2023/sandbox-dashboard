// src/utils/SnackbarUtils.js
import { useSnackbar } from 'notistack';

let useSnackbarRef;

// ✅ This component must be mounted inside <SnackbarProvider>
export const SnackbarUtilsConfigurator = () => {
    useSnackbarRef = useSnackbar();
    return null;
};

// ✅ You export functions to trigger snackbars globally
const SnackbarUtils = {
    success(msg) {
        useSnackbarRef.enqueueSnackbar(msg, { variant: 'success' });
    },
    warning(msg) {
        useSnackbarRef.enqueueSnackbar(msg, { variant: 'warning' });
    },
    info(msg) {
        useSnackbarRef.enqueueSnackbar(msg, { variant: 'info' });
    },
    error(msg) {
        useSnackbarRef.enqueueSnackbar(msg, { variant: 'error' });
    }
};

export default SnackbarUtils;
