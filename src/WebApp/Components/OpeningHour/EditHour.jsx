import {
  Button,
  Box,
  Typography,
  ToggleButton,
  Grid,
  ToggleButtonGroup,
  IconButton,
  TextField,
  Select,
  MenuItem,
  Paper,
  ThemeProvider,
  createTheme,
} from '@mui/material';
import React, { useEffect, useState } from 'react';
import Modal from '@mui/material/Modal';
import CustomInput from '../CustomField/CustomInput';
import {
  createReservationHour,
  editReservationHour,
} from '../../../service/api';
import Loader from '../../Common/Loader';
import { useSnackbar } from 'notistack';
import { daysInWeek } from 'date-fns';
import { styled } from '@mui/material/styles';
import CustomModal from '../../Common/CustomModal';
import pen from '../../../assets/Icons/pen.svg';
import { useQueryGetFloorplan } from '../../../service/queries';

const StyledToggleButtonGroup = styled(ToggleButtonGroup)(({ theme }) => ({
  '& .MuiToggleButtonGroup-grouped': {
    margin: theme.spacing(0.5),
    border: 0,
    '&.Mui-disabled': {
      border: 0,
    },
    '&:not(:first-of-type)': {
      borderRadius: theme.shape.borderRadius,
    },
    '&:first-of-type': {
      borderRadius: theme.shape.borderRadius,
    },
  },
}));

