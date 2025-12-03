import { Box, Button, Typography } from "@mui/material";
import Header from "../../Components/Header";
import Lottie from "react-lottie";
import orderAnime from "../../../assets/anime/order.json";
import { Link } from "react-router-dom";
import { PATHS } from "../../../Routes/route.path";
import { MdOutlineRefresh } from "react-icons/md";
import { CiEdit } from "react-icons/ci";
import TakeoutOverview from "../../Components/Takeout/TakeoutOverview";
import Loader from "../../Common/Loader";
import useTakeout from "../../Components/Takeout/useTakeout";

const defaultOptions = {
  loop: true,
  autoplay: true,
  animationData: orderAnime,
  rendererSettings: {
    preserveAspectRatio: "xMidYMid slice",
  },
};

const OrderManagement = () => {
 const {
    takeoutSetup,
    takeoutOverview,
    isLoading,
    setupLoader,
    reservationDate,
    handleUpdateDate,
    handleGetOverview
  } = useTakeout();

  return (
    <>
      {isLoading && <Loader />}
      <Header title="Order Management">
        {(takeoutSetup || takeoutSetup?.length > 0) && (
          <Box sx={{ display: "flex", alignItems: "center", columnGap: 3 }}>
            <Button
            onClick={ handleGetOverview}
              startIcon={<MdOutlineRefresh />}
              variant="outlined"
              sx={{
                borderColor: "#fff",
                color: "#fff",
                borderRadius: "10px",
                height: "45px",
              }}
            >
              Refresh
            </Button>
              <Link to={`${PATHS.DASHBOARD.TAKEOUT_SETUP}?edit=true`}>
            <Button
              startIcon={<CiEdit />}
              variant="contained"
              sx={{
                px: 3,
                borderRadius: "10px",
                height: "45px",
              }}
            >
              Edit Setup
            </Button>
            </Link>
            <Link to={PATHS.DASHBOARD.TAKEOUT_MENU}>
              <Button
                startIcon={<CiEdit />}
                variant="contained"
                sx={{
                  px: 3,
                  borderRadius: "10px",
                  height: "45px",
                }}
              >
                View & Edit Menu
              </Button>
            </Link>
          </Box>
        )}
      </Header>
      {takeoutSetup || takeoutSetup?.length > 0 ? (
        <TakeoutOverview handleUpdateDate={handleUpdateDate} data={takeoutOverview} loader={setupLoader} refetch={handleGetOverview} />
      ) : (
        <Box
          sx={{
            height: "80vh",
            display: "grid",
            placeItems: "center",
          }}
        >
          <Box align="center" sx={{ width: "70%" }}>
            <Lottie options={defaultOptions} width={300} height={300} />
            <Typography
              sx={{
                fontSize: "16px",
                fontWeight: 400,
                mt: -10.8,
                fontFamily: "optima",
              }}
            >
              Order Management
            </Typography>
            <Typography
              sx={{
                fontSize: "14px",
                fontWeight: 300,
                mt: 2,
              }}
            >
              You have no orde list. Click on “add new” to add a new menu
            </Typography>
            <Link to={PATHS.DASHBOARD.TAKEOUT_SETUP}>
              <Button
                variant="contained"
                sx={{
                  height: "48px",
                  bgcolor: "#fff",
                  color: "#1a1a1a",
                  width: "130px",
                  mt: 3,
                }}
              >
                Start Setup
              </Button>
            </Link>
          </Box>
        </Box>
      )}
    </>
  );
};

export default OrderManagement;
