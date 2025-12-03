import React, { lazy, Suspense,  } from "react";
import { useRoutes } from "react-router-dom";
import { motion } from "framer-motion";

import ProtectedRoute from "./ProtectedRoute";
import { PATHS } from "./route.path";

// Eagerly loaded small or critical components
import Waitlist from "../Website";
import Login from "../Website/Pages/Auth/Login";
import Register from "../Website/Pages/Auth/Register";
import Pricing from "../Website/Pages/Pricing";
import GetStarted from "../Website/Pages/GetStarted";
import ResetPassword from "../Website/Pages/Auth/ResetPassword";
import CreatePassword from "../WebApp/Components/Account/CreatePassword";
import CustomerSupport from "../Website/Component/Support/CustomerSupport";
import Faq from "../Website/Component/Support/Faq";
import Tutorial from "../Website/Component/Support/Tutorial";
import PrivacyPolicy from "../Website/Component/Footer/PrivacyPolicy";
import NotFound from "../WebApp/Pages/Screens/NotFound";

// Lazy loaded pages and components
const Dashboard = lazy(() => import("../WebApp/Pages/Screens/Dashboard"));
const SelectRestaurant = lazy(() => import("../WebApp/Pages/Screens/SelectRestaurant"));
const Reservations = lazy(() => import("../WebApp/Pages/Screens/Reservations"));

const SharedLayout = lazy(() => import("../WebApp/Layout/SharedLayout"));
const RestaurantProfile = lazy(() => import("../WebApp/Pages/Outlets/RestaurantProfile"));
const Account = lazy(() => import("../WebApp/Pages/Outlets/Account"));
const BasicInformation = lazy(() => import("../WebApp/Pages/Outlets/BasicInformation"));
const Billings = lazy(() => import("../WebApp/Pages/Outlets/Billings"));
const Experience = lazy(() => import("../WebApp/Pages/Outlets/Experience"));
const ExternalLinks = lazy(() => import("../WebApp/Pages/Outlets/ExternalLinks"));
const Gallery = lazy(() => import("../WebApp/Pages/Outlets/Gallery"));
const Menu = lazy(() => import("../WebApp/Pages/Outlets/Menu"));
const Offerings = lazy(() => import("../WebApp/Pages/Outlets/Offerings"));
const ReservationHours = lazy(() => import("../WebApp/Pages/Outlets/ReservationHours"));
const Tables = lazy(() => import("../WebApp/Pages/Outlets/Tables"));
const PointSystem = lazy(() => import("../WebApp/Pages/Outlets/PointSystem"));
const OrderManagement = lazy(() => import("../WebApp/Pages/Outlets/OrderManagement"));

const Leaderboard = lazy(() => import("../WebApp/Components/PointSystem/Leaderboard"));
const CreatePoint = lazy(() => import("../WebApp/Components/PointSystem/CreatePoint"));

const GuestBook = lazy(() => import("../WebApp/Pages/Outlets/GuestBook"));
const AdvanceReport = lazy(() => import("../WebApp/Components/AdvancedReport/AdvanceReport"));
const RatingsReport = lazy(() => import("../WebApp/Components/AdvancedReport/RatingsReport/RatingsReport"));
const AdvancedReservation = lazy(() => import("../WebApp/Components/AdvancedReport/Reservation/AdvancedReservation"));
const AdvancedExperience = lazy(() => import("../WebApp/Components/AdvancedReport/Experience/AdvancedExperience"));

const QuickSetup = lazy(() => import("../WebApp/Components/RestaurantProfile/QuickSetup"));
const FloorPlan = lazy(() => import("../WebApp/Components/FloorPlan/FloorPlan"));
const Room = lazy(() => import("../WebApp/Components/Tables/Room"));
const ReservationManagement = lazy(() => import("../WebApp/Components/RManagement/ReservationManagement"));
const Ticket = lazy(() => import("../WebApp/Components/Experience/Ticket"));
const Setup = lazy(() => import("../WebApp/Components/Takeout/Setup"));
const TakeoutMenu = lazy(() => import("../WebApp/Components/Takeout/TakeoutMenu"));
const CRMEMAIL = lazy(() => import("../WebApp/Pages/Screens/SendEmailsPage"));
const GUEST_SIGNIN = lazy(() => import("../WebApp/Pages/Screens/SigninGuest"));


