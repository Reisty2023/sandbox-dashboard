import React, { useState, useEffect } from 'react';
import ReservationCard from '../Cards/ReservationCard';
import {
  Box,
  Typography,
  Grid,
  CircularProgress,
  LinearProgress,
  TextField,
  MenuItem,
  InputLabel,
} from '@mui/material';
import MuiAccordion from '@mui/material/Accordion';
import MuiAccordionSummary from '@mui/material/AccordionSummary';
import MuiAccordionDetails from '@mui/material/AccordionDetails';
import ExpandCircleDownOutlinedIcon from '@mui/icons-material/ExpandCircleDownOutlined';
import TourOutlinedIcon from '@mui/icons-material/TourOutlined';
import SquareIcon from '@mui/icons-material/Square';
import { styled } from '@mui/material/styles';
import { useLocation } from 'react-router-dom';
import { getEvent, getExperienceSold } from '../../../../service/api';
import { SlPhone } from "react-icons/sl";
import Person4OutlinedIcon from '@mui/icons-material/Person4Outlined';
import DateFilterDropdown from '../../../Common/DateFilterDropdown';
import SellIcon from '@mui/icons-material/Sell';

const Experiences = ({}) => {
  const [sortedUpcoming, setSortedUpcoming] = useState([]);
  const [expanded, setExpanded] = useState(false);

  const [isLoading, setIsLoading] = useState({
    sold: false,
    report: false,
    event: false,
  });

  const handleChange = () => {};

  const [reports, setReports] = useState(null);
  const [active_id, setActiveId] = useState(null);

  const [events, setEvents] = useState(null);
  const [selectedEvent, setSelectedEvent] = useState(null);
  const [reservationDate, setReservationDate] = useState({
    start: new Date().toISOString().split('T')[0],
    end: '',
  });
  const handleFilterValue = (newStart, newEnd) => {
    setReservationDate({ ...reservationDate, start: newStart, end: newEnd });
  };

  const handleGetExperienceSold = async () => {
    if (selectedEvent) {
      setIsLoading((prev) => ({ ...prev, sold: true }));
      await getExperienceSold(
        selectedEvent,
        reservationDate.start,
        reservationDate.end,
      )
        .then((res) => {
          if (res?.data?.status) {
            setReports(res?.data?.result);
          }
        })
        .catch((err) => {})
        .finally(() => {
          setIsLoading((prev) => ({ ...prev, sold: false }));
        });
    }
  };

  useEffect(() => {
    handleGetExperienceSold();
  }, [reservationDate.start, reservationDate.end, selectedEvent]);
  const handleGetEvent = async () => {
    setIsLoading((prev) => ({ ...prev, event: true }));
    await getEvent()
      .then((res) => {
        if (res?.data?.status) {
          const options = res?.data?.result;
          const formattedOptions = options.map((event) => ({
            label: event.EventName,
            value: event.EventId,
          }));
          setEvents(formattedOptions);
          setSelectedEvent(formattedOptions[0].value);
        }
      })
      .catch(() => {})
      .finally(() => {
        setIsLoading((prev) => ({ ...prev, event: false }));
      });
  };

  useEffect(() => {
    handleGetEvent();
  }, []);

  const location = useLocation();

  return (
    <>
      <Accordion
        expanded={expanded}
        onChange={() => setExpanded(!expanded)}
        sx={{ background: expanded ? '#1A1A1A' : '#333',  }}
      >
        <AccordionSummary
          aria-controls="panel1d-content"
          id="panel1d-header"
          sx={{ border: '0.5px solid #fff' }}
        >
          <Box
            sx={{
              width: '100%',
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
            }}
          >
            <Box sx={{ display: 'flex', columnGap: 2 }}>
              <SquareIcon
                sx={{ color: 'purple', width: '20px', height: '20px' }}
              />
              <Typography
                sx={{
                  color: '#fff',
                  fontWeight: 500,
                  fontSize: {
                    lg: '12px',
                    md: '12px',
                    sm: '12px',
                    xs: '10px',
                  },
                }}
              >
                EXPERIENCES
              </Typography>
            </Box>
            <Typography
              sx={{
                color: '#fff',
                fontWeight: 500,
                fontSize: {
                  lg: '12px',
                  md: '12px',
                  sm: '12px',
                  xs: '10px',
                },
              }}
            >
              { reports?.SoldTicketGuestDetails ? (
                `${ reports?.SoldTicketGuestDetails.length} guests`
              ) : (
                <CircularProgress size={20} />
              )}
            </Typography>
          </Box>
        </AccordionSummary>
        <AccordionDetails>
          <Box
            sx={{
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              mb: 2,
            }}
          >
            <div>
              {selectedEvent && (
                <TextField
                  sx={{
                    bgcolor: '#333',
                    borderRadius: '8px',
                    fontSize: '12px',
                  }}
                  placeholder="Select Events"
                  select
                  size="small"
                  fullWidth
                  value={selectedEvent}
                  onChange={(e) => setSelectedEvent(e.target.value)}
                  InputProps={{
                    style: {
                      borderRadius: '8px',
                      fontSize: '12px',
                    },
                  }}
                >
                  {events?.map((event, index) => (
                    <MenuItem
                      key={index}
                      value={event?.value}
                      sx={{ fontSize: '12px', py: 1 }}
                    >
                      {event?.label}
                    </MenuItem>
                  ))}
                </TextField>
              )}
            </div>

            <DateFilterDropdown
              handleFilterValue={handleFilterValue}
              outlined={true}
            />
          </Box>
          <Grid container spacing={2}>
            {!reports?.SoldTicketGuestDetails ||
            reports?.SoldTicketGuestDetails.length === 0 ? (
              <>
                <Box
                  sx={{
                    p: 4,
                    display: 'grid',
                    placeItems: 'center',
                    width: '100%',
                  }}
                >
                  {isLoading.sold && (
                    <Box sx={{ width: '40%', mb: 1 }}>
                      <LinearProgress />
                    </Box>
                  )}
                  <Typography sx={{ textAlign: 'center', color: '#fff' }}>
                    No Purchased Ticket
                  </Typography>
                </Box>
              </>
            ) : (
              reports?.SoldTicketGuestDetails &&
              reports?.SoldTicketGuestDetails.map((item, index) => (
                <Grid item lg={3} md={3} sm={6} xs={6} key={index}>
                  <Box
                    sx={{
                      p: 1,
                      border: `1px solid purple`,
                      borderRadius: 1,
                      height: '150px',
                      cursor: 'pointer',
                      display: 'flex',
                      overflow: 'hidden',
                      justifyContent: 'space-between',
                      flexDirection: 'column',
                      '&:hover': {
                        bgcolor: '#333',
                      },
                    }}
                  >
                    <Box
                      sx={{
                        display: 'flex',
                        alignItems: 'center',
                        columnGap: 2,
                        width: '100%',
                      }}
                    >
                      <SellIcon sx={{ color: '#fff', fontSize: '12px' }} />

                      <InputLabel
                        sx={{
                          color: '#fff',
                          fontWeight: 500,
                          fontSize: {
                            lg: '12px',
                            md: '12px',
                            sm: '12px',
                            xs: '10px',
                          },
                        }}
                      >
                        {item?.FullName ? item?.FullName : 'No Name'}
                      </InputLabel>
                    </Box>

                    <Box>
                      <Box
                        sx={{
                          display: 'flex',
                          alignItems: 'center',
                          columnGap: 2,
                          mt: 1,
                        }}
                      >
                        <TourOutlinedIcon
                          sx={{ color: '#565660', fontSize: '12px' }}
                        />
                        <Typography
                          sx={{
                            color: '#fff',
                            fontWeight: 400,
                            fontSize: {
                              lg: '12px',
                              md: '12px',
                              sm: '10px',
                              xs: '10px',
                            },
                          }}
                        >
                          {item?.TicketName ? item?.TicketName : '--'}
                        </Typography>
                      </Box>
                      <Box
                        sx={{
                          display: 'flex',
                          alignItems: 'center',
                          columnGap: 2,
                          mt: 1,
                        }}
                      >
                      <SlPhone  style={{ color: '#565660', fontSize: '12px' }}/>
                       
                        <Typography
                          sx={{
                            color: '#fff',
                            fontWeight: 400,
                            fontSize: {
                              lg: '12px',
                              md: '12px',
                              sm: '10px',
                              xs: '10px',
                            },
                          }}
                        >
                          {item?.PhoneNumber ? item?.PhoneNumber : '--'}
                        </Typography>
                      </Box>
                      <Box
                        sx={{
                          display: 'flex',
                          alignItems: 'center',
                          columnGap: 2,
                          mt: 1,
                        }}
                      >
                        <Person4OutlinedIcon sx={{ color: '#565660', fontSize: '12px' }} />
                        <Typography
                          sx={{
                            color: '#fff',
                            fontWeight: 400,
                            fontSize: {
                              lg: '12px',
                              md: '12px',
                              sm: '10px',
                              xs: '10px',
                            },
                          }}
                        >
                      {item?.Quantity
  ? `${item.Quantity} Guest${item.Quantity > 1 ? 's' : ''}`
  : '--'}
                        </Typography>
                      </Box>
                    </Box>
                  </Box>
                </Grid>
              ))
            )}
          </Grid>
        </AccordionDetails>
      </Accordion>
    </>
  );
};

