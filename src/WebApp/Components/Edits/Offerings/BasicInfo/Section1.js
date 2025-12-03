import {
  Button,
  Box,
  Typography,
  Grid,
  IconButton,
  Autocomplete,
  InputLabel,
  TextField,
  RadioGroup,
  Radio,
  FormControlLabel,
  createTheme,
} from '@mui/material';
import React, { useEffect, useState } from 'react';
import Modal from '@mui/material/Modal';
import CloseIcon from '@mui/icons-material/Close';
import CustomInput from '../../../CustomField/CustomInput';
import CustomTextField from '../../../CustomField/CustomTextField';
import { Countries } from '../../../../../assets/Data/Countries';
import { editBasicInfo } from '../../../../../service/api';
import Loader from '../../../../Common/Loader';
import { useSnackbar } from 'notistack';
import CustomAddress from '../../../CustomField/CustomAddress';

const style = {
  position: 'absolute',
  top: '50%',
  left: '50%',
  transform: 'translate(-50%, -50%)',
  width: { lg: 600, md: 600, sm: 400, xs: 350 },
  bgcolor: 'background.paper',
  borderRadius: '5px',
  boxShadow: 24,
  height: '70vh',
  borderRadius: '12px',
};
const Section1 = ({ data, action }) => {
  const { enqueueSnackbar } = useSnackbar();
  const [open, setOpen] = React.useState(false);
  const handleOpen = () => setOpen(true);
  const handleClose = () => setOpen(false);
  const [restaurantName, setRestaurantName] = useState('');
  const [adminName, setAdminName] = useState('');
  const [email, setEmail] = useState('');
  const [website, setWebsite] = useState('');
  const [phone, setPhone] = useState('');
  const [address, setAddress] = useState('');
  const [averageCost, setAverageCost] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [lga, setLga] = useState('');
  const [locationValue, setLocationValue] = useState({
    address: '',
  });

  const [state, setState] = useState('');

  const handleLocationChange = (locationData) => {
    setLocationValue(locationData);
  };
  const handleAlert = (variant, message) => {
    enqueueSnackbar(message, { variant });
  };

  useEffect(() => {
    setRestaurantName(data?.RestaurantName);
    setAdminName(data?.AdminFullName);
    setEmail(data?.EmailAddress);
    setWebsite(data?.Restaurantwebsite);
    setPhone(data?.PhoneNumaber);
    setLga(data?.LGA);
    setState(data?.State);
    setLocationValue({ ...locationValue, address: data?.Address });
    setAverageCost(data?.AverageCost);
  }, [data]);

  const handleRadioChange = (event) => {
    setAverageCost(event.target.value);
  };

  const handleEdit = async () => {
    setIsLoading(true);
    await editBasicInfo(
      restaurantName,
      adminName,
      email,
      website,
      phone,
      lga,
      state,
      locationValue?.address,
      locationValue?.longitude,
      locationValue?.latitude,
      averageCost,
    )
      .then((res) => {
        setIsLoading(false);
        if (res.data.status) {
          handleAlert('success', `${res?.data?.success_message}`);
          setOpen(false);
          action();
        } else {
          handleAlert('error', `${res?.data?.result.map((item) => item)}`);
        }
      })
      .catch((err) => {
        setIsLoading(false);
        // handleAlert("error", `${err.message}}`);
      });
  };

  return (
    <>
      <Button onClick={handleOpen} variant="outlined" sx={{ width: '100px' }}>
        Edit
      </Button>

      <Modal
        open={open}
        onClose={handleClose}
        aria-labelledby="modal-modal-title"
        aria-describedby="modal-modal-description"
      >
        <Box sx={style}>
          {isLoading && <Loader />}
          <Box
            sx={{
              height: '60px',
              bgcolor: 'background.card',
              borderBottom: '1px solid #BC172F',
              borderRadius: '12px 12px 0px 0px',
            }}
          >
            <Grid
              container
              sx={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                px: 2,
                py: 2,
              }}
            >
              <Grid item lg={4} md={4}></Grid>
              <Grid item lg={4} md={4} xs={8}>
                <Typography
                  sx={{
                    fontFamily: 'optima',

                    textAlign: 'center',
                    fontSize: {
                      lg: '14px',
                      md: '14px',
                      sm: '12px',
                      xs: '12px',
                    },
                    fontWeight: 700,
                  }}
                >
                  Name, contact & price
                </Typography>
              </Grid>
              <Grid item align="right" lg={4} md={4} xs={4}>
                <IconButton onClick={handleClose}>
                  <CloseIcon sx={{}} />
                </IconButton>
              </Grid>
            </Grid>
          </Box>
          <Box
            sx={{
              bgcolor: 'background.paper',
              px: { lg: 5, md: 5, sm: 2, xs: 2 },
              height: '65vh',
              overflow: 'scroll',
              py: 2,
              borderRadius: '0px 0px 12px 12px',
            }}
          >
            <Typography
              sx={{
                fontFamily: 'outfit',

                textAlign: 'center',
                fontSize: { lg: '14px', md: '14px', sm: '12px', xs: '12px' },
                fontWeight: 500,
                lineHeight: '20px',
              }}
            >
              To enhance the visibility of your business on Reisty, ensure to
              fill out your profile completely.
            </Typography>

            <Grid container sx={{ mt: 3 }} spacing={2} rowGap={1}>
              <Grid item lg={6} md={6} xs={12}>
                <CustomTextField
                  name="Restaurant Name"
                  value={restaurantName}
                  onChange={(e) => setRestaurantName(e.target.value)}
                />
              </Grid>
              <Grid item lg={6} md={6} xs={12}>
                <CustomTextField
                  name="Admins Full Name"
                  value={adminName}
                  onChange={(e) => setAdminName(e.target.value)}
                />
              </Grid>
              <Grid item lg={6} md={6} xs={12}>
                <CustomTextField
                  name="Email Address"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                />
              </Grid>
              <Grid item lg={6} md={6} xs={12}>
                <CustomTextField
                  name="Restuarant Website"
                  value={website}
                  onChange={(e) => setWebsite(e.target.value)}
                />
              </Grid>
              <Grid item lg={6} md={6} xs={12}>
                <CustomTextField
                  name="Phone Number"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                />
              </Grid>
              <Grid item lg={6} md={6} xs={12}>
                <CustomTextField
                  name="LGA"
                  value={lga}
                  onChange={(e) => setLga(e.target.value)}
                />
              </Grid>
              <Grid item lg={6} md={6} xs={12}>
                <CustomTextField
                  name="State"
                  value={state}
                  onChange={(e) => setState(e.target.value)}
                />
              </Grid>

              <Grid item lg={12} md={12} xs={12}>
                <InputLabel
                  sx={{
                    fontWeight: 500,
                    fontSize: '13px',
                    fontFamily: 'outfit',
                    mb: 1,
                  }}
                >
                  Restaurant Address
                </InputLabel>
                <CustomAddress
                  onAddressChange={handleLocationChange}
                  updateAddress={data?.Address}
                />
              </Grid>
              {/* <Grid item lg={6} xs={12}>
       <CustomTextField name="Address Two"/>
              </Grid> */}
              <Grid item lg={12} xs={12}>
                <InputLabel
                  sx={{
                    fontSize: '13px',
                    fontFamily: 'outfit',
                    mb: 1,
                    fontWeight: 500,
                  }}
                >
                  What is the average cost per guest at your restaurant?
                </InputLabel>
                <Box
                  sx={{ border: '1px solid #ccc', borderRadius: '5px', p: 3 }}
                >
                  <RadioGroup
                    aria-labelledby="demo-radio-buttons-group-label"
                    defaultValue="female"
                    name="radio-buttons-group"
                    value={averageCost}
                    onChange={handleRadioChange}
                  >
                    <FormControlLabel
                      sx={{
                        '& > span': {
                          fontFamily: 'outfit',
                          fontSize: '12px',
                        },
                      }}
                      value="10000"
                      control={<Radio />}
                      label="₦10,000 and under (₦)"
                    />
                    <FormControlLabel
                      sx={{
                        '& > span': {
                          fontFamily: 'outfit',
                          fontSize: '12px',
                        },
                      }}
                      value="20000"
                      control={<Radio />}
                      label="₦20,000 (₦)"
                    />
                    <FormControlLabel
                      sx={{
                        '& > span': {
                          fontFamily: 'outfit',
                          fontSize: '12px',
                        },
                      }}
                      value="50000"
                      control={<Radio />}
                      label="₦30,000 (₦)"
                    />
                    <FormControlLabel
                      sx={{
                        '& > span': {
                          fontFamily: 'outfit',
                          fontSize: '12px',
                        },
                      }}
                      value="40000"
                      control={<Radio />}
                      label="₦40,000 (₦)"
                    />
                    <FormControlLabel
                      sx={{
                        '& > span': {
                          fontFamily: 'outfit',
                          fontSize: '12px',
                        },
                      }}
                      value="50000 and above"
                      control={<Radio />}
                      label="₦50,000 and above (₦)"
                    />
                  </RadioGroup>
                </Box>
              </Grid>
            </Grid>
            <Box sx={{ mt: 2, mb: 3 }} align="right">
              <Button variant="contained" onClick={handleEdit}>
                Save Changes
              </Button>
            </Box>
          </Box>
        </Box>
      </Modal>
    </>
  );
};

export default Section1;