export function Routes() {
  const fadeInOutVariants = {
    initial: { opacity: 0 },
    animate: { opacity: 1 },
    exit: { opacity: 0 },
  };

  const slideInVariants = {
    initial: { x: "-100vw" },
    animate: { x: 0 },
    exit: { x: "-100vw" },
  };
  const scaleVariants = {
    initial: { scale: 0 },
    animate: { scale: 1 },
    exit: { scale: 0 },
  };

  const rotateVariants = {
    initial: { rotate: -180 },
    animate: { rotate: 0 },
    exit: { rotate: 180 },
  };

  const colorVariants = {
    initial: { color: "#ff0000" },
    animate: { color: "#00ff00" },
    exit: { color: "#0000ff" },
  };
  let element = useRoutes([
    {
      path: PATHS.HOME,
      element: <Waitlist />,
    },
    {
      path: "*",
      element: <NotFound />,
    },
    {
      path: PATHS.LOGIN,
      element: <Login />,
    },
    {
      path: PATHS.REGISTER,
      element: <Register />,
    },
    {
      path: PATHS.PRICING,
      element: <Pricing />,
    },
    {
      path: PATHS.GET_STARTED,
      element: <GetStarted />,
    },
    {
      path: PATHS.SETUP,
      element: <QuickSetup />,
    },
    {
path:PATHS.PRIVACY_POLICY,
element:<PrivacyPolicy/>
    },
    {
      path: PATHS.RESET_PASSWORD,
      element: <ResetPassword />,
    },
    {
      path: PATHS.CREATE_PASSWORD,
      element: <CreatePassword />,
    },
    {
      path: PATHS.CUSTOMER_SUPPORT,
      element: (
        <motion.div
          variants={fadeInOutVariants}
          initial="initial"
          animate="animate"
          exit="exit"
        >
          <CustomerSupport />
        </motion.div>
      ),
    },
    {
      path: PATHS.FAQ,
      element: <Faq />,
    },

    {
      path: PATHS.GUEST_PLAN,
      element: <Reservations />,
    },

    {
      path: PATHS.TUTORIALS,
      element: <Tutorial />,
    },
      {
          path: PATHS.GUEST_SIGNIN,
          element: <GUEST_SIGNIN />,
        },

    {
      path: PATHS.SELECT_RESTAURANT,
      element: (
        <ProtectedRoute>
          <SelectRestaurant />
        </ProtectedRoute>
      ),
    },
    {
      path: PATHS.CRMEMAIL,
      element: (
        <ProtectedRoute>
          <CRMEMAIL />
        </ProtectedRoute>
      ),
    },

 
    {
      element: <SharedLayout />,
      children: [
        {
          path: PATHS.DASHBOARD.RESTAURANT_PROFILE,
          element: <RestaurantProfile />,
        },
        {
          path: PATHS.DASHBOARD.ADVANCE_REPORT.INDEX,
          element: (
            <motion.div
              variants={slideInVariants}
              initial="initial"
              animate="animate"
              exit="exit"
              transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
            >
              <AdvanceReport />
            </motion.div>
          ),
        },
        {
          path: PATHS.DASHBOARD.ADVANCE_REPORT.RATINGS,
          element: <RatingsReport />,
        },
        
        {
          path: PATHS.DASHBOARD.ADVANCE_REPORT.RESERVATION,
          element: <AdvancedReservation />,
        },
        {
          path: PATHS.DASHBOARD.ADVANCE_REPORT.EXPERIENCE,
          element: <AdvancedExperience />,
        },
           {
      path: PATHS.DASHBOARD.DASHBOARD,
      element: (
        <ProtectedRoute>
        
          <motion.div
            variants={slideInVariants}
            initial="initial"
            animate="animate"
            exit="exit"
            transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
          >
            <Dashboard />
          </motion.div>
          
        </ProtectedRoute>
      ),
    },
        {
          path: PATHS.DASHBOARD.BASIC_INFORMATION,
          element: <BasicInformation />,
        },
        {
          path: PATHS.DASHBOARD.OFFERINGS,
          element: <Offerings />,
        },
        {
          path: PATHS.DASHBOARD.POINT_SYSTEM,
          element: <PointSystem />,
        },
        {
          path: PATHS.DASHBOARD.CREATE_POINT,
          element: <CreatePoint />,
        },
        {
          path: PATHS.DASHBOARD.LEADERBOARD,
          element: <Leaderboard />,
        },
        {
          path: PATHS.DASHBOARD.ORDER_MANAGEMENT,
          element: <OrderManagement />,
        },
        {
          path: PATHS.DASHBOARD.TAKEOUT_SETUP,
          element: <Setup />,
        },
        {
          path: PATHS.DASHBOARD.TAKEOUT_MENU,
          element: <TakeoutMenu />,
        },
        {
          path: PATHS.DASHBOARD.EXPERIENCE,
          element: <Experience />,
        },
        {
          path: PATHS.DASHBOARD.GALLERY,
          element: <Gallery />,
        },
        {
          path: PATHS.DASHBOARD.GUESTBOOK,
          element: (
            <Suspense fallback={<div>Loading...</div>}>
              <GuestBook />
            </Suspense>
          ),
        },

        {
          path: PATHS.DASHBOARD.EXTERNAL_LINKS,
          element: <ExternalLinks />,
        },
        // {
        //   path: "/dashboard/guest-book-main",
        //   element: <GuestBookMain />,
        // },
        {
          path: PATHS.DASHBOARD.RESERVATION_MANAGEMENT,
          element: (
            <ProtectedRoute>
              <ReservationManagement />
            </ProtectedRoute>
          ),
        },

        {
          path: PATHS.DASHBOARD.MENU,
          element: <Menu />,
        },
      
        {
          path: PATHS.DASHBOARD.TABLES,
          element: <Tables />,
        },
        {
          path: PATHS.DASHBOARD.ROOM,
          element: <Room />,
        },

        {
          path: PATHS.DASHBOARD.FLOOR_PLAN,
          element: <FloorPlan />,
        },
        {
          path: PATHS.DASHBOARD.RESERVATION_HOURS,
          element: <ReservationHours />,
        },
        {
          path: PATHS.DASHBOARD.BILLINGS,
          element: <Billings />,
        },
        {
          path: PATHS.DASHBOARD.TICKET,
          element: <Ticket />,
        },
        {
          path: PATHS.DASHBOARD.ACCOUNT,
          element: <Account />,
        },
      ],
    },
  ]);
  return element;
}
