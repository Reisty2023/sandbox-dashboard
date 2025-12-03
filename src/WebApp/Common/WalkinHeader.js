import React, { useState } from "react";
import {
  Box,
  Typography,
  IconButton,
  Popover,
  Button,
  createTheme,
  ThemeProvider,
  FormControl,
  Select,
  MenuItem,
  InputLabel,
} from "@mui/material";
import ChevronRightIcon from "@mui/icons-material/ChevronRight";
import ChevronLeftIcon from "@mui/icons-material/ChevronLeft";
import FilterListIcon from "@mui/icons-material/FilterList";
import calenderTick from "../../assets/Icons/calendar-tick2.svg";
import calender from "../../assets/Icons/calendar.svg";
import messIcon from "../../assets/Icons/messages.svg";
import { format, parseISO } from "date-fns";
import book from "../../assets/Icons/book3.svg";
import NewWalkins from "../Components/Reservations/walkins/NewWalkins";
import NewReservation from "../Components/Reservations/NewReservation";
import Calender from "./Calender";

const theme = createTheme({
  palette: {
    mode: "dark",
    primary: {
      main: "#BC172F",
    },
  },
  typography: {
    fontFamily: "outfit",
    fontSize: "14px",
  },
});

const WalkinHeader = ({ updateDate, action, onFilterChange }) => {
  const [drawerOpen, setDrawerOpen] = React.useState(false);
  const [filter, setFilter] = React.useState('all');
  const dateObject = new Date();

  const handleDrawerClose = () => {
    setDrawerOpen(false);
  };
  const handleDrawerOpen = () => {
    setDrawerOpen(true);
  };
  // Format the date if needed
  const toDate = dateObject.toISOString().split("T")[0];
  const [value, setValue] = React.useState(toDate);

  const [anchorEl, setAnchorEl] = React.useState(null);

  const parsedDate = parseISO(value);
  const formattedDate = format(parsedDate, "EEEE, MMMM d");
  const handleClick = (event) => {
    setAnchorEl(event.currentTarget);
  };

  const handleClose = () => {
    setAnchorEl(null);
  };

  const open = Boolean(anchorEl);
  const id = open ? "simple-popover" : undefined;

  const handleFilter = async () => {
    updateDate(value);
    handleClose();
  };

  const handleFilterChange = (event) => {
    const selectedFilter = event.target.value;
    setFilter(selectedFilter);
    if (onFilterChange) {
      onFilterChange(selectedFilter);
    }
  };
  return (
    <>
      <ThemeProvider theme={theme}>
        <Box
          sx={{
            p: 2,
            bgcolor: "#000",
            borderBottom: "0.5px solid #fff",
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            flexDirection: { lg: "row", md: "row", sm: "column", xs: "column" },
            rowGap: 3,
          }}
        >
          <Box
            sx={{
              p: 0,
              bgcolor: "#333",
              border: "0.5px solid #fff",
              display: "flex",
              alignItems: "center",
              cursor: "pointer",
              borderRadius: "8px",
            }}
            onClick={handleClick}
          >
            <IconButton>
              <ChevronLeftIcon sx={{ color: "#fff" }} />
            </IconButton>
            <IconButton>
              <img src={calenderTick}  alt="calender_icon"/>
            </IconButton>
            <Typography
              sx={{ color: "#fff", fontSize: "11px", fontWeight: 500 }}
            >
              {formattedDate}
            </Typography>
    
            <IconButton>
              <ChevronRightIcon sx={{ color: "#fff" }} />
            </IconButton>
          </Box>
          <Box
            sx={{
              display: "flex",
              columnGap: 2,
              alignItems: "center",
              width: {
                lg: "auto",
                md: "auto",
                sm: "100%",
                xs: "100%",
                justifyContent: "space-between",
              },
            }}
          >
            {/* Filter Dropdown */}
            <FormControl size="small" sx={{ minWidth: 120 }}>
              <Select
                value={filter}
                onChange={handleFilterChange}
                displayEmpty
                sx={{
                  bgcolor: "#333",
                  border: "0.5px solid #fff",
                  borderRadius: "8px",
                  color: "#fff",
                  fontSize: "11px",
                  height: "35px",
                  "& .MuiSelect-icon": {
                    color: "#fff",
                  },
                  "& .MuiOutlinedInput-notchedOutline": {
                    border: "none",
                  },
                }}
                startAdornment={
                  <IconButton size="small" sx={{ color: "#fff", mr: 0.5 }}>
                    <FilterListIcon sx={{ fontSize: "16px" }} />
                  </IconButton>
                }
              >
                <MenuItem value="all">
                  <Typography sx={{ fontSize: "11px", fontWeight: 500 }}>
                    All
                  </Typography>
                </MenuItem>
                <MenuItem value="paid">
                  <Typography sx={{ fontSize: "11px", fontWeight: 500 }}>
                    Paid
                  </Typography>
                </MenuItem>
                <MenuItem value="unpaid">
                  <Typography sx={{ fontSize: "11px", fontWeight: 500 }}>
                    Unpaid
                  </Typography>
                </MenuItem>
                <MenuItem value="dietary">
                  <Typography sx={{ fontSize: "11px", fontWeight: 500 }}>
                    Dietary Restrictions
                  </Typography>
                </MenuItem>
                <MenuItem value="notes">
                  <Typography sx={{ fontSize: "11px", fontWeight: 500 }}>
                    Has Visit Notes
                  </Typography>
                </MenuItem>
              </Select>
            </FormControl>
  
            <NewWalkins action={action}/>
            <Button
              // disabled
              onClick={handleDrawerOpen}
              sx={{
                p: 0,
                pr: 2,
                bgcolor: "#333",
                border: "0.5px solid #fff",
                display: "flex",
                alignItems: "center",
                borderRadius: "8px",
              }}
            >
              <IconButton>
                <img src={book} width={20} alt="book_icon" />
              </IconButton>
              <Typography
                sx={{
                  color: "#fff",
                  fontSize: "11px",
                  fontWeight: 500,
                  textTransform: "initial",
                }}
              >
                New Reservation
              </Typography>

              {/* <IconButton></IconButton> */}
            </Button>
            <NewReservation open={drawerOpen} onClose={handleDrawerClose}  action={action}/>
          </Box>
        </Box>

        <Popover
          id={id}
          open={open}
          anchorEl={anchorEl}
          onClose={handleClose}
          anchorOrigin={{
            vertical: "bottom",
            horizontal: "left",
          }}
        >
          <Calender
            future={false}
            past={false}
            onChildValue={(value) => setValue(value)}
          />
          <Box sx={{ p: 2 }} align="right">
            <Button onClick={handleFilter} variant="contained" sx={{ px: 4 }}>
              Filter
            </Button>
          </Box>
        </Popover>
      </ThemeProvider>
    </>
  );
};

export default WalkinHeader;