import React, { useEffect, useState } from 'react';
import Header from '../Header';
import {
  Box,
  InputAdornment,
  TextField,
  ToggleButton,
  ToggleButtonGroup,
  Typography,
  TableContainer,
  Table,
  TableBody,
  TableRow,
  TableCell,
  TableHead,
  Button,
  InputLabel,
  Grid,
  Avatar,
  LinearProgress,
  Skeleton,
} from '@mui/material';
import ViewListIcon from '@mui/icons-material/ViewList';
import ViewModuleIcon from '@mui/icons-material/ViewModule';
import PropTypes from 'prop-types';
import Tabs from '@mui/material/Tabs';
import Tab from '@mui/material/Tab';
import { Search } from '@mui/icons-material';
import CustomModal from '../../Common/CustomModal';
import { PiCoinsLight } from 'react-icons/pi';
import { AnimatePresence, motion } from 'framer-motion';
import { MdOutlineKeyboardBackspace } from 'react-icons/md';
import { Link, useSearchParams } from 'react-router-dom';
import { PATHS } from '../../../Routes/route.path';
import {
  claimPoint,
  getRedemtionCustomer,
  getTopCustomers,
} from '../../../service/api';
import { useSnackbar } from 'notistack';
import TableLoader from './PointOverview';
import Loader from '../../Common/Loader';

function CustomTabPanel(props) {
  const { children, value, index, ...other } = props;

  return (
    <div
      role="tabpanel"
      hidden={value !== index}
      id={`simple-tabpanel-${index}`}
      aria-labelledby={`simple-tab-${index}`}
      {...other}
    >
      {value === index && <Box sx={{ py: 3 }}>{children}</Box>}
    </div>
  );
}

CustomTabPanel.propTypes = {
  children: PropTypes.node,
  index: PropTypes.number.isRequired,
  value: PropTypes.number.isRequired,
};

function a11yProps(index) {
  return {
    id: `simple-tab-${index}`,
    'aria-controls': `simple-tabpanel-${index}`,
  };
}

