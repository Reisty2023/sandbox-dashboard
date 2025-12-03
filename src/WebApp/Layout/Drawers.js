import React, { useState } from "react";
import { Link, useLocation,  } from "react-router-dom";
import {
  Drawer,
  IconButton,
  List,

  ListItemButton,

  Typography,
  Grid,
  Box,
} from "@mui/material";
import logo from "../../assets/Logo/single.svg";
import MenuIcon from "@mui/icons-material/Menu";
import homeIcon from "../../assets/Icons/NavIcons/home-hashtag.svg";
import basicIcon from "../../assets/Icons/NavIcons/document-text.svg";
import icon3 from "../../assets/Icons/NavIcons/clipboard-text.svg";
import icon4 from "../../assets/Icons/NavIcons/clock.svg";
import icon5 from "../../assets/Icons/NavIcons/element-1.svg";
import icon6 from "../../assets/Icons/NavIcons/element-3.svg";
import icon7 from "../../assets/Icons/NavIcons/gallery.svg";
import icon8 from "../../assets/Icons/NavIcons/menu-board.svg";
import icon9 from "../../assets/Icons/NavIcons/user.svg";
import { PATHS } from "../../Routes/route.path";
import icon10 from "../../assets/Icons/NavIcons/link.png";
import icon15 from "../../assets/Icons/NavIcons/5.svg";

const menuData = [
  {
    label: "Basic Information",
    link: "/dashboard/basic-information",
    icon: basicIcon,
  },
  {
    label: "Offerings",
    link: "/dashboard/offerings",
    icon: icon3,
  },
  {
    label: "Experience",
    link: "/dashboard/experience",
    icon: icon5,
  },
  {
    label: "Links",
    link: "/dashboard/online-reservation",
    icon: icon10,
    icon2: icon15,
    new: false,
    permission: true,
  },
  {
    label: "Gallery Photos",
    link: "/dashboard/gallery-photos",
    icon: icon7,
  },

  {
    label: "Guestbook",
    link: "/dashboard/guest-book",
    icon: icon9,
  },
  {
    label: "Menu",
    link: "/dashboard/menu",
    icon: icon8,
  },
];

