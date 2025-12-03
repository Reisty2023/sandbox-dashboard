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
import { getFormattedDateTime } from '../../../../helpers/Format';

const ExperienceTable = () => {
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

  return (
    <>
      {(isLoading.sold || isLoading.report || isLoading.event) && <Loader />}

      <Box
        sx={{
          my: 3,
          px: 4,
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
        }}
      >
        <Box
          sx={{
            display: 'flex',
            alignItems: 'center',
            columnGap: 2,
          }}
        >
          <Box sx={{}}>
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
        </Box>
      </Box>
      <Box sx={{ px: 4 }}>
        <Grid container spacing={2}>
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
                    <TableCell>Ticket No.</TableCell>
                    <TableCell>Amount Made</TableCell>
                  </TableRow>
                </TableHead>
                <TableBody>
                  {reports?.SoldTicketGuestDetails.map((ticket, index) => (
                    <TableRow sx={{ bgcolor: '#333' }} key={index}>
                      <TableCell sx={{ color: '#ccc', fontSize: '12px' }}>
                        {getFormattedDateTime(ticket?.DateAdded)}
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
                        {ticket?.TicketName}
                      </TableCell>
                      <TableCell sx={{ color: '#ccc', fontSize: '12px' }}>
                        {ticket?.TicketNo}
                      </TableCell>
                      <TableCell sx={{ color: '#ccc', fontSize: '12px' }}>
                        ₦{parseFloat(ticket?.AmountPaid)?.toLocaleString()} - x
                        {ticket.Quantity}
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

export default ExperienceTable;
