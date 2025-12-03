import {
  Box,
  Grid,
  Typography,
  Button,
  IconButton,
  Divider,
  Skeleton,
} from '@mui/material';
import React, { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import CreateTicket from './CreateTicket';
import { deleteTicket, getAllTickets } from '../../../service/api';
import emptyImg from '../../../assets/img/emptyRes.svg';
import Loader from '../../Common/Loader';
import { Link } from 'react-router-dom';
import { RiEditBoxLine } from 'react-icons/ri';
import { TbTicketOff } from 'react-icons/tb';
import { useSnackbar } from 'notistack';
import EditTicket from './EditTicket';
import Header from '../Header';
import ReactQuill from 'react-quill';
import 'react-quill/dist/quill.snow.css';
import './editor.css';
import { formatDate2 } from '../../../helpers/Format';

const Ticket = () => {
  const { enqueueSnackbar } = useSnackbar();
  const { id, name } = useParams();
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(false);

  const handleAlert = (variant, message) => {
    enqueueSnackbar(message, { variant });
  };

  const handleGetTickets = async () => {
    setLoading(true);
    await getAllTickets(id)
      .then((res) => {
        setLoading(false);
        setData(res?.data?.result);
      })
      .catch((err) => {
        setLoading(false);
      });
  };

  useEffect(() => {
    handleGetTickets();
  }, []);

  const handleDelete = async (TicketId) => {
    setLoading(true);
    await deleteTicket(TicketId)
      .then((res) => {
        setLoading(false);
        if (res.data.status) {
          handleAlert('success', ` Ticket, deleted successfully`);

          handleGetTickets();
        }
      })
      .catch((err) => {
        setLoading(false);

        // handleAlert("error", `${err.message} `);
      });
  };

  const firstItem = Array.isArray(data) ? data[0] : data || {};
  const {
    EventName,
    EventImage,
    Description,
    EventTime,
    EventDate,
    RecurringDays,
    DurationFrom,
    DurationTo,
    IsTicketed,
    BookingBuffer,
    Tickets,
  } = firstItem;

  return (
    <>
      {loading && <Loader />}

      <Header title={`${name} - Event Details & Tickets`}>
        <Box sx={{ display: 'flex', alignItems: 'center', columnGap: 2 }}>
          <Link to="/dashboard/experience">
            <Button
              variant="outlined"
              sx={{ width: '100px', borderRadius: '10px', height: '45px' }}
            >
              Back
            </Button>
          </Link>
          {IsTicketed && <CreateTicket action={handleGetTickets} id={id} />}
        </Box>
      </Header>

      <Box sx={{ mt: 2, px: 3 }}>
        {loading ? (
          <>
            <Box sx={{ display: 'flex', columnGap: 2 }}>
              <Skeleton
                variant="rectangle"
                height={200}
                width={'50%'}
                animation="wave"
              />
              <Skeleton
                variant="rectangle"
                height={300}
                width={'50%'}
                animation="wave"
              />
            </Box>
          </>
        ) : (
          <Box>
            <Divider textAlign="left">
              {' '}
              <Typography
                sx={{ fontFamily: 'optima', fontSize: '18px', fontWeight: 700 }}
              >
                Event Details
              </Typography>
            </Divider>

            <Box sx={{ mt: 2, display: 'flex', columnGap: 4 }}>
              <Box
                sx={{
                  height: '180px',
                  backgroundImage: `url('${EventImage}')`,
                  backgroundSize: 'cover',
                  backgroundPosition: 'center',
                  p: 2,
                  borderRadius: '5px',
                  width: '40%',
                }}
              />
              <Box sx={{ flex: 1 }}>
                <Typography
                  sx={{
                    fontFamily: 'optima',
                    fontWeight: 700,
                    fontSize: '25px',
                  }}
                >
                  {EventName}
                </Typography>

                <Box sx={{ mt: 2 }}>
                  {RecurringDays > 0 ? (
                    <Box
                      sx={{
                        display: 'flex',
                        alignItems: 'center',
                        columnGap: 2,
                      }}
                    >
                      <Typography sx={{ color: '	#d1d1d6', width: '15%' }}>
                        Event Days:
                      </Typography>
                      <Typography sx={{ color: '	#d1d1d6' }}>
                        {bitmaskToDays(RecurringDays)?.join(', ')}
                      </Typography>
                    </Box>
                  ) : (
                    <Box
                      sx={{
                        display: 'flex',
                        alignItems: 'center',
                        columnGap: 2,
                      }}
                    >
                      <Typography sx={{ color: '	#d1d1d6', width: '15%' }}>
                        Event Date:
                      </Typography>
                      <Typography sx={{ color: '	#d1d1d6' }}>
                        {formatDate2(EventDate)}
                      </Typography>
                    </Box>
                  )}

                  {IsTicketed && (
                    <Box
                      sx={{
                        display: 'flex',
                        alignItems: 'center',
                        columnGap: 2,
                        mt: 0.8,
                      }}
                    >
                      <Typography sx={{ color: '	#d1d1d6', width: '15%' }}>
                        Event Time:
                      </Typography>
                      <Typography sx={{ color: '	#d1d1d6' }}>
                        {EventTime}
                      </Typography>
                    </Box>
                  )}
                  {!IsTicketed && (
                    <Box
                      sx={{
                        display: 'flex',
                        alignItems: 'center',
                        columnGap: 2,
                        mt: 0.8,
                      }}
                    >
                      <Typography sx={{ color: '	#d1d1d6', width: '15%' }}>
                        Duration:
                      </Typography>
                      <Typography sx={{ color: '	#d1d1d6' }}>
                        {DurationFrom} - {DurationTo}
                      </Typography>
                    </Box>
                  )}
                  <Box
                    sx={{
                      display: 'flex',
                      alignItems: 'center',
                      columnGap: 2,
                      mt: 0.8,
                    }}
                  >
                    <Typography sx={{ color: '	#d1d1d6', width: '15%' }}>
                      Event Type:
                    </Typography>
                    <Typography sx={{ color: '	#d1d1d6', fontWeight: 500 }}>
                      {RecurringDays > 0 ? 'Recurring Event' : 'One-Time Event'}
                    </Typography>
                  </Box>
                  <Box
                    sx={{
                      display: 'flex',
                      alignItems: 'center',
                      columnGap: 2,
                      mt: 0.8,
                    }}
                  >
                    <Typography sx={{ color: '	#d1d1d6', width: '15%' }}>
                      IsTicketed:
                    </Typography>
                    <Typography sx={{ color: '	#d1d1d6', fontWeight: 500 }}>
                      {IsTicketed ? 'Yes' : 'No'}
                    </Typography>
                  </Box>
                  {BookingBuffer && (
                    <Box
                      sx={{
                        display: 'flex',
                        alignItems: 'center',
                        columnGap: 2,
                        mt: 0.8,
                      }}
                    >
                      <Typography sx={{ color: '	#d1d1d6', width: '15%' }}>
                        Booking Buffer:
                      </Typography>
                      <Typography sx={{ color: '	#d1d1d6', fontWeight: 500 }}>
                        {BookingBuffer}
                      </Typography>
                    </Box>
                  )}
                </Box>
                <Box sx={{ mt: 2 }}>
                  <ReactQuill
                    readOnly={true}
                    value={Description}
                    className="editor"
                    theme="snow"
                  />
                </Box>
              </Box>
            </Box>
          </Box>
        )}

        <Divider textAlign="left" sx={{ mt: 4, mb: 2 }}>
          {' '}
          <Typography
            sx={{ fontFamily: 'optima', fontSize: '18px', fontWeight: 700 }}
          >
            Tickets
          </Typography>
        </Divider>
        {!Tickets || Tickets.length === 0 ? (
          <>
            <Box
              sx={{
                width: '100%',
                height: '400px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                flexDirection: 'column',
              }}
            >
              <img src={emptyImg} alt="empty_icon" />
              <Typography sx={{ mt: 2, color: '#fff', fontWeight: 600 }}>
                No Ticket Available
              </Typography>
            </Box>
          </>
        ) : (
          <>
            <Grid container spacing={2}>
              {Tickets?.map((item, index) => (
                <Grid item md={3} sm={6} xs={12} key={index}>
                  <Box
                    sx={{
                      bgcolor: '#1a1a1a',
                      p: 1,
                      background: `url('${data[0]?.EventImage}')`,
                      backgroundSize: 'cover',
                    }}
                  >
                    <Box
                      sx={{
                        p: 2,
                        bgcolor: '#1a1a1a',
                        display: 'flex',
                        justifyContent: 'space-between',
                        alignItems: 'center',
                      }}
                    >
                      <Typography
                        sx={{
                          color: '#fff',
                          fontWeight: 500,
                          textAlign: 'left',
                        }}
                      >
                        {item?.TicketName}
                      </Typography>
                      <Box>
                        <EditTicket
                          action={handleGetTickets}
                          data={item}
                          id={item?.TicketId}
                        />
                        <IconButton
                          onClick={() => handleDelete(item?.TicketId)}
                        >
                          <TbTicketOff
                            style={{ color: '#BC172F', fontSize: '15px' }}
                          />
                        </IconButton>
                      </Box>
                    </Box>
                    <Box
                      sx={{
                        height: '200px',
                        backdropFilter: 'blur(5px)',
                        backgroundColor: '#333333b7',
                        px: 2,
                        py: 1,
                      }}
                    >
                      <Typography
                        sx={{
                          color: '#fff',
                          fontSize: '12px',
                          fontWeight: 400,
                          textDecoration: 'underline',
                        }}
                      >
                        Description
                      </Typography>
                      <Box sx={{ mt: 0, height: '32px' }}>
                        {item?.TicketDescription?.length > 105 ? (
                          <Typography
                            sx={{
                              color: '#fff',
                              fontSize: '10px',
                              lineHeight: '15px',
                              fontWeight: 400,
                            }}
                          >
                            {item?.TicketDescription.slice(0, 105)}...
                          </Typography>
                        ) : (
                          <Typography
                            sx={{
                              fontWeight: 400,
                              color: '#fff',
                              fontSize: '10px',
                              lineHeight: '15px',
                            }}
                          >
                            {item?.TicketDescription}
                          </Typography>
                        )}
                      </Box>

                      <Box
                        sx={{
                          p: 1,
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                        }}
                      >
                        <Box sx={{ borderRight: '1px solid #fff', pr: 3 }}>
                          <Typography
                            sx={{
                              fontSize: '10px',
                              fontWeight: 400,
                              color: '#ccc',
                            }}
                          >
                            Total Ticket
                          </Typography>
                          <Typography
                            sx={{
                              fontSize: '13px',
                              fontWeight: 500,
                              color: '#fff',
                              mt: -1,
                              textAlign: 'right',
                            }}
                          >
                            {item?.TotalTicket}
                          </Typography>
                          <Typography
                            sx={{
                              fontSize: '10px',
                              fontWeight: 400,
                              color: '#ccc',
                            }}
                          >
                            Ticket Price
                          </Typography>
                          <Typography
                            sx={{
                              fontSize: '13px',
                              fontWeight: 500,
                              color: '#fff',
                              mt: -1,
                              textAlign: 'right',
                            }}
                          >
                            {item?.TicketPrice.toLocaleString()}
                          </Typography>
                        </Box>
                        <Box sx={{ pl: 3 }}>
                          <Typography
                            sx={{
                              fontSize: '10px',
                              fontWeight: 400,
                              color: '#ccc',
                            }}
                          >
                            Ticket Sold
                          </Typography>
                          <Typography
                            sx={{
                              fontSize: '13px',
                              fontWeight: 500,
                              color: '#fff',
                              mt: -1,
                              textAlign: 'left',
                            }}
                          >
                            {item?.TicketBought}
                          </Typography>
                          <Typography
                            sx={{
                              fontSize: '10px',
                              fontWeight: 400,
                              color: '#ccc',
                            }}
                          >
                            Ticket Left
                          </Typography>
                          <Typography
                            sx={{
                              fontSize: '13px',
                              fontWeight: 500,
                              color: '#fff',
                              mt: -1,
                              textAlign: 'left',
                            }}
                          >
                            {item?.TicketLeft}
                          </Typography>
                        </Box>
                      </Box>
                    </Box>
                  </Box>
                </Grid>
              ))}
            </Grid>
          </>
        )}
      </Box>
    </>
  );
};

export default Ticket;

function bitmaskToDays(bitmask) {
  const daysMap = {
    1: 'Sun',
    2: 'Mon',
    4: 'Tue',
    8: 'Wed',
    16: 'Thu',
    32: 'Fri',
    64: 'Sat',
  };

  return Object.keys(daysMap)
    .map(Number) // Convert keys to numbers
    .filter((dayBit) => (bitmask & dayBit) !== 0) // Check which bits are set
    .map((dayBit) => daysMap[dayBit]); // Get corresponding day names
}