const Drawers = ({ restaurantName, name, logout }) => {
  const [openDrawer, setOpenDrawer] = useState(false);
  const [restaurantCreated, setRestaurantCreated] = useState(true);
  const router = useLocation();
  return (
    <>
      <Drawer
        open={openDrawer}
        onClose={() => setOpenDrawer(false)}
        sx={{ width: "70%" }}
      >
        <List sx={{ bgcolor: "#1a1a1a" }}>
          <Box
            sx={{
              borderBottom: "1px solid #BC172F",
              p: 2,
              py: 1.1,
              width: "70vw",
            }}
          >
            <Box
              sx={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
              }}
            >
              <Link to="/dashboard">
                <img src={logo} width={30} alt="reisty_logo" />
              </Link>
              <Box sx={{ width: "40%" }}>
                <Typography
                  sx={{
                    fontWeight: 500,
                    fontSize: "12px",
                    color: "#fff",
                    overflow: "hidden",
                    textOverflow: "ellipsis",
                    whiteSpace: "nowrap",
                  }}
                >
                  {restaurantName}
                </Typography>
                <Typography
                  sx={{
                    color: "#ccc",
                    fontSize: "10px",
                    whiteSpace: "nowrap",
                    overflow: "hidden",
                    textOverflow: "ellipsis",
                  }}
                >
                  {name}
                </Typography>
              </Box>
            </Box>
            <Box sx={{ display: "flex", mt: 3 }}>
              <Link to="/dashboard/select">
                <ListItemButton
                  variant="caption"
                  sx={{
                    color: "#ffffff80",
                    fontSize: "12px",
                    fontFamily: "outfit",
                    fontWeight: 500,
                    border: "1px solid",
                  }}
                >
                  Select Restaurant
                </ListItemButton>
              </Link>
            </Box>
          </Box>
          <List sx={{ mt: 2 }}>
            <Link to="/dashboard/restaurantprofile">
              <ListItemButton
                onClick={() => setOpenDrawer(false)}
                selected={router.pathname === "/dashboard/restaurantprofile"}
                sx={{
                  display: "flex",
                  alignItems: "center",
                  "&.Mui-selected": { bgcolor: "#484848" },
                }}
              >
                <img src={homeIcon} alt="icon" width={20} />
                <Typography
                  sx={{
                    fontFamily: "outfit",
                    color: "#fff",
                    ml: 2,
                    mt: 1,
                    fontSize: "12px",
                  }}
                >
                  {" "}
                  Restaurant Profile{" "}
                </Typography>
              </ListItemButton>
            </Link>
          </List>

          {restaurantCreated && (
            <>
              <Box sx={{ margin: "0 auto", width: "85%", mt: 2 }}>
                <Typography
                  variant="caption"
                  sx={{
                    color: "#B3B3B3",
                    fontFamily: "outfit-thin",
                    fontSize: "14px",
                  }}
                >
                  Menu
                </Typography>
              </Box>
              <List sx={{ mt: 2 }}>
                {menuData.map((nav) => (
                  <Link to={nav.link}>
                    <ListItemButton
                      onClick={() => setOpenDrawer(false)}
                      selected={router.pathname === nav.link}
                      sx={{
                        display: "flex",
                        py: 1.5,
                        alignItems: "center",
                        "&.Mui-selected": { bgcolor: "#484848" },
                      }}
                    >
                      <img src={nav.icon} alt="icon" width={20} />
                      <Typography
                        sx={{
                          fontFamily: "outfit",
                          color: "#fff",
                          fontSize: "12px",
                          ml: 2,
                          mt: 1,
                        }}
                      >
                        {" "}
                        {nav.label}{" "}
                      </Typography>
                    </ListItemButton>
                  </Link>
                ))}
              </List>
              <Box sx={{ margin: "0 auto", width: "85%", mt: 2 }}>
                <Typography
                  variant="caption"
                  sx={{
                    color: "#B3B3B3",
                    fontFamily: "outfit-thin",
                    fontSize: "14px",
                  }}
                >
                  Configuration
                </Typography>
              </Box>
              <List sx={{ mt: 2 }}>
                <Link to="/dashboard/table-rooms">
                  <ListItemButton
                    selected={router.pathname === "/dashboard/table-rooms"}
                    onClick={() => setOpenDrawer(false)}
                    sx={{
                      display: "flex",
                      alignItems: "center",
                      "&.Mui-selected": { bgcolor: "#484848" },
                    }}
                  >
                    <img src={icon6} alt="icon" width={20} />
                    <Typography
                      sx={{
                        fontFamily: "outfit",
                        color: "#fff",
                        ml: 2,
                        mt: 1,
                        fontSize: "12px",
                      }}
                    >
                      {" "}
                      Tables & Rooms
                    </Typography>
                  </ListItemButton>
                </Link>

                <Link to="/dashboard/reservation-hours">
                  <ListItemButton
                    onClick={() => setOpenDrawer(false)}
                    selected={
                      router.pathname === "/dashboard/reservation-hours"
                    }
                    sx={{
                      display: "flex",
                      alignItems: "center",
                      "&.Mui-selected": { bgcolor: "#484848" },
                    }}
                  >
                    <img src={icon4} alt="icon" width={20} />
                    <Typography
                      sx={{
                        fontFamily: "outfit",
                        color: "#fff",
                        ml: 2,
                        mt: 1,
                        fontSize: "12px",
                      }}
                    >
                      {" "}
                      Reservation Hours{" "}
                    </Typography>
                  </ListItemButton>
                </Link>

                <ListItemButton
                  onClick={() => logout()}
                  sx={{
                    mt: 4,
                    display: "flex",
                    alignItems: "center",
                    "&.Mui-selected": { bgcolor: "#484848" },
                  }}
                >
                  <Typography
                    sx={{
                      fontFamily: "outfit",
                      color: "#fff",
                      ml: 2,
                      mt: 1,
                      fontSize: "12px",
                    }}
                  >
                    {" "}
                    Logout
                  </Typography>
                </ListItemButton>
              </List>
            </>
          )}
        </List>
      </Drawer>

      <Grid container sx={{ px: 2 }}>
        <Grid item sm={8} xs={8}>
          <Box
            sx={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
            }}
          >
            <Link
              to="/dashboard"
              style={{ marginLeft:'10px', marginTop:'5px'}}
            >
              <img src={logo} width={30} alt="reisty_logo" />
            </Link>

            <List sx={{ display: "flex", ml: 2, pl:2, borderLeft: "1px solid #333" }}>
              <Link to="/reservation-management">
                <ListItemButton
                    selected={router.pathname === PATHS.DASHBOARD.RESERVATION_MANAGEMENT}
                  variant="caption"
                  sx={{
                    color: "#ffffff",
                    fontSize: "12px",
                    fontFamily: "outfit",
                      "&.Mui-selected": {
                      background: "none",
                      color: "#fff",
                      borderBottom: "2px solid #BC172F",
                    },
                  }}
                >
                  Reservations
                </ListItemButton>
              </Link>
              <Link to={PATHS.DASHBOARD.GUESTBOOK}>
                <ListItemButton
                  selected={router.pathname === PATHS.DASHBOARD.GUESTBOOK}
                  variant="caption"
                  sx={{
                    fontSize: "12px",
                    fontFamily: "outfit",
                    "&.Mui-selected": {
                      background: "none",
                      color: "#fff",
                      borderBottom: "2px solid #BC172F",
                    },
                  }}
                >
                  Guest
                </ListItemButton>
              </Link>

              <Link to="/dashboard/restaurantprofile">
                <ListItemButton
                  selected={router.pathname === "/dashboard/restaurantprofile"}
                  variant="caption"
                  sx={{
                    color: "#ffffff",
                    fontSize: "12px",
                    fontFamily: "outfit",
                    "&.Mui-selected": {
                      background: "none",
                      color: "#fff",
                      borderBottom: "2px solid #BC172F",
                    },
                  }}
                >
                  Settings
                </ListItemButton>
              </Link>
            </List>
          </Box>
        </Grid>
        <Grid
          item
          sm={4}
          xs={4}
          align="right"
          sx={{
            display: "flex",
            alignItems: "center",
            justifyContent: "right",
          }}
        >
          <IconButton
            sx={{ color: "#fff" }}
            onClick={() => setOpenDrawer(!openDrawer)}
          >
            <MenuIcon />
          </IconButton>
        </Grid>
      </Grid>
    </>
  );
};

export default Drawers;
