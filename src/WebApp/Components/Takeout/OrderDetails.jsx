import React, { useEffect, useState } from 'react';
import CustomModal from '../../Common/CustomModal';
import {
  Button,
  styled,
  TextField,
  Typography,
  Box,
  MenuItem,
  Drawer,
  IconButton,
  Skeleton,
  Divider,
  Chip,
} from '@mui/material';
import { TfiClose } from 'react-icons/tfi';
import {
  getOrderDetails,
  updateDeliveryStatus,
  updatePaymentStatus,
} from '../../../service/api';
import { deliveryStatusColorMap } from '../../../helpers/Format';
import { FaRegDotCircle } from 'react-icons/fa';
import Loader from '../../Common/Loader';
import useAlerts from '../../hooks/useAlerts';

const OrderDetails = ({ open, onClose, data, handleFilterValue }) => {
  const [isLoading, setIsLoading] = useState(false);

  const [details, setDetails] = useState(null);

  const [allStatus, setAllStatus] = useState([]);

  useEffect(() => {
    const storedStatus = localStorage.getItem('deliveryStatus');
    if (storedStatus) {
      setAllStatus(JSON.parse(storedStatus));
    }
  }, []);

  const handleGetDetails = async () => {
    setIsLoading(true);
    await getOrderDetails(data?.Id)
      .then((res) => {
        if (res.data.status) {
          setDetails(res?.data?.result);
        }
      })
      .catch((err) => {})
      .finally(() => {
        setIsLoading(false);
      });
  };

  useEffect(() => {
    if (data?.Id) {
      handleGetDetails();
    }
  }, [data, open]);

  const [paymentStatus, setPaymentStatus] = useState(1);
  const [category, setCategory] = useState({ Text: '' });

  useEffect(() => {
    if (!details || !details.DeliveryStatus || !allStatus?.length) return;

    const matchedStatus = allStatus?.find(
      (s) => s.Text?.toLowerCase() === details.DeliveryStatus.toLowerCase(),
    );

    setCategory(matchedStatus);
    const normalized = details?.Payment?.Status?.toLowerCase();
    setPaymentStatus(normalized);
    // if (normalized === "Awaiting") {
    //   setPaymentStatus(1);
    // } else if (normalized === "Confirmed") {
    //   setPaymentStatus(3);
    // }
  }, [details, allStatus]);

  const [payLoader, setPayLoader] = useState(false);

  const handleAlert = useAlerts();

  const handlePaymentChange = async () => {
    const confirmed = window.confirm(
      'Are you sure you want to confirm the payment of this order?',
    );
    if (!confirmed) return;

    setPayLoader(true);

    let newStatus = 3;

    try {
      const res = await updatePaymentStatus(details.Id, newStatus);
      if (res?.data?.status) {
        setPaymentStatus(newStatus);
        handleFilterValue();
      } else {
        handleAlert({
          message: `${res?.data?.error_message}`,
          variant: 'error',
        });
      }
    } catch (error) {
      console.error('Failed to update payment status:', error);
    } finally {
      setPayLoader(false);
    }
  };
  const handleDeliveryStatus = async (status) => {
    setCategory(status);

    const label = typeof status === 'object' ? status.Text : status;

    const confirmed = window.confirm(
      `Are you sure you want to change the delivery to ${label}?`,
    );
    if (!confirmed) return;

    setPayLoader(true);

    try {
      const value =
        typeof status === 'object' ? parseInt(status.Value) : status;
      const res = await updateDeliveryStatus(details.Id, value);

      if (res?.data?.status) {
        
        // handleFilterValue();
        handleAlert({
          message: `${res?.data?.success_message}`,
          variant: 'success',
        });
      } else {
        handleAlert({
          message: `${res?.data?.error_message}`,
          variant: 'error',
        });
      }
    } catch (error) {
      console.error('Failed to update payment status:', error);
      handleAlert({ message: `${error.message}`, variant: 'error' });
    } finally {
      setPayLoader(false);
    }
  };

  const changeDeliveryStatus = (status) => {
    setCategory(status);
    handleDeliveryStatus(status);
  };

  return (
    <>
      {payLoader && <Loader />}
      <Drawer
        open={open}
        onClose={onClose}
        title="Order Details"
        anchor="right"
      >
        <Box
          sx={{
            width: { md: '40vw', xs: '90vw' },
            bgcolor: '#000',
            height: '100vh',
            overflowY: 'scroll',
            borderLeft: '1px solid rgba(255, 255, 255, 0.1)',
          }}
        >
          <Box
            className="glassy"
            sx={{
              position: 'sticky',
              top: 0,
              zIndex: 1000,
              background: 'rgba(18, 18, 18, 0.6)',
              backdropFilter: 'blur(5.3px)',
              WebkitBackdropFilter: 'blur(12px)',
              px: 4,
              py: 2.5,

              borderBottom: '1px solid rgba(255, 255, 255, 0.1)',
            }}
          >
            <Box
              sx={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
              }}
            >
              <Typography
                sx={{ fontSize: '20px', fontWeight: 700, fontFamily: 'optima' }}
              >
                Order Details -{' '}
                <span style={{ fontSize: '14px' }}>{data?.CustomerName}</span>
              </Typography>

              <IconButton onClick={onClose}>
                <TfiClose />
              </IconButton>
            </Box>
          </Box>
          {isLoading ? (
            <DrawerLoader />
          ) : (
            <Box sx={{ p: 3 }}>
              <Box
                sx={{
                  display: 'flex',
                  alignItems: 'center',
                  columnGap: 5,
                  px: 1,
                  pb: 2,
                  borderRadius: '8px',
                }}
              >
                <Typography sx={{ width: '30%', mt: 1 }}>
                  Order Status{' '}
                </Typography>
                <Box
                  sx={{
                    display: 'flex',
                    alignItems: 'center',
                    flex: 1,
                    columnGap: 1,
                  }}
                >
                  <Box sx={{ flex: 1, width: '80%' }}>
                    <TextField
                      fullWidth
                      select
                      value={category?.Text || ''}
                      InputProps={{
                        style: {
                          fontFamily: 'outfit',
                          fontSize: '13px',
                          borderRadius: '10px',
                          width: '100%',
                        },
                      }}
                      defaultValue="choose"
                      size="small"
                      id="custom-css-outlined-input"
                    >
                      <MenuItem
                        sx={{ fontSize: '12px' }}
                        value="choose"
                        disabled
                      >
                        Choose
                      </MenuItem>
                      {allStatus?.map((status, index) => (
                        <MenuItem
                          onClick={() => {
                            changeDeliveryStatus(status);
                          }}
                          key={index}
                          value={status?.Text}
                          sx={{ fontSize: '12px' }}
                          divider
                        >
                          {status?.Text}
                        </MenuItem>
                      ))}
                    </TextField>
                  </Box>

                  <Box
                    sx={{
                      width: '20px',
                      height: '20px',
                      background: `${deliveryStatusColorMap[category]}`,
                    }}
                  />
                </Box>
              </Box>
              <Divider textAlign="left">
                {' '}
                <Typography sx={{ fontFamily: 'optima', fontSize: '16px' }}>
                  Packs
                </Typography>
              </Divider>
              <Box
                sx={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                  mb: 2,
                }}
              ></Box>
              {details?.Packs.map((pack) => (
                <>
                  <Typography>Pack {pack.Index + 1}</Typography>
                  <Box
                    sx={{
                      bgcolor: 'background.card',
                      borderRadius: '10px',
                      mt: 1,
                      mb: 2,
                    }}
                  >
                    {pack.Meals.map((meal, index) => (
                      <Box
                        key={index}
                        sx={{
                          display: 'flex',
                          justifyContent: 'space-between',
                          alignItems: 'center',

                          p: 1.5,
                          '&:not(:last-child)': {
                            borderBottom:
                              '0.3px solid rgba(255, 255, 255, 0.1)',
                          },
                        }}
                      >
                        <Typography sx={{ fontWeight: 400, fontSize: '14px' }}>
                          Menu Item
                        </Typography>
                        <Box sx={{ width: '45%' }}>
                          <Typography>{meal?.Name} </Typography>
                        </Box>
                        <Box sx={{ width: '15%' }}>
                          <Typography>x{meal?.Qty} </Typography>
                        </Box>
                      </Box>
                    ))}
                  </Box>
                </>
              ))}

              <Divider sx={{ my: 2 }} />
              <Box sx={{ mt: 2 }}>
                <Divider textAlign="left">
                  <Typography sx={{ fontFamily: 'optima', fontSize: '16px' }}>
                    Payment Details
                  </Typography>
                </Divider>
                <Box
                  sx={{
                    mt: 2,
                    bgcolor: 'background.card',
                    p: 2,
                    borderRadius: '10px',
                    width: '100%',
                  }}
                >
                  <Box
                    sx={{ display: 'flex', alignItems: 'center', columnGap: 5 }}
                  >
                    <Typography sx={{ width: '30%' }}>Method</Typography>
                    <Typography sx={{}}>{details?.Payment?.Method}</Typography>
                  </Box>
                  <Box
                    sx={{
                      display: 'flex',
                      alignItems: 'center',
                      columnGap: 5,
                      mt: 2,
                    }}
                  >
                    <Typography sx={{ width: '30%' }}>Status</Typography>
                    <Box
                      sx={{
                        display: 'flex',
                        alignItems: 'center',
                        columnGap: 3,
                      }}
                    >
                      <Chip
                        disabled={details?.Payment?.Status === 'Confirmed'}
                        icon={<FaRegDotCircle />}
                        color="warning"
                        variant={
                          details?.Payment?.Status === 'Confirmed'
                            ? 'outlined'
                            : 'contained'
                        }
                        label={<Typography>{'Awaiting'}</Typography>}
                      />
                      <Chip
                        onClick={handlePaymentChange}
                        icon={<FaRegDotCircle />}
                        color="success"
                        variant={
                          details?.Payment?.Status === 'Confirmed'
                            ? 'contained'
                            : 'outlined'
                        }
                        label={<Typography>{'Confirmed'}</Typography>}
                      />
                    </Box>

                    {/* <Typography sx={{}}>{details?.Payment?.Status}</Typography> */}
                  </Box>
                  <Box
                    sx={{
                      display: 'flex',
                      alignItems: 'center',
                      columnGap: 5,
                      mt: 2,
                    }}
                  >
                    <Typography sx={{ width: '30%' }}>Amount</Typography>
                    <Typography sx={{}}>
                      N{details?.TotalPrice?.toLocaleString()}
                    </Typography>
                  </Box>
                </Box>
              </Box>
              <Divider sx={{ my: 2 }} />

              {/* DELIVERY STATUS */}
              <Box sx={{ mt: 2 }}>
                <Divider textAlign="left">
                  <Typography sx={{ fontFamily: 'optima', fontSize: '16px' }}>
                    Delivery Details
                  </Typography>
                </Divider>
                <Box
                  sx={{
                    mt: 2,
                    bgcolor: 'background.card',
                    p: 2,
                    borderRadius: '10px',
                    width: '100%',
                  }}
                >
                  <Box
                    sx={{
                      display: 'flex',
                      alignItems: 'center',
                      columnGap: 5,
                      mt: 1,
                    }}
                  >
                    <Typography sx={{ width: '30%' }}>
                      Customer's Name{' '}
                    </Typography>
                    <Typography sx={{}}>{data?.CustomerName}</Typography>
                  </Box>
                  <Box
                    sx={{
                      display: 'flex',
                      alignItems: 'center',
                      columnGap: 5,
                      mt: 2,
                    }}
                  >
                    <Typography sx={{ width: '30%' }}>Email</Typography>
                    <Typography sx={{ fontSize: '12px' }}>
                      {details?.DeliveryDetails?.EmailAddress || '--'}
                    </Typography>
                  </Box>
                  <Box
                    sx={{
                      display: 'flex',
                      alignItems: 'center',
                      columnGap: 5,
                      mt: 2,
                    }}
                  >
                    <Typography sx={{ width: '30%' }}>Phone No</Typography>
                    <Typography sx={{ fontSize: '12px' }}>
                      {details?.DeliveryDetails?.PhoneNumber}
                    </Typography>
                  </Box>
                  <Box
                    sx={{
                      display: 'flex',
                      alignItems: 'center',
                      columnGap: 5,
                      mt: 2,
                    }}
                  >
                    <Typography sx={{ width: '30%' }}>Address</Typography>
                    <Typography sx={{ fontSize: '12px', flex: 1 }}>
                      {details?.DeliveryDetails?.Address}
                    </Typography>
                  </Box>
                  <Box
                    sx={{
                      display: 'flex',
                      alignItems: 'center',
                      columnGap: 5,
                      mt: 2,
                    }}
                  >
                    <Typography sx={{ width: '30%' }}>
                      Deitary Restrictions
                    </Typography>
                    <Typography sx={{ fontSize: '12px' }}>
                      {details?.DietaryRestrictions || 'Not Provided'}
                    </Typography>
                  </Box>
                  <Box
                    sx={{
                      display: 'flex',
                      alignItems: 'center',
                      columnGap: 5,
                      mt: 2,
                    }}
                  >
                    <Typography sx={{ width: '30%' }}>Kitchen Note</Typography>
                    <Typography sx={{ fontSize: '12px' }}>
                      {details?.KitchenNote || 'Not Provided'}
                    </Typography>
                  </Box>
                  <Box
                    sx={{
                      display: 'flex',
                      alignItems: 'center',
                      columnGap: 5,
                      mt: 2,
                    }}
                  >
                    <Typography sx={{ width: '30%' }}>Note</Typography>
                    <Typography sx={{ fontSize: '12px' }}>
                      {details?.DeliveryDetails?.Notes || 'Not Provided'}
                    </Typography>
                  </Box>
                  <Box
                    sx={{
                      display: 'flex',
                      alignItems: 'center',
                      columnGap: 5,
                      mt: 2,
                    }}
                  >
                    <Typography sx={{ width: '30%' }}>Date & Time</Typography>
                    <Typography sx={{ fontSize: '12px' }}>
                      {details?.DateAdded && formatDateTime(details?.DateAdded)}
                    </Typography>
                  </Box>
                </Box>
              </Box>

              <Box align="right" sx={{ mt: 3 }}>
                <Button
                  sx={{ borderRadius: '8px', height: '45px', width: '120px' }}
                  // disabled={Category === "choose"}
                  variant="contained"
                  // onClick={() => setActiveStep(1)}
                >
                  Close
                </Button>
              </Box>
            </Box>
          )}
        </Box>
      </Drawer>
    </>
  );
};

export default OrderDetails;

const formatDateTime = (dateString) => {
  const date = new Date(dateString);

  const options = {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
    hour: 'numeric',
    minute: '2-digit',
    hour12: true,
  };

  const formatted = new Intl.DateTimeFormat('en-US', options).format(date);
  return formatted.replace(',', '') + '.';
};

const DrawerLoader = () => {
  return (
    <>
      <Box sx={{ p: 3 }}>
        <Skeleton sx={{ width: '30%' }} />

        <Skeleton animation="wave" sx={{ height: '200px', marginTop: -5 }} />
        <Skeleton sx={{ width: '30%' }} />

        <Skeleton animation="wave" sx={{ height: '200px', marginTop: -5 }} />

        <Skeleton animation="wave" sx={{ height: '400px', marginTop: -5 }} />
      </Box>
    </>
  );
};