export default Experiences;

export const Accordion = styled((props) => (
  <MuiAccordion disableGutters elevation={0} square {...props} />
))(({ theme }) => ({
  border: `1px solid ${theme.palette.divider}`,
  background: '#333',
  '&:not(:last-child)': {
    borderBottom: 0,
  },
  '&:before': {
    display: 'none',
  },
}));

export const AccordionSummary = styled((props) => (
  <MuiAccordionSummary
    expandIcon={
      <ExpandCircleDownOutlinedIcon
        sx={{ fontSize: '1.5rem', color: '#fff' }}
      />
    }
    {...props}
  />
))(({ theme }) => ({
  backgroundColor:
    theme.palette.mode === 'dark'
      ? 'rgba(255, 255, 255, .05)'
      : 'rgba(0, 0, 0, .03)',
  flexDirection: 'row-reverse',
  '& .MuiAccordionSummary-expandIconWrapper.Mui-expanded': {
    transform: 'rotate(180deg)',
  },
  '& .MuiAccordionSummary-content': {
    marginLeft: theme.spacing(1),
  },
}));

export const AccordionDetails = styled(MuiAccordionDetails)(({ theme }) => ({
  padding: theme.spacing(2),
  borderTop: '1px solid rgba(0, 0, 0, .125)',
}));