const Leaderboard = () => {
  const [view, setView] = React.useState('list');

  const [searchParams] = useSearchParams();

  useEffect(() => {
    const tabParams = searchParams.get('tab');
    if (tabParams && tabParams.includes('pending_redemption')) {
      setValue(1);
    }
  }, [searchParams]);

  const [loading, setLoading] = useState({
    customers: false,
    pending: false,
    redeemed: false,
  });

  const [tableData, setTableData] = useState({
    customers: null,
    pending: null,
    redeemed: null,
  });

  const handleChange = (event, nextView) => {
    setView(nextView);
  };

  const { enqueueSnackbar } = useSnackbar();
  const handleAlert = (variant, message) => {
    enqueueSnackbar(message, { variant });
  };

  const [value, setValue] = React.useState(0);

  const handleChangeTab = (event, newValue) => {
    setValue(newValue);
  };

  const handleGetPendingPoint = async () => {
    setLoading((prev) => ({ ...prev, pending: true }));

    await getRedemtionCustomer(1)
      .then((res) => {
        if (res?.data?.status) {
          setTableData((prev) => ({ ...prev, pending: res?.data?.result }));
        } else {
          handleAlert('error', `${res?.data?.error_message}`);
        }
      })
      .catch((err) => {
        // handleAlert("error", `${err?.message}`);
      })
      .finally(() => {
        setLoading((prev) => ({ ...prev, pending: false }));
      });
  };

  const handleGetRedeemedPoint = async () => {
    setLoading((prev) => ({ ...prev, redeemed: true }));

    await getRedemtionCustomer(2)
      .then((res) => {
        if (res?.data?.status) {
          setTableData((prev) => ({ ...prev, redeemed: res?.data?.result }));
        } else {
          handleAlert('error', `${res?.data?.error_message}`);
        }
      })
      .catch((err) => {
        // handleAlert("error", `${err?.message}`);
      })
      .finally(() => {
        setLoading((prev) => ({ ...prev, redeemed: false }));
      });
  };

  const handleGetTopCustomers = async () => {
    setLoading((prev) => ({ ...prev, customers: true }));

    await getTopCustomers()
      .then((res) => {
        if (res?.data?.status) {
          setTableData((prev) => ({ ...prev, customers: res?.data?.result }));
        } else {
          handleAlert('error', `${res?.data?.error_message}`);
        }
      })
      .catch((err) => {
        // handleAlert("error", `${err?.message}`);
      })
      .finally(() => {
        setLoading((prev) => ({ ...prev, customers: false }));
      });
  };

  useEffect(() => {
    const fetchData = async () => {
      await Promise.all([
        handleGetPendingPoint(),
        handleGetRedeemedPoint(),
        handleGetTopCustomers(),
      ]);
    };
    fetchData();
  }, []);
  return (
    <>
      <Header
        title="Point System"
        description="Manage and update essential restaurant details, including name, location, contact information, and logo"
      />
      <Box
        sx={{
          margin: '0 auto',
          width: '95%',
        }}
      >
        <Box
          sx={{
            mt: 3,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
          }}
        >
          <Link to={PATHS.DASHBOARD.POINT_SYSTEM}>
            <Button
              startIcon={<MdOutlineKeyboardBackspace />}
              sx={{ color: '#ccc' }}
            >
              Back to overview
            </Button>
          </Link>
          <Typography sx={{ fontSize: '20px', fontWeight: 500 }}>
            Leaderboard
          </Typography>
          <Box>
            <ToggleButtonGroup
              orientation="horizontal"
              value={view}
              exclusive
              onChange={handleChange}
            >
              <ToggleButton value="list" aria-label="list">
                <ViewListIcon />
              </ToggleButton>
              <ToggleButton value="module" aria-label="module">
                <ViewModuleIcon />
              </ToggleButton>
            </ToggleButtonGroup>
          </Box>
        </Box>

        <Box sx={{ mt: 3 }}>
          <Box sx={{ borderBottom: 1, borderColor: 'divider' }}>
            <Tabs
              value={value}
              onChange={handleChangeTab}
              aria-label="basic tabs example"
            >
              <Tab label="Top Customers" {...a11yProps(0)} />
              <Tab
                label={`Pending Redemption (${
                  tableData?.pending?.length || 0
                })`}
                {...a11yProps(1)}
              />
              <Tab
                label={`Redeemed (${tableData?.redeemed?.length || 0})`}
                {...a11yProps(2)}
              />
            </Tabs>
          </Box>
          <CustomTabPanel value={value} index={0}>
            <TopCustomers
              view={view}
              data={tableData.customers}
              loading={loading.customers}
            />
          </CustomTabPanel>
          <CustomTabPanel value={value} index={1}>
            <PendingRedemptions
              data={tableData.pending}
              loading={loading.pending}
              view={view}
              handleAlert={handleAlert}
            />
          </CustomTabPanel>
          <CustomTabPanel value={value} index={2}>
            <Redeemed
              view={view}
              data={tableData?.redeemed}
              loading={loading.redeemed}
            />
          </CustomTabPanel>
        </Box>
      </Box>
    </>
  );
};

export default Leaderboard;

