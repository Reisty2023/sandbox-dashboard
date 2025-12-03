import React, { useEffect, useState } from 'react';

import {
  Box,
  Grid,
  Typography,
  Button,
  TextField,
  MenuItem,
  InputAdornment,
  Table,
  TableHead,
  TableRow,
  TableCell,
  TableBody,
} from '@mui/material';
import { CgArrowLongLeft } from 'react-icons/cg';
import { Link } from 'react-router-dom';

import ReGraph from '../../Dashboard/AppWidget/Chart/ReGraph';
import searchIcon from '../../../../assets/Icons/search.svg';
import {
  getEvent,
  getExperienceReport,
  getExperienceSold,
} from '../../../../service/api';
import Loader from '../../../Common/Loader';
import DateFilterDropdown from '../../../Common/DateFilterDropdown';
import {
  formatDateTime,
  getFormattedDateTime,
} from '../../../../helpers/Format';
import TicketGraph from './TicketGraph';
import { RsButton } from '../../ui';
import { TbFileTypeCsv } from 'react-icons/tb';
import CsvExport from '../../../Common/CsvExport';

const AdvancedExperience = () => {
  const [events, setEvents] = useState(null);
  const [values, setValues] = useState(null);

  const [reports, setReports] = useState(null);
  const [selectedEvent, setSelectedEvent] = useState(null);

  const [reservationDate, setReservationDate] = useState({
    start: new Date().toISOString().split('T')[0],
    end: '',
  });
  const handleFilterValue = (newStart, newEnd) => {
    setReservationDate({ ...reservationDate, start: newStart, end: newEnd });
  };

  const [isLoading, setIsLoading] = useState({
    sold: false,
    report: false,
    event: false,
  });

  const handleGetExperienceReport = async () => {
    setIsLoading((prev) => ({ ...prev, report: true }));
    await getExperienceReport(reservationDate?.start, reservationDate.end)
      .then((res) => {
        if (res?.data?.status) {
          setValues(res?.data?.result);
        }
      })
      .catch((err) => {})
      .finally(() => {
        setIsLoading((prev) => ({ ...prev, report: false }));
      });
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

  useEffect(() => {
    handleGetExperienceReport();
    handleGetExperienceSold();
  }, [reservationDate.start, reservationDate.end, selectedEvent]);

  const currentEvent = events
    ? events.filter((e) => e.value === selectedEvent)[0]?.label
    : '';
  console.log(selectedEvent, currentEvent, 'EVENT');
  return (
    <>
      {(isLoading.sold || isLoading.report || isLoading.event) && <Loader />}
      <Box
        sx={{
          bgcolor: '#1a1a1a',
          border: '0.5px solid #dedede',
          py: 1,
          px: 4,
          borderLeft: '0px',
        }}
      >
        <Link to={`/dashboard/advanced-reports`}>
          <Button startIcon={<CgArrowLongLeft style={{ color: '#fff' }} />}>
            {' '}
            <Typography
              sx={{ color: '#fff', fontWeight: 500, fontFamily: 'optima' }}
            >
              Advanced Reports
            </Typography>
          </Button>
        </Link>
      </Box>

      <Box
        sx={{
          my: 3,
          px: 4,
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
        }}
      >
        <Typography>Experiences</Typography>
        <Box
          sx={{
            display: 'flex',
            alignItems: 'center',
            columnGap: 2,
            width: '60%',
            justifyContent: 'end',
          }}
        >
          <Box sx={{ width: '50%' }}>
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
          </Box>
          <Box sx={{}}>
            <DateFilterDropdown
              handleFilterValue={handleFilterValue}
              outlined={true}
            />
          </Box>
          {reports?.SoldTicketGuestDetails.length > 0 && (
            <CsvExport
              data={reports?.SoldTicketGuestDetails}
              name="Experiences Reports"
            />
          )}
        </Box>
      </Box>
      <Box sx={{ px: 4 }}>
        <Grid container spacing={2}>
          <Grid item md={4}>
            <Box
              sx={{
                bgcolor: 'background.paper',
                boxShadow:
                  'rgba(50, 50, 93, 0.25) 0px 30px 60px -12px, rgba(0, 0, 0, 0.3) 0px 18px 36px -18px',
                p: 3,
                borderRadius: '10px',
                height: '135px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                boxSizing: 'border-box',
              }}
            >
              <Box>
                <Typography sx={{ fontSize: '13px', fontWeight: 400 }}>
                  Total experiences
                </Typography>
                <Typography
                  sx={{
                    fontFamily: 'optima',
                    fontSize: '16px',
                    fontWeight: 400,
                    mt: 1,
                  }}
                >
                  {values?.TotalExperience?.toLocaleString()}
                </Typography>
              </Box>
            </Box>
          </Grid>
          <Grid item md={4}>
            <Box
              sx={{
                bgcolor: 'background.paper',
                boxShadow:
                  'rgba(50, 50, 93, 0.25) 0px 30px 60px -12px, rgba(0, 0, 0, 0.3) 0px 18px 36px -18px',
                p: 3,
                borderRadius: '10px',
                height: '135px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                boxSizing: 'border-box',
              }}
            >
              <Box>
                <Typography sx={{ fontSize: '14px', fontWeight: 400 }}>
                  Total tickets sold
                </Typography>
                <Typography
                  sx={{
                    fontFamily: 'optima',
                    fontSize: '16px',
                    fontWeight: 400,
                    mt: 1,
                  }}
                >
                  {values?.TotalTicketSold}
                </Typography>
              </Box>
            </Box>
          </Grid>
          <Grid item md={4}>
            <Box
              sx={{
                bgcolor: 'background.paper',
                boxShadow:
                  'rgba(50, 50, 93, 0.25) 0px 30px 60px -12px, rgba(0, 0, 0, 0.3) 0px 18px 36px -18px',
                p: 3,
                borderRadius: '10px',
                height: '135px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                boxSizing: 'border-box',
              }}
            >
              <Box>
                <Typography sx={{ fontSize: '14px', fontWeight: 400 }}>
                  Total party size
                </Typography>
                <Typography
                  sx={{
                    fontFamily: 'optima',
                    fontSize: '16px',
                    fontWeight: 400,
                    mt: 1,
                  }}
                >
                  {values?.TotalPartySize}
                </Typography>
              </Box>
            </Box>
          </Grid>

          <Grid item md={12}>
            <Box sx={{ p: 3, bgcolor: '#1a1a1a', borderRadius: '10px' }}>
              <Box
                sx={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                  width: '100%',
                }}
              >
                <Typography sx={{ fontSize: '13px', color: '#fff' }}>
                  Tickets sold
                </Typography>
              </Box>
              <Box sx={{ mt: 2 }}>
                <TicketGraph data={reports?.SoldTicketAnalyses} />
              </Box>
            </Box>
          </Grid>
          <Grid item md={12}>
            <Box
              sx={{
                bgcolor: 'background.paper',
                borderRadius: '10px',
                p: 3,
                boxSizing: 'border-box',
                boxShadow:
                  'rgba(50, 50, 93, 0.25) 0px 30px 60px -12px, rgba(0, 0, 0, 0.3) 0px 18px 36px -18px',
              }}
            >
              <Box
                sx={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                }}
              >
                <Typography sx={{ fontWeight: 500, fontSize: '14px' }}>
                  Experiences Overview
                </Typography>
                <Box
                  sx={{ display: 'flex', alignItems: 'center', columnGap: 2 }}
                >
                  <TextField
                    size="small"
                    sx={{ width: '300px' }}
                    placeholder="Search experiences"
                    InputProps={{
                      startAdornment: (
                        <InputAdornment>
                          <img
                            src={searchIcon}
                            style={{ marginRight: '8px' }}
                          />
                        </InputAdornment>
                      ),
                      style: {
                        borderRadius: '8px',

                        fontSize: '12px',
                      },
                    }}
                  />
                </Box>
              </Box>
              <Table sx={{ mt: 2 }}>
                <TableHead sx={{ bgcolor: '#262626', borderRadius: '5px' }}>
                  <TableRow>
                    <TableCell sx={{ color: '#ccc' }}>Date</TableCell>
                    <TableCell sx={{ color: '#ccc' }}>Purchased By</TableCell>
                    <TableCell sx={{ color: '#ccc' }}>Email</TableCell>
                    <TableCell sx={{ color: '#ccc' }}>Phone Number</TableCell>
                    <TableCell>Name of experience</TableCell>
                    <TableCell>Party size</TableCell>
                    <TableCell>Amount Made</TableCell>
                  </TableRow>
                </TableHead>
                <TableBody>
                  {reports?.SoldTicketGuestDetails.map((ticket, index) => (
                    <TableRow sx={{ bgcolor: '#333' }} key={index}>
                      <TableCell sx={{ color: '#ccc', fontSize: '12px' }}>
                        {formatDateTime(ticket?.DateAdded)}
                      </TableCell>
                      <TableCell sx={{ color: '#ccc', fontSize: '12px' }}>
                        {ticket?.FullName}
                      </TableCell>
                      <TableCell sx={{ color: '#ccc', fontSize: '12px' }}>
                        {ticket?.Email}
                      </TableCell>
                      <TableCell sx={{ color: '#ccc', fontSize: '12px' }}>
                        {ticket?.PhoneNumber}
                      </TableCell>
                      <TableCell sx={{ color: '#ccc', fontSize: '12px' }}>
                        {currentEvent}
                      </TableCell>
                      <TableCell sx={{ color: '#ccc', fontSize: '12px' }}>
                        {ticket?.Quantity}
                      </TableCell>
                      <TableCell sx={{ color: '#ccc', fontSize: '12px' }}>
                        ₦{parseFloat(ticket?.AmountPaid)?.toLocaleString()}
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </Box>
          </Grid>
        </Grid>
      </Box>
    </>
  );
};

export default AdvancedExperience;

//  {
//               "FullName": "KEEN KEEN",
//               "PhoneNumber": "08162251658",
//               "Email": "Kehindepaul0372@gmail.com",
//               "TicketName": "Singles Ticket ",
//               "TicketNo": "SIN-20250530-0001",
//               "Quantity": 1,
//               "AmountPaid": 100.00000000000000000000000000,
//               "DateAdded": "2025-05-30 05:37:01"
//           }
