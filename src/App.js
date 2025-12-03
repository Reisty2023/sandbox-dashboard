import "./STYLES/main.css";
import { Routes } from "./Routes";
import ScrollToTop from "./ScrollToTop";
import { SnackbarProvider } from "notistack";
import { Provider } from "react-redux";
import { persistor, store } from "./store/store";
import { PersistGate } from "redux-persist/integration/react";
import ErrorAlert from "./WebApp/Common/ErrorAlert";
import SuccessAlert from "./WebApp/Common/SuccessAlert";
import { NetworkStatusIndicator } from "./Utility/NetworkStatusIndicator";
import { HelmetProvider } from "react-helmet-async";
import { SnackbarUtilsConfigurator } from "./Utility/SnacbarUtils";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { Suspense } from "react";
import { Box } from "@mui/material";
import "./glow.scss"
import { DndProvider } from "react-dnd";
import { TouchBackend } from "react-dnd-touch-backend";
import { HTML5Backend } from "react-dnd-html5-backend";

function App() {
  const helmetContext = {};

  const queryClient = new QueryClient()



  const isTouchDevice = () => {
    return "ontouchstart" in window || navigator.maxTouchPoints > 0;
  };

  const touchBackendOptions = { enableMouseEvents: true };

  return (
    <>
    <QueryClientProvider client={queryClient}>
      <NetworkStatusIndicator />
      <Provider store={store}>
        <PersistGate loading={null} persistor={persistor}>
          <SnackbarProvider
            anchorOrigin={{
              vertical: "top",
              horizontal: "right",
            }}
            Components={{ error: ErrorAlert, success: SuccessAlert }}
            maxSnack={3}
          >
             <SnackbarUtilsConfigurator />
            <ScrollToTop />
             
            <HelmetProvider context={helmetContext}>
             <Suspense fallback={<SuspenseLoader/>}>
             <DndProvider
                backend={
                  isTouchDevice()
                    ?TouchBackend
                    : HTML5Backend
                }
              >
                <Routes />
                </DndProvider>
           </Suspense>
            </HelmetProvider>
          </SnackbarProvider>
        </PersistGate>
      </Provider>
      </QueryClientProvider>
    </>
  );
}

export default App;


const SuspenseLoader = ( ) =>{
  return(
    <Box sx={{height:'100vh', bgcolor:'#000', display:'flex', flexDirection:'column', justifyContent:'center', alignItems:'center'}}>


<p className="glowing-text" style={{color:'#fff', fontSize:'40px', fontWeight:200}}>R E I S T Y</p>
    </Box>
  )
}