const EditHour = ({ action, data }) => {
  const { enqueueSnackbar } = useSnackbar();
  const [open, setOpen] = React.useState(false);
  const handleOpen = () => setOpen(true);
  const handleClose = () => setOpen(false);
  const [isLoading, setIsLoading] = useState(false);
  const [from, setFrom] = useState('');
  const [to, setTo] = useState('');
  const [days, setDays] = useState('');
  const handleDays = (day) => {
    setDays((prev) => prev + day);
  };

  const handleAlert = (variant, message) => {
    enqueueSnackbar(message, { variant });
  };
  const [formats, setFormats] = React.useState(() => []);

  const handleFormat = (event, newFormats) => {
    setFormats(newFormats);
  };
  const [restaurantType, setRestaurantType] = useState('');

  const handleChangeSelect = (event) => {
    setRestaurantType(event.target.value);
  };

  const dayOfWeeks = formats.join(',');

  const handleCreateReservationHour = async () => {
    setIsLoading(true);
    await editReservationHour(dayOfWeeks, restaurantType, from, to, selectedFloorplans, data?.Id,)
      .then((res) => {
        setIsLoading(false);
        if (res.data.status) {
          handleAlert('success', 'Reservation hour edited successfully');
          handleCloseModal();
          action();
        } else {
          handleAlert('error', `${res?.data.error_message}`);
        }
      })
      .catch((err) => {
        setIsLoading(false);

        // handleAlert("error", `${err}`);
      });
  };

  const [openModal, setOpenModal] = useState(false);

  const handleOpenModal = () => {
    setOpenModal(true);
  };

  const handleCloseModal = () => {
    setOpenModal(false);
  };

  const resWidth = {
    lg: 500,
    md: 500,
    sm: 400,
    xs: 350,
  };

  useEffect(() => {
    if (data) {
      const convertDays = () => {
        const days = data?.Days.split(',')
          .map((day) => day.trim())
          .map(
            (day) => day.charAt(0).toUpperCase() + day.slice(1).toLowerCase(),
          );
        setFormats(days);
      };

      convertDays();
      setRestaurantType(data?.MealType);
      setFrom(parseFloat(data?.From));
      const convertTime = () => {
        const [time, period] = data?.From.split(' ');
        let [hours, minutes] = time.split(':').map(Number);

        if (period === 'PM' && hours !== 12) {
          hours += 12;
        } else if (period === 'AM' && hours === 12) {
          hours = 0;
        }

        // Ensure the hours and minutes are in the correct format
        const formattedHours = hours < 10 ? `0${hours}` : hours;
        const formattedMinutes = minutes < 10 ? `0${minutes}` : minutes;
        setFrom(`${formattedHours}:${formattedMinutes}`);
      };
      convertTime();
      const convertTimeTo = () => {
        const [time, period] = data?.To.split(' ');
        let [hours, minutes] = time.split(':').map(Number);

        if (period === 'PM' && hours !== 12) {
          hours += 12;
        } else if (period === 'AM' && hours === 12) {
          hours = 0;
        }

        // Ensure the hours and minutes are in the correct format
        const formattedHours = hours < 10 ? `0${hours}` : hours;
        const formattedMinutes = minutes < 10 ? `0${minutes}` : minutes;
        setTo(`${formattedHours}:${formattedMinutes}`);
      };
      convertTimeTo();
    }
  }, [data]);

    const { data: floorplan, isPending } = useQueryGetFloorplan();

      const [selectedFloorplans, setSelectedFloorplans] = useState([]);
    
      const handleChangeSelectFloor = (event) => {
        const {
          target: { value },
        } = event;
        setSelectedFloorplans(
          // On autofill we get a stringified value.
          typeof value === 'string' ? value.split(',') : value,
        );
      };

  return (
    <>
      <IconButton sx={{ bgcolor: '#333' }} onClick={handleOpenModal}>
        <img src={pen} alt="pen_icon" width={20} />
      </IconButton>

     

      <CustomModal
        open={openModal}
        onClose={handleCloseModal}
        title="       Edit  Reservation Hour"
        width={resWidth}
      >
        <Box>
          {isLoading && <Loader />}

          <Box
            sx={{ mt: 1, bgcolor: 'background.paper', borderRadius: 2, p: 2 }}
          >
            <Typography sx={{ fontSize: '14px', fontWeight: 500 }}>
              Opening days:
            </Typography>
            <Box sx={{ mt: 2 }}>
              <Box>
                <Paper
                  elevation={0}
                  sx={{
                    display: 'flex',
                    border: (theme) => `1px solid ${theme.palette.divider}`,
                    flexWrap: 'wrap',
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
                    <ToggleButton
                      sx={{
                        '&.Mui-selected': {
                          bgcolor: '#BC172F',
                          color: 'text.primary',
                        },
                      }}
                      // onClick={() => handleDays("Monday,")}
                      value="Monday"
                      aria-label="left aligned"
                    >
                      <Typography
                        sx={{
                          fontWeight: 400,
                          fontSize: '12px',
                        }}
                      >
                        Mon
                      </Typography>
                    </ToggleButton>
                    <ToggleButton
                      sx={{
                        '&.Mui-selected': {
                          bgcolor: '#BC172F',
                          color: 'text.primary',
                        },
                      }}
                      // onClick={() => handleDays("Tuesday,")}
                      value="Tuesday"
                      aria-label="centered"
                    >
                      <Typography
                        sx={{
                          fontWeight: 400,
                          fontSize: '12px',
                        }}
                      >
                        Tue
                      </Typography>
                    </ToggleButton>
                    <ToggleButton
                      sx={{
                        '&.Mui-selected': {
                          bgcolor: '#BC172F',
                          color: 'text.primary',
                        },
                      }}
                      // onClick={() => handleDays("Wednessday,")}
                      value="Wednesday"
                      aria-label="right aligned"
                    >
                      <Typography
                        sx={{
                          fontWeight: 400,
                          fontSize: '12px',
                        }}
                      >
                        Wed
                      </Typography>
                    </ToggleButton>
                    <ToggleButton
                      sx={{
                        '&.Mui-selected': {
                          bgcolor: '#BC172F',
                          color: 'text.primary',
                        },
                      }}
                      value="Thursday"
                      // onClick={() => handleDays("Thursday,")}
                      aria-label="justified"
                    >
                      <Typography
                        sx={{
                          fontWeight: 400,
                          fontSize: '12px',
                        }}
                      >
                        Thur
                      </Typography>
                    </ToggleButton>
                    <ToggleButton
                      sx={{
                        '&.Mui-selected': {
                          bgcolor: '#BC172F',
                          color: 'text.primary',
                        },
                      }}
                      onClick={() => handleDays('Friday,')}
                      value="Friday"
                      aria-label="justified"
                    >
                      <Typography
                        sx={{
                          fontWeight: 400,
                          fontSize: '12px',
                        }}
                      >
                        Fri
                      </Typography>
                    </ToggleButton>
                    <ToggleButton
                      sx={{
                        '&.Mui-selected': {
                          bgcolor: '#BC172F',
                          color: 'text.primary',
                        },
                      }}
                      // onClick={() => handleDays("Saturday,")}
                      value="Saturday"
                      aria-label="justified"
                    >
                      <Typography
                        sx={{
                          fontWeight: 400,
                          fontSize: '12px',
                        }}
                      >
                        Sat
                      </Typography>
                    </ToggleButton>
                    <ToggleButton
                      sx={{
                        '&.Mui-selected': {
                          bgcolor: '#BC172F',
                          color: 'text.primary',
                        },
                      }}
                      // onClick={() => handleDays("Sunday,")}
                      value="Sunday"
                      aria-label="justified"
                    >
                      <Typography
                        sx={{
                          fontWeight: 400,
                          fontSize: '12px',
                        }}
                      >
                        Sun
                      </Typography>
                    </ToggleButton>
                  </StyledToggleButtonGroup>
                </Paper>
              </Box>
            </Box>
            <Box sx={{ mt: 3 }}>
              <Typography sx={{ fontSize: '14px', fontWeight: 500 }}>
                Meal Time?
              </Typography>
              <Select
                fullWidth
                value={restaurantType}
                onChange={handleChangeSelect}
                sx={{
                  my: 2,
                  borderRadius: '10px',
                  fontFamily: 'outfit',

                  fontSize: '13px',
                  border: '1px solid #ccc',
                }}
                displayEmpty
                inputProps={{
                  'aria-label': 'Without label',
                  style: {
                    fontSize: '13px',
                    borderRadius: '10px',
                    offset: ' 1px solid #737373',

                    // Replace with your desired font family
                  },
                }}
              >
                <MenuItem sx={{ fontWeight: 200, fontSize: '13px' }} value="">
                  Please Select
                </MenuItem>
                <MenuItem
                  sx={{ fontWeight: 200, fontSize: '13px' }}
                  value="Breakfast"
                >
                  Breakfast
                </MenuItem>
                <MenuItem
                  sx={{ fontWeight: 200, fontSize: '13px' }}
                  value="Brunch"
                >
                  Brunch
                </MenuItem>
                <MenuItem
                  sx={{ fontWeight: 200, fontSize: '13px' }}
                  value="Lunch"
                >
                  Lunch
                </MenuItem>
                <MenuItem
                  sx={{ fontWeight: 200, fontSize: '13px' }}
                  value="Dinner"
                >
                  Dinner
                </MenuItem>
                <MenuItem
                  sx={{ fontWeight: 200, fontSize: '13px' }}
                  value="All Day"
                >
                  All Day
                </MenuItem>
              </Select>
            </Box>
 <Box sx={{ mt: 1 }}>
              <Typography sx={{ fontSize: '14px', fontWeight: 500 }}>
                Floorplan
              </Typography>

              <Select
                multiple
                fullWidth
                value={selectedFloorplans}
                onChange={handleChangeSelectFloor}
                sx={{
                  my: 2,
                  borderRadius: '10px',
                  fontFamily: 'outfit',

                  fontSize: '13px',
                  border: '1px solid #ccc',
                }}
                displayEmpty
                inputProps={{
                  'aria-label': 'Without label',
                  style: {
                    fontSize: '13px',
                    borderRadius: '10px',
                    offset: ' 1px solid #737373',
                  },
                }}
              >
                {floorplan &&
                  floorplan?.map((plan, idx) => (
                    <MenuItem
                      key={idx}
                      value={plan?.Id}
                      sx={{ fontWeight: 200, fontSize: '13px' }}
                    >
                      {plan?.Name}
                    </MenuItem>
                  ))}
              </Select>
              <Box align="right">
                <Button
                  onClick={() => setSelectedFloorplans([])}
                  sx={{ py: 0, m: 0 }}
                >
                  Clear All
                </Button>
              </Box>
            </Box>
            <Box
              sx={{
                mt: 3,
                alignItems: 'center',
              }}
            >
              <Typography sx={{ fontSize: '14px', fontWeight: 500 }}>
                Opening Hours:
              </Typography>

              <Box
                sx={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                  columnGap: 2,
                }}
              >
                <Box sx={{ width: '45%' }}>
                  <Typography sx={{ fontSize: '12px', mt: 2, mb: 1 }}>
                    From:
                  </Typography>
                  <CustomInput
                    size="normal"
                    type="time"
                    value={from}
                    onChange={(e) => setFrom(e.target.value)}
                  />
                </Box>
                <Box sx={{ width: '45%' }}>
                  <Typography sx={{ fontSize: '12px', mt: 2, mb: 1 }}>
                    To:
                  </Typography>
                  <CustomInput
                    size="normal"
                    type="time"
                    value={to}
                    onChange={(e) => setTo(e.target.value)}
                  />
                </Box>
              </Box>

              <Box align="right" sx={{ mt: 4 }}>
                <Button
                  disabled={!to || !from || !restaurantType || !daysInWeek}
                  variant="contained"
                  fullWidth
                  sx={{
                    py: 2,
                    px: 4,
                    borderRadius: '10px',
                    textTransform: 'initial',
                    fontFamily: 'outfit',
                    fontWeight: 500,
                  }}
                  onClick={() => {
                    handleCreateReservationHour();
                  }}
                >
                  Save Changes
                </Button>
              </Box>
            </Box>
          </Box>
        </Box>
      </CustomModal>
    </>
  );
};

export default EditHour;