const TopCustomers = ({ view, data, loading }) => {
  return (
    <>
      <TextField
        size="small"
        sx={{ width: '30%' }}
        placeholder="Search customers"
        InputProps={{
          startAdornment: (
            <InputAdornment position="start">
              <Search />
            </InputAdornment>
          ),
          style: { border: '1px solid #85888C', borderRadius: '8px' },
        }}
      />

      {view === 'list' &&
        (!data || loading || data?.length === 0 ? (
          <TableLoader />
        ) : (
          <TableContainer sx={{ mt: 4 }}>
            <Table>
              <TableHead sx={{ bgcolor: '#0D0D0D' }}>
                <TableRow>
                  <TableCell sx={{ border: 'none' }}>Date</TableCell>
                  <TableCell sx={{ border: 'none' }}>Customer Name</TableCell>
                  <TableCell sx={{ border: 'none' }}>Visits</TableCell>
                  <TableCell sx={{ border: 'none' }}>Points</TableCell>
                  <TableCell sx={{ border: 'none' }}>Amount Spent</TableCell>
                </TableRow>
              </TableHead>
              <TableBody>
                {data?.map((item, index) => (
                  <TableRow sx={{ bgcolor: '#333333' }} key={index}>
                    <TableCell>{item?.Date}</TableCell>
                    <TableCell>{item?.Name}</TableCell>
                    <TableCell>{item?.TotalVisit}</TableCell>
                    <TableCell>{item?.AvailablePoints}</TableCell>
                    <TableCell>₦{item?.AmountSpent.toLocaleString()}</TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </TableContainer>
        ))}

      <AnimatePresence initial={false}>
        {view === 'module' && (
          <>
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: 'auto', opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.3, ease: 'easeInOut' }}
              style={{ overflow: 'hidden' }}
            >
              <Grid container spacing={2} sx={{ mt: 3 }}>
                <TileCard data={data} loading={loading} />
              </Grid>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
};

const PendingRedemptions = ({ data, loading, view, handleAlert }) => {
  const [openRedeem, setOpenRedeem] = useState(false);

  const [selectedGuest, setSelectedGuest] = useState(null);

  const [code, setCode] = useState('');

  const [isLoading, setIsLoading] = useState(false);

  const handleOpenClaim = (value) => {
    setSelectedGuest(value);
    setOpenRedeem(true);
  };

  useEffect(() => {
    if (selectedGuest) {
      setCode(selectedGuest?.CouponCode);
    }
  }, [selectedGuest]);

  const handleClaimPoint = async () => {
    const { AvailablePoints, GuestId } = selectedGuest;
    setIsLoading(true);
    await claimPoint(GuestId, AvailablePoints, code.trim())
      .then((res) => {
        if (res?.data?.status) {
          setOpenRedeem(false);
          handleAlert('success', 'Success! Point claimed.');
        } else {
          handleAlert('error', `${res?.data?.error_message}`);
        }
      })
      .catch((err) => {})
      .finally(() => {
        setIsLoading(false);
      });
  };

  return (
    <>
      {isLoading && <Loader />}
      <TextField
        size="small"
        sx={{ width: '30%' }}
        placeholder="Search customers"
        InputProps={{
          startAdornment: (
            <InputAdornment position="start">
              <Search />
            </InputAdornment>
          ),
          style: { border: '1px solid #85888C', borderRadius: '8px' },
        }}
      />

      {view === 'list' && (
        <>
          {!data || loading || data?.length === 0 ? (
            <TableLoader />
          ) : (
            <TableContainer sx={{ mt: 4 }}>
              <Table>
                <TableHead sx={{ bgcolor: '#0D0D0D' }}>
                  <TableRow>
                    <TableCell sx={{ border: 'none' }}>Date</TableCell>
                    <TableCell sx={{ border: 'none' }}>Customer Name</TableCell>
                    <TableCell sx={{ border: 'none' }}>Visits</TableCell>
                    <TableCell sx={{ border: 'none' }}>Points</TableCell>
                    <TableCell sx={{ border: 'none' }}>Amount Spent</TableCell>
                    <TableCell
                      sx={{ border: 'none' }}
                      align="right"
                    ></TableCell>
                  </TableRow>
                </TableHead>
                <TableBody>
                  {data?.map((item, index) => (
                    <TableRow key={index} sx={{ bgcolor: '#333333' }} hover>
                      <TableCell>{item?.Date}</TableCell>
                      <TableCell>{item?.Name}</TableCell>
                      <TableCell>{item?.TotalVisit}</TableCell>
                      <TableCell>{item?.AvailablePoints}</TableCell>
                      <TableCell>
                        {item?.AmountSpent?.toLocaleString()}
                      </TableCell>
                      <TableCell align="right">
                        <Button
                          onClick={() => handleOpenClaim(item)}
                          variant="contained"
                          sx={{ borderRadius: '8px' }}
                        >
                          Redeem
                        </Button>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </TableContainer>
          )}
        </>
      )}

      <AnimatePresence initial={false}>
        {view === 'module' && (
          <>
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: 'auto', opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.3, ease: 'easeInOut' }}
              style={{ overflow: 'hidden' }}
            >
              <Grid container spacing={2} sx={{ mt: 3 }}>
                <TileCard
                  onClick={() => setOpenRedeem(true)}
                  data={data}
                  loading={loading}
                  handleOpenClaim={handleOpenClaim}
                />
              </Grid>
            </motion.div>
          </>
        )}
      </AnimatePresence>

      <CustomModal
        open={openRedeem}
        onClose={() => setOpenRedeem(false)}
        title="Prices"
        width={500}
      >
        <Box>
          <Box sx={{ mt: 4, p: 3, px: 4 }}>
            <Typography sx={{ textAlign: 'center' }}>
              You’re about to redeem
            </Typography>
            <Typography sx={{ textAlign: 'center', mt: 2 }}>
              <span
                style={{
                  fontSize: '30px',
                  fontWeight: 600,
                  fontFamily: 'optima',
                }}
              >
                {selectedGuest?.AvailablePoints}
              </span>{' '}
              points
            </Typography>
            <Typography
              sx={{
                textAlign: 'center',
                mt: 1,
                fontSize: '10px',
                fontWeight: 200,
              }}
            >
              for
            </Typography>
            <Typography
              sx={{ textAlign: 'center', mt: 1.5, fontFamily: 'optima' }}
            >
              {selectedGuest?.Name}
            </Typography>

            <Box sx={{ mt: 3 }}>
              <InputLabel sx={{ fontSize: '12px' }}>
                Verify Coupon Code
              </InputLabel>
              <TextField
                value={code}
                onChange={(e) => setCode(e.target.value)}
                margin="dense"
                fullWidth
                InputProps={{
                  style: { border: '1px solid #85888C', borderRadius: '8px' },
                }}
                placeholder="QWERTY"
              />
            </Box>
            <Box align="center" sx={{ my: 4 }}>
              <Button
                onClick={handleClaimPoint}
                variant="contained"
                sx={{ height: '50px', width: '160px', borderRadius: '8px' }}
              >
                Verify Code
              </Button>
            </Box>
          </Box>
        </Box>
      </CustomModal>
    </>
  );
};

const Redeemed = ({ view, data, loading }) => {
  const [openRedeem, setOpenRedeem] = useState(false);
  return (
    <>
      <TextField
        size="small"
        sx={{ width: '30%' }}
        placeholder="Search customers"
        InputProps={{
          startAdornment: (
            <InputAdornment position="start">
              <Search />
            </InputAdornment>
          ),
          style: { border: '1px solid #85888C', borderRadius: '8px' },
        }}
      />

      {view === 'list' && (
        <>
          {!data || loading || data?.length === 0 ? (
            <TableLoader />
          ) : (
            <TableContainer sx={{ mt: 4 }}>
              <Table>
                <TableHead sx={{ bgcolor: '#0D0D0D' }}>
                  <TableRow>
                    <TableCell sx={{ border: 'none' }}>Date</TableCell>
                    <TableCell sx={{ border: 'none' }}>Customer Name</TableCell>
                    <TableCell sx={{ border: 'none' }}>Visits</TableCell>
                    <TableCell sx={{ border: 'none' }}>Points</TableCell>
                    <TableCell sx={{ border: 'none' }}>Amount Spent</TableCell>
                  </TableRow>
                </TableHead>
                <TableBody>
                  {data?.map((item, index) => (
                    <TableRow key={index} sx={{ bgcolor: '#333333' }}>
                      <TableCell>{item?.Date}</TableCell>
                      <TableCell>{item?.Name}</TableCell>
                      <TableCell>{item?.TotalVisit}</TableCell>
                      <TableCell>{item?.AvailablePoints}</TableCell>
                      <TableCell>
                        {item?.AmountSpent?.toLocaleString()}
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </TableContainer>
          )}
        </>
      )}

      <AnimatePresence initial={false}>
        {view === 'module' && (
          <>
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: 'auto', opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.3, ease: 'easeInOut' }}
              style={{ overflow: 'hidden' }}
            >
              <Grid container spacing={2} sx={{ mt: 3 }}>
                <TileCard data={data} loading={loading} />
              </Grid>
            </motion.div>
          </>
        )}
      </AnimatePresence>

      <CustomModal
        open={openRedeem}
        onClose={() => setOpenRedeem(false)}
        title="Prices"
        width={500}
      >
        <Box>
          <Box sx={{ mt: 4, p: 3, px: 4 }}>
            <Typography sx={{ textAlign: 'center' }}>
              You’re about to redeem
            </Typography>
            <Typography sx={{ textAlign: 'center', mt: 2 }}>
              <span
                style={{
                  fontSize: '30px',
                  fontWeight: 600,
                  fontFamily: 'optima',
                }}
              >
                5000
              </span>{' '}
              points
            </Typography>
            <Typography
              sx={{
                textAlign: 'center',
                mt: 1,
                fontSize: '10px',
                fontWeight: 200,
              }}
            >
              for
            </Typography>
            <Typography
              sx={{ textAlign: 'center', mt: 1.5, fontFamily: 'optima' }}
            >
              Deborah Onalo
            </Typography>

            <Box sx={{ mt: 3 }}>
              <InputLabel sx={{ fontSize: '12px' }}>
                Verify Coupon Code
              </InputLabel>
              <TextField
                margin="dense"
                fullWidth
                InputProps={{
                  style: { border: '1px solid #85888C', borderRadius: '8px' },
                }}
                placeholder="QWERTY"
              />
            </Box>
            <Box align="center" sx={{ my: 4 }}>
              <Button
                variant="contained"
                sx={{ height: '50px', width: '160px', borderRadius: '8px' }}
              >
                Verify Code
              </Button>
            </Box>
          </Box>
        </Box>
      </CustomModal>
    </>
  );
};

const TileCard = ({ data, onClick, handleOpenClaim }) => {
  const updateSelectedData = (value) => {
    handleOpenClaim(value);
    onClick();
  };
  return (
    <>
      {!data
        ? [1, 2, 3, 4, 5, 6]?.map((item) => (
            <Grid item md={3} sm={6} xs={12} key={item}>
              <Box>
                <Skeleton variant="rounded" height={'200px'} animation="wave" />
              </Box>
            </Grid>
          ))
        : data?.map((item, index) => {
            const max = 1000; // You can make this dynamic
            const percentage = Math.min(
              (item?.AvailablePoints / max) * 100,
              100,
            );
            return (
              <Grid item md={3} sm={6} xs={12}>
                <Box
                  sx={{
                    border: '1px solid #333333',
                    borderRadius: '8px',
                    height: '200px',
                    display: 'flex',
                    flexDirection: 'column',
                    justifyContent: 'center',
                    alignItems: 'center',
                    p: 3,
                    bgcolor: '#262626',
                  }}
                >
                  <Box
                    sx={{
                      display: 'flex',
                      justifyContent: 'space-between',
                      width: '100%',
                    }}
                  >
                    <Avatar sx={{ height: '50px', width: '50px' }}>
                      {item?.Name?.charAt(0)?.toUpperCase() || '?'}
                    </Avatar>
                    <Typography sx={{ color: '#B3B3B3', fontSize: '10px' }}>
                      {item?.TotalVisit} visits
                    </Typography>
                  </Box>

                  <Box sx={{ width: '100%' }}>
                    <Link
                      to={`${PATHS.DASHBOARD.GUESTBOOK}?guest=${item.GuestId}`}
                    >
                      <Typography
                        sx={{
                          mt: 1,
                          textOverflow: 'ellipsis',
                          cursor: 'pointer',
                          color: '#fff',
                        }}
                      >
                        {item?.Name}
                      </Typography>
                      <InputLabel sx={{ fontSize: '12px', color: '#626262' }}>
                        {item?.EmailAddress}
                      </InputLabel>
                    </Link>
                    <Box
                      sx={{
                        width: '100%',
                        display: 'flex',
                        alignItems: 'center',
                        columnGap: 1,
                      }}
                    >
                      <LinearProgress
                        value={`${percentage}`}
                        variant="determinate"
                        sx={{ flex: 1 }}
                      />
                      <Typography sx={{ fontSize: '12px' }}>
                        <PiCoinsLight /> {item?.AvailablePoints}
                      </Typography>
                    </Box>
                    <Box>
                      {onClick && (
                        <Typography
                          onClick={() => updateSelectedData(item)}
                          sx={{
                            textDecoration: 'underline',
                            color: '#ccc',
                            fontWeight: 500,
                            mt: 2,
                            cursor: 'pointer',
                            fontSize: '12pxs',
                          }}
                        >
                          Redeem Now{' '}
                        </Typography>
                      )}
                    </Box>
                  </Box>
                </Box>
              </Grid>
            );
          })}
    </>
  );
};
