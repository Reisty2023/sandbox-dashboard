import React, { useEffect, useState } from 'react';
import {
  Avatar,
  Box,
  Button,
  Grid,
  IconButton,
  Typography,
  Chip,
  Table,
  TableHead,
  TableRow,
  TableCell,
  TableBody,
  Divider,
  CircularProgress,
  LinearProgress,
} from '@mui/material';

import { IoMailOutline } from 'react-icons/io5';
import { FiPhone } from 'react-icons/fi';
import { AiOutlineClockCircle } from 'react-icons/ai';
import { CgProfile } from 'react-icons/cg';
import { BiMessageSquareEdit } from 'react-icons/bi';

import { useSnackbar } from 'notistack';

import DeleteGuest from './DeleteGuest';
import InternalNotes from '../../RManagement/Notes/InternalNotes';
import EditGuest from './EditGuest';
import AddTags from './AddTags';
import coinAnime from '../../../../assets/anime/coin.json';
import Lottie from 'react-lottie';

const AdvancedGuestOutlet = ({ datas, action, isLoading, outletData }) => {
  const [chipData, setChipData] = React.useState([]);

  const handleDelete = (chipToDelete) => () => {
    setChipData((chips) =>
      chips.filter((chip) => chip.key !== chipToDelete.key),
    );
  };

  const [selectedButton, setSelectedButton] = useState(1);

  const defaultOptions = {
    loop: true,
    autoplay: true,
    animationData: coinAnime,
    rendererSettings: {
      preserveAspectRatio: 'xMidYMid slice',
    },
  };

  const { enqueueSnackbar } = useSnackbar();
  const handleAlert = (variant, message) => {
    // variant could be success, error, warning, info, or default
    enqueueSnackbar(message, { variant });
  };
  const colors = [
    '#FF6B6B',
    '#6BCB77',
    '#4D96FF',
    '#C0AFFF',
    '#FF9CEE',
    '#FFAB76',
    '#3F9996',
    '#9EB25B',
    '#E6A147',
  ];

  const getRandomColor = () => {
    return colors[Math.floor(Math.random() * colors.length)];
  };

  const [coloredTags, setColoredTags] = useState([]);

  console.log(outletData, 'ADVANCED DATA');

  useEffect(() => {
    if (datas) {
      const Tags = datas?.Tags?.map((tag) => ({
        ...tag,
        bgColor: getRandomColor(),
      }));

      setColoredTags(Tags);
    }
  }, [datas, outletData]);

  console.log(datas, 'OUTLET');

  return (
    <>
      <Box sx={{}}>
        <Box
          sx={{
            px: { md: 4, xs: 2 },
            py: 0,
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            borderBottom: '0.3px solid',
            borderColor: 'text.primary',
          }}
        >
          <Typography
            sx={{ fontWeight: 500, fontSize: '14px', fontFamily: 'optima' }}
          >{`${outletData?.FirstName} ${outletData?.LastName}`}</Typography>
          <Box sx={{}}>
            <IconButton
              onClick={() => setSelectedButton(1)}
              sx={{
                borderRight: '0.5px solid ',
                borderLeft: '0.5px solid ',
                borderColor: 'text.primary',
                borderRadius: 0,
                p: 2,
                color: 'text.primary',
                '&:hover': {
                  background: 'background.card',
                  color: 'text.primary',
                },
                ...(selectedButton === 1 && {
                  background: 'background.card',
                  color: 'primary.main',
                }),
              }}
            >
              <CgProfile style={{ fontSize: '20px' }} />
            </IconButton>
            <IconButton
              onClick={() => setSelectedButton(2)}
              sx={{
                // borderRight: "0.5px solid #fff",
                borderRadius: 0,

                pl: 2,
                color: 'text.primary',
                '&:hover': {
                  background: 'background.card',
                  color: 'text.primary',
                },
                ...(selectedButton === 2 && {
                  background: 'background.card',
                  color: 'primary.main',
                }),
              }}
            >
              {isLoading ? (
                <CircularProgress size={20} />
              ) : (
                <AiOutlineClockCircle style={{ fontSize: '18px' }} />
              )}
            </IconButton>
          </Box>
        </Box>
        <Box
          sx={{
            bgcolor: 'background.card',
            p: 2,
            m: { md: 4, sm: 2.5, xs: 1 },
            boxShadow:
              'rgba(0, 0, 0, 0.05) 0px 6px 24px 0px, rgba(0, 0, 0, 0.08) 0px 0px 0px 1px',
            borderRadius: '8px',
          }}
        >
          <Box sx={{ display: 'flex', justifyContent: 'space-between' }}>
            <Box sx={{ display: 'flex', alignItems: 'center', columnGap: 3 }}>
              <Avatar
                sx={{
                  bgcolor: '#d9d9d9',
                  color: '#000',
                  height: '80px',
                  width: '80px',
                  fontFamily: 'outfit',
                  fontSize: '30px',
                }}
              >
                {`${outletData?.FirstName?.charAt(0)}${
                  outletData?.LastName?.charAt(0) || ''
                }`}
              </Avatar>
              <Box sx={{ display: 'flex', columnGap: 3 }}>
                <Box>
                  <Typography sx={{ fontWeight: 700 }}>
                    {`${outletData?.FirstName} ${outletData?.LastName || ''} `}
                  </Typography>
                  <Box
                    sx={{
                      display: 'flex',
                      alignItems: 'center',
                      columnGap: 1,
                      mt: 1,
                    }}
                  >
                    <IoMailOutline style={{}} />
                    <Typography sx={{ fontSize: '12px' }}>{`${
                      outletData?.EmailAddress || 'Not provided'
                    }`}</Typography>
                  </Box>
                  <Box
                    sx={{
                      display: 'flex',
                      alignItems: 'center',
                      columnGap: 1,
                      mt: 0,
                    }}
                  >
                    <FiPhone style={{}} />
                    <Typography sx={{ fontSize: '12px' }}>
                      {`${outletData?.PhoneNumber}`}{' '}
                    </Typography>
                  </Box>
                </Box>

                {outletData?.ReservationAvailablePoint > 0.1 && (
                  <Box
                    sx={{
                      display: { sm: 'flex', xs: 'none' },
                      alignItems: 'center',
                    }}
                  >
                    <Lottie options={defaultOptions} width={70} height={70} />
                    <Typography
                      sx={{
                        fontFamily: 'optima',
                        fontWeight: 700,
                        fontSize: '16px',
                        ml: -1,
                      }}
                    >
                      {outletData?.ReservationAvailablePoint}
                    </Typography>
                  </Box>
                )}
              </Box>
            </Box>
            <Box>
              <EditGuest guest={outletData} callback={action} />
            </Box>
          </Box>
          <Divider sx={{ borderColor: '#ccc', my: 1 }} />
          <Box sx={{ display: 'flex', justifyContent: 'space-between' }}>
            <Typography
              className="three-line-ellipsis"
              sx={{ width: '65%', fontSize: '12px' }}
            >
              {outletData?.InternalNote || (
                <span style={{ color: '#ccccccb7' }}>
                  No internal note available. Click the edit button to add or
                  modify.
                </span>
              )}
            </Typography>
            <Box>
              <InternalNotes
                value={outletData?.InternalNote || ''}
                id={outletData?.Id}
                guest={true}
                action={action}
              >
                <IconButton>
                  <BiMessageSquareEdit style={{ fontSize: '25px' }} />
                </IconButton>
              </InternalNotes>
            </Box>
          </Box>
          <Divider sx={{ my: 2 }} />
          <Box
            sx={{
              mt: 2,
              display: 'flex',
              columnGap: 2,
              flexWrap: 'wrap',
              alignItems: 'center',
            }}
          >
            {coloredTags.map((data) => {
              return (
                <Chip
                  key={data.Id}
                  label={data?.Name}
                  // onDelete={
                  //   data.label === "React" ? undefined : handleDelete(data?.Id)
                  // }
                  sx={{
                    color: 'inherit',
                    background: data.bgColor,
                    fontSize: '10px',
                    fontFamily: 'outfit',
                    mb: 1,
                  }}
                />
              );
            })}
            <AddTags
              name={`${outletData?.FirstName} ${outletData?.LastName}`}
              data={outletData}
              callback={action}
            />
          </Box>
        </Box>
        {selectedButton === 1 ? (
          <>
            <Box sx={{ mt: { md: 5, xs: 4 }, px: { md: 4, sm: 2, xs: 1 } }}>
              <Typography sx={{ fontWeight: 500 }}>
                Contact Information
              </Typography>
              <Box
                sx={{
                  mt: 2,
                  bgcolor: 'background.card',
                  borderRadius: 2,
                  px: 0,
                  py: 4,
                  borderRadius: '8px',
                  boxShadow:
                    'rgba(0, 0, 0, 0.05) 0px 6px 24px 0px, rgba(0, 0, 0, 0.08) 0px 0px 0px 1px',
                }}
              >
                <Grid
                  container
                  sx={{
                    borderBottom: '0.5px solid ',
                    borderColor: 'text.primary',
                    px: 3,
                  }}
                >
                  <Grid item md={6} xs={4}>
                    <Typography
                      sx={{
                        fontSize: '12px',
                        fontWeight: 400,
                      }}
                    >
                      First Name
                    </Typography>
                  </Grid>
                  <Grid item md={6} xs={8}>
                    <Typography
                      sx={{
                        fontSize: '12px',
                        fontWeight: 400,
                      }}
                    >{`${outletData?.FirstName || 'Not provided'} `}</Typography>
                  </Grid>
                </Grid>
                <Grid
                  container
                  sx={{
                    borderBottom: '0.5px solid ',
                    borderColor: 'text.primary',
                    px: 3,
                    py: 2,
                  }}
                >
                  <Grid item md={6} xs={4}>
                    <Typography
                      sx={{
                        fontSize: '12px',
                        fontWeight: 400,
                      }}
                    >
                      Last Name
                    </Typography>
                  </Grid>
                  <Grid item md={6} xs={8}>
                    <Typography
                      sx={{
                        fontSize: '12px',
                        fontWeight: 400,
                      }}
                    >{`${outletData?.LastName || 'Not provided'}`}</Typography>
                  </Grid>
                </Grid>
                <Grid
                  container
                  sx={{
                    borderBottom: '0.5px solid ',
                    borderColor: 'text.primary',
                    px: 3,
                    py: 2,
                  }}
                >
                  <Grid item md={6} xs={4}>
                    <Typography
                      sx={{
                        fontSize: '12px',
                        fontWeight: 400,
                      }}
                    >
                      Phone Number
                    </Typography>
                  </Grid>
                  <Grid item md={6} xs={8}>
                    <Typography
                      sx={{
                        fontSize: '12px',
                        fontWeight: 400,
                      }}
                    >{`${outletData?.PhoneNumber || 'Not provided'}`}</Typography>
                  </Grid>
                </Grid>
                <Grid
                  container
                  sx={{
                    borderBottom: '0.5px solid ',
                    borderColor: 'text.primary',
                    px: 3,
                    py: 2,
                  }}
                >
                  <Grid item md={6} xs={4}>
                    <Typography
                      sx={{
                        fontSize: '12px',
                        fontWeight: 400,
                      }}
                    >
                      Email Address
                    </Typography>
                  </Grid>
                  <Grid item md={6} xs={8}>
                    <Typography
                      sx={{
                        fontSize: '12px',
                        fontWeight: 400,
                      }}
                    >{`${outletData?.EmailAddress || 'Not provided'}`}</Typography>
                  </Grid>
                </Grid>
              </Box>
            </Box>

            <Box sx={{ mt: 5, px: { md: 4, sm: 2, xs: 1 } }}>
              <Typography sx={{ fontWeight: 500 }}>Notable Dates</Typography>
              <Box
                sx={{
                  mt: 2,
                  px: 0,
                  py: 4,
                  bgcolor: 'background.card',

                  borderRadius: '8px',
                  boxShadow:
                    'rgba(0, 0, 0, 0.05) 0px 6px 24px 0px, rgba(0, 0, 0, 0.08) 0px 0px 0px 1px',
                }}
              >
                <Grid
                  container
                  sx={{
                    borderBottom: '0.5px solid ',
                    borderColor: 'text.primary',
                    px: 3,
                    py: 2,
                  }}
                >
                  <Grid item md={6} xs={4}>
                    <Typography
                      sx={{
                        fontSize: '12px',
                        fontWeight: 400,
                      }}
                    >
                      Birthday
                    </Typography>
                  </Grid>
                  <Grid item md={6} xs={8}>
                    <Typography
                      sx={{
                        fontSize: '12px',
                        fontWeight: 400,
                      }}
                    >
                      {isLoading ? (
                        <LinearProgress sx={{width:'100px'}} />
                      ) : (
                        `${datas?.Birthday ? datas?.Birthday : 'No Birthday'}`
                      )}
                    </Typography>
                  </Grid>
                </Grid>
                <Grid
                  container
                  sx={{
                    borderBottom: '0.5px solid ',
                    borderColor: 'text.primary',
                    px: 3,
                    py: 2,
                  }}
                >
                  <Grid item md={6} xs={4}>
                    <Typography
                      sx={{
                        fontSize: '12px',
                        fontWeight: 400,
                      }}
                    >
                      Anniversary
                    </Typography>
                  </Grid>
                  <Grid item md={6} xs={8}>
                    <Typography
                      sx={{
                        fontSize: '12px',
                        fontWeight: 400,
                      }}
                    >{`${
                      outletData?.WeddingAnniversary
                        ? outletData?.WeddingAnniversary
                        : 'No Anniversary'
                    }`}</Typography>
                  </Grid>
                </Grid>
              </Box>
            </Box>
          </>
        ) : (
          <>
            <Box sx={{ mt: 3, px: 4 }}>
              <Box>
                <Typography
                  sx={{
                    fontSize: '16px',
                    fontWeight: 500,
                  }}
                >
                  Visit History
                </Typography>
                <Box sx={{ mt: 2 }}>
                  <Table
                    sx={{
                      borderRadius: '8px',
                      bgcolor: 'background.card',

                      boxShadow:
                        'rgba(0, 0, 0, 0.05) 0px 6px 24px 0px, rgba(0, 0, 0, 0.08) 0px 0px 0px 1px',
                    }}
                  >
                    <TableHead>
                      <TableRow>
                        <TableCell
                          align="center"
                          sx={{
                            fontWeight: 500,

                            fontSize: '14px',
                            fontFamily: 'outfit',
                            borderBottom: '0.5px solid ',
                            borderColor: 'text.primary',
                          }}
                        >
                          Upcoming
                        </TableCell>
                        <TableCell
                          align="center"
                          sx={{
                            fontWeight: 500,

                            fontSize: '14px',
                            fontFamily: 'outfit',
                            borderBottom: '0.5px solid ',
                            borderColor: 'text.primary',
                          }}
                        >
                          Visit
                        </TableCell>
                        <TableCell
                          align="center"
                          sx={{
                            fontWeight: 500,

                            fontSize: '14px',
                            fontFamily: 'outfit',
                            borderBottom: '0.5px solid ',
                            borderColor: 'text.primary',
                          }}
                        >
                          Cancellations
                        </TableCell>
                        <TableCell
                          align="center"
                          sx={{
                            fontWeight: 500,

                            fontSize: '14px',
                            fontFamily: 'outfit',
                            borderBottom: '0.5px solid ',
                            borderColor: 'text.primary',
                          }}
                        >
                          No shows
                        </TableCell>
                      </TableRow>
                    </TableHead>
                    <TableBody>
                      <TableRow>
                        <TableCell
                          align="center"
                          sx={{
                            fontWeight: 500,

                            fontSize: '14px',
                            fontFamily: 'outfit',
                            border: 'none',
                          }}
                        >
                          {datas?.UpcomingBookings
                            ? datas?.UpcomingBookings
                            : 0}
                        </TableCell>
                        <TableCell
                          align="center"
                          sx={{
                            fontWeight: 500,

                            fontSize: '14px',
                            fontFamily: 'outfit',
                            border: 'none',
                          }}
                        >
                          {datas?.BookingAttendance}
                        </TableCell>
                        <TableCell
                          align="center"
                          sx={{
                            fontWeight: 500,

                            fontSize: '14px',
                            fontFamily: 'outfit',
                            border: 'none',
                          }}
                        >
                          {datas?.CancelledBookings
                            ? datas?.CancelledBookings
                            : 0}
                        </TableCell>
                        <TableCell
                          align="center"
                          sx={{
                            fontWeight: 500,

                            fontSize: '14px',
                            fontFamily: 'outfit',
                            border: 'none',
                          }}
                        >
                          {datas?.NoShowForBookings
                            ? datas?.NoShowForBookings
                            : 0}
                        </TableCell>
                      </TableRow>
                    </TableBody>
                  </Table>
                </Box>
              </Box>

              <Box sx={{ mt: 5 }}>
                <Typography
                  sx={{
                    fontSize: '16px',
                    fontWeight: 500,
                  }}
                >
                  History
                </Typography>

                {!datas?.guestReservationHitory ||
                datas?.guestReservationHitory.length === 0 ? (
                  <>
                    <Box
                      sx={{
                        mt: 3,
                        p: 4,
                        bgcolor: 'background.card',
                        borderRadius: '10px',
                        display: 'flex',
                        justifyContent: 'space-between',
                        boxShadow:
                          'rgba(0, 0, 0, 0.05) 0px 6px 24px 0px, rgba(0, 0, 0, 0.08) 0px 0px 0px 1px',
                      }}
                    >
                      <Typography sx={{ color: '#ccc', fontWeight: 400 }}>
                        No History Records
                      </Typography>
                    </Box>
                  </>
                ) : (
                  <>
                    <Grid container spacing={2}>
                      {datas?.guestReservationHitory?.map((item, index) => (
                        <>
                          <Grid item md={3}>
                            <Box
                              sx={{
                                mt: 3,
                                p: 3,
                                bgcolor: 'background.card',
                                borderRadius: '10px',
                                display: 'flex',
                                justifyContent: 'space-between',
                                mb: 2,
                                boxShadow:
                                  'rgba(0, 0, 0, 0.05) 0px 6px 24px 0px, rgba(0, 0, 0, 0.08) 0px 0px 0px 1px',
                              }}
                            >
                              <Box key={index} sx={{}}>
                                <Typography
                                  sx={{
                                    fontSize: '12px',
                                    fontWeight: 400,
                                  }}
                                >
                                  {formatDate(item?.Date)}
                                </Typography>
                                {/* <Typography
                              sx={{
                                fontSize: "12px",
                                fontWeight: 500,
                               
                                mt: 2,
                              }}
                            >
                              Orchid Bistro Premium
                            </Typography> */}
                                <Typography
                                  sx={{
                                    fontSize: '12px',
                                    fontWeight: 500,

                                    mt: 2,
                                  }}
                                >
                                  {item?.Time}
                                </Typography>
                                <Typography
                                  sx={{
                                    fontSize: '12px',
                                    fontWeight: 500,

                                    mt: 2,
                                  }}
                                >
                                  {item?.PartySize} Guest
                                </Typography>
                                <Button
                                  variant="outlined"
                                  disabled
                                  sx={{
                                    mt: 3,

                                    '&:disabled': {
                                      border: '0.2px solid #fff',
                                      color: '#fff',
                                      bgcolor: '#555',
                                      borderRadius: '50px',
                                      fontSize: '10px',
                                    },
                                  }}
                                >
                                  {item?.Status}
                                </Button>
                              </Box>
                              <Box>
                                {/* <Typography
                              sx={{
                                fontSize: "12px",
                                fontWeight: 500,
                                color: "#fff",
                                mt: 2,
                              }}
                            >
                          {item?.Time}
                            </Typography> */}
                              </Box>
                            </Box>
                          </Grid>
                        </>
                      ))}
                    </Grid>
                  </>
                )}
              </Box>

              <Box sx={{ my: 5 }} align="right">
                <DeleteGuest id={datas?.Id} action={action} />
              </Box>
            </Box>
          </>
        )}
      </Box>
    </>
  );
};

export default AdvancedGuestOutlet;

function formatDate(dateString) {
  const months = [
    'January',
    'February',
    'March',
    'April',
    'May',
    'June',
    'July',
    'August',
    'September',
    'October',
    'November',
    'December',
  ];
  const days = [
    'Sunday',
    'Monday',
    'Tuesday',
    'Wednesday',
    'Thursday',
    'Friday',
    'Saturday',
  ];

  const date = new Date(dateString);
  const year = date.getFullYear();
  const month = months[date.getMonth()];
  const day = date.getDate();
  const dayOfWeek = days[date.getDay()];

  return `${dayOfWeek}, ${month} ${day}, ${year}`;
}
