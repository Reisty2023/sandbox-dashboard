import {
  Box,
  Paper,
  styled,
  TextField,
  ToggleButton,
  ToggleButtonGroup,
  Typography,
  Button,
  LinearProgress,
  CircularProgress,
} from "@mui/material";
import React, { useEffect, useState } from "react";
import { daysData } from "../../Experience/RecurringEvent";



const StyledToggleButtonGroup = styled(ToggleButtonGroup)(({ theme }) => ({
  "& .MuiToggleButtonGroup-grouped": {
    margin: theme.spacing(0.5),
    border: 0,
    "&.Mui-disabled": {
      border: 0,
    },
    "&:not(:first-of-type)": {
      borderRadius: theme.shape.borderRadius,
    },
    "&:first-of-type": {
      borderRadius: theme.shape.borderRadius,
    },
  },
}));

const Time = ({ isEdit, editData, updateSetupTime, handleAlert }) => {
  const [formats, setFormats] = React.useState(() => []);

  const [duration, setDuration] = useState({
    from: null,
    to: null,
  });

  const [selectedDays, setSelectedDays] = React.useState([]);

  const handleFormat = (event, newFormats) => {
    setFormats(newFormats);
  };

  useEffect(() => {
    if (isEdit || editData) {
      setSelectedDays(bitmaskToDays(editData?.Time?.Days));
      setDuration((prev) => ({ ...prev, from: editData?.Time?.From }));
      setDuration((prev) => ({ ...prev, to: editData?.Time?.To }));
    }
  }, [editData]);

  useEffect(() => {
    updateSetupTime(selectedDays, duration);
  }, [selectedDays, duration]);

  const handleSelectDay = (value) => {
    const isAvialable = selectedDays.includes(value);
    if (isAvialable) {
      const newArray = selectedDays.filter((item) => item !== value);
      setSelectedDays(newArray);
    } else {
      setSelectedDays((prevDays) => [...prevDays, value]);
    }
  };



  return (
    <>
      <Typography sx={{ fontSize: "16px", fontWeight: 600 }}>
        Set up your takeout time
      </Typography>
      <Typography sx={{ color: "#ccc", fontSize: "14px", fontWeight: 200 }}>
        Tell guests when you are open
      </Typography>

      <Box
        sx={{
          mt: 3,
          bgcolor: "#1a1a1a",
          width: { md: "70%", xs: "100%" },
          borderRadius: 3,
          p: 3,
          boxSizing: "border-box",
        }}
      >
        <Box sx={{ display: "flex", alignItems: "center", columnGap: 4 }}>
          <Typography sx={{ width: "10%" }}>Opening Days:</Typography>
          <Box sx={{ flex: 1 }}>
            <Paper
              elevation={0}
              sx={{
                display: "flex",
                border: (theme) => `1px solid ${theme.palette.divider}`,
                flexWrap: "wrap",
                borderRadius: "8px",
                background: "#333333",
                border: "1px solid #fff",
              }}
            >
              <StyledToggleButtonGroup
                fullWidth
                value={formats}
                color="primary"
                // exclusive
                onChange={handleFormat}
                aria-label="text alignment"
              >
                {daysData.map((day, index) => (
                  <ToggleButton
                    key={index}
                    sx={{
                      "&.Mui-selected": {
                        bgcolor: "#BC172F",
                        color: "text.primary",
                      },
                    }}
                    selected={selectedDays.includes(day?.bitmask)}
                    onClick={() => handleSelectDay(day?.bitmask)}
                    value="Monday"
                    aria-label="left aligned"
                  >
                    <Typography
                      sx={{
                        fontWeight: 400,
                        fontSize: "12px",
                      }}
                    >
                      {day?.day}
                    </Typography>
                  </ToggleButton>
                ))}
              </StyledToggleButtonGroup>
            </Paper>
          </Box>
        </Box>

        <Box
          sx={{ display: "flex", alignItems: "center", columnGap: 4, mt: 3 }}
        >
          <Typography>Opening Hours:</Typography>
          <Box sx={{ display: "flex", alignItems: "center", columnGap: 1 }}>
            <Typography sx={{ color: "#ccc" }}>From:</Typography>
            <TextField
              type="time"
              value={duration.from}
              onChange={(e) =>
                setDuration({ ...duration, from: e.target.value })
              }
              InputProps={{
                style: {
                  borderRadius: "8px",
                  background: "#333333",
                  border: "1px solid #fff",
                },
              }}
            />
            <Typography sx={{ color: "#ccc", ml: 3 }}>To:</Typography>
            <TextField
              type="time"
              value={duration.to}
              onChange={(e) => setDuration({ ...duration, to: e.target.value })}
              InputProps={{
                style: {
                  borderRadius: "8px",
                  background: "#333333",
                  border: "1px solid #fff",
                },
              }}
            />
          </Box>
        </Box>
      </Box>
      {/* {isEdit && (
        <Box align="right" sx={{ mt: 2, width: { md: "70%", xs: "100%" } }}>
          <Button
            onClick={handleEditTime}
            loading={isLoading}
            // startIcon={
            //   (duration.from !== editData?.Time?.From ||
            //     duration.to !== editData?.Time?.To ||
            //     JSON.stringify(selectedDays) !==
            //       JSON.stringify(bitmaskToDays(editData?.Time?.Days))) && (
            //     <span class="loader"></span>
            //   )
            // }
            disabled={
              duration.from === editData?.Time?.From &&
              duration.to === editData?.Time?.To &&
              JSON.stringify(selectedDays) ===
                JSON.stringify(bitmaskToDays(editData?.Time?.Days) || isLoading)
            }
            variant="contained"
            sx={{ height: "50px", borderRadius: "8px" }}
          >
            {isLoading ? <CircularProgress size={20} /> : "  Save Changes"}
          </Button>
        </Box>
      )} */}
    </>
  );
};

export default Time;

export function bitmaskToDays(bitmask) {
  const daysMap = {
    1: "Sunday",
    2: "Monday",
    4: "Tuesday",
    8: "Wednesday",
    16: "Thursday",
    32: "Friday",
    64: "Saturday",
  };

  return Object.keys(daysMap)
    .map(Number) // Convert keys to numbers
    .filter((dayBit) => (bitmask & dayBit) !== 0) // Check which bits are set
    .map((dayBit) => dayBit); // Get corresponding day names
}
