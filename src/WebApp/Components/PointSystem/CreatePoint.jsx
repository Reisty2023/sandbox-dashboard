import React, { useEffect, useState } from 'react';
import {
  Box,
  Button,
  Divider,
  Grid,
  IconButton,
  InputAdornment,
  InputLabel,
  ListItemButton,
  MenuItem,
  TextField,
  Typography,
} from '@mui/material';

import { createPoint } from '../../../service/api';
import { IoAddCircleOutline } from 'react-icons/io5';
import delIcon from '../../../assets/Icons/delete.svg';

import useAlerts from '../../hooks/useAlerts';

import Header from '../Header';
import { useNavigate } from 'react-router-dom';
import { PATHS } from '../../../Routes/route.path';
import Loader from '../../Common/Loader';

const CreatePoint = () => {
  const handleAlert = useAlerts();

  const navigate = useNavigate();

  const [isLoading, setIsLoading] = useState(false);

  const [stepOneData, setStepOneData] = useState('');
  const [stepTwoData, setStepTwoData] = useState(null);
  const [stepThreeData, setStepThreeData] = useState(null);

  const handleCreatePoint = async () => {
    setIsLoading(true);
    await createPoint(
      stepTwoData.earn,
      stepTwoData.from,
      stepTwoData.to,
      stepThreeData,
    )
      .then((res) => {
        if (res?.data?.status) {
          handleAlert({
            message: `Point created successfully`,
            variant: 'success',
          });
          navigate(PATHS.DASHBOARD.POINT_SYSTEM);
        } else {
          handleAlert({
            message: `${res?.data?.error_message}`,
            variant: 'error',
          });
        }
      })
      .catch((err) => {
        // console.log(err);
        // handleAlert({ message: `${err?.message}`, variant: "error" });
      })
      .finally(() => {
        setIsLoading(false);
      });
  };

  const [activeStep, setActiveStep] = useState(1);

  const labels = [
    'Customize your reward programme',
    'Select reward type',
    'Set up your rewards',
    'Review and Setup',
  ];

  const desc = [
    'Specify if you want your customers to earn points, prizes or a custom name',
    'Your reward type determines how your customers will earn points and rewards.',
    'Create up to 20 rewards that your customers can earn',
    'Make sure all details of your prizes are correct before making it available to your customers',
  ];

  const handleStepOneData = (data) => {
    setStepOneData(data);
  };
  const handleStepTwoData = (data) => {
    setStepTwoData(data);
  };
  const handleStepThreeData = (data) => {
    setStepThreeData(data);
  };

  return (
    <>
      {isLoading && <Loader />}
      <Header
        title="Create Point System"
        description="Manage and update essential restaurant details, including name, location, contact information, and logo"
      />

      <Box
        sx={{
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
        }}
      >
        <Box sx={{ mt: 10 }}>
          <Typography sx={{}}>STEP {activeStep} of 4</Typography>
        </Box>
        <Typography sx={{ mt: 5, fontWeight: 700, fontSize: '16px' }}>
          {labels[activeStep - 1]}
        </Typography>
        <Typography sx={{ mt: 3, fontWeight: 200 }}>
          {desc[activeStep - 1]}
        </Typography>

        <Box sx={{ mt: 4, width: '50%' }}>
          {activeStep === 1 && (
            <FirstStep
              activeStep={activeStep}
              setActiveStep={setActiveStep}
              handleStepOneData={handleStepOneData}
            />
          )}
          {activeStep === 2 && (
            <SecondStep
              activeStep={activeStep}
              setActiveStep={setActiveStep}
              handleStepTwoData={handleStepTwoData}
            />
          )}
          {activeStep === 3 && (
            <ThirdStep
              activeStep={activeStep}
              setActiveStep={setActiveStep}
              handleStepThreeData={handleStepThreeData}
            />
          )}
          {activeStep === 4 && (
            <>
              <Box
                sx={{
                  border: '1px solid',
                  borderColor: 'primary.main',
                  borderRadius: '8px',
                  p: 3,
                  bgcolor: '#1a1a1ab7',
                  boxSizing: ' border-box',
                }}
              >
                <Typography sx={{ fontSize: '20px', fontWeight: 600, mb: 2 }}>
                  Rewards
                </Typography>

                {stepThreeData.map((item, index) => (
                  <>
                    <Box
                      key={index}
                      sx={{
                        display: 'flex',
                        justifyContent: 'space-between',
                        alignItems: 'center',
                        mb: 2,
                        height: '85px',
                        border: '1px solid #717171',
                        borderRadius: '8px',
                        p: 3,
                        boxSizing: 'border-box',
                        bgcolor: '#1a1a1ab7',
                      }}
                    >
                      <Box>
                        <Typography
                          sx={{ fontSize: '16px', fontFamily: 'optima' }}
                        >
                          {item?.itemName} -{' '}
                          <span style={{ color: '#717171', fontSize: '14px' }}>
                            {' '}
                            Reward {index + 1}
                          </span>
                        </Typography>
                        <Typography sx={{ mt: 1, fontWeight: 700 }}>
                          <span style={{ fontWeight: 200 }}>
                            {' '}
                            {item.rewardType} |
                          </span>{' '}
                          {item?.pointNeeded}
                        </Typography>
                      </Box>
                      <Box>
                        <IconButton>
                          <img src={delIcon} />
                        </IconButton>
                      </Box>
                    </Box>
                  </>
                ))}
              </Box>
              <Box
                sx={{
                  mt: 5,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  columnGap: 3,
                }}
              >
                {activeStep > 1 && (
                  <Button
                    onClick={() => setActiveStep((prev) => prev - 1)}
                    variant="contained"
                    sx={{
                      bgcolor: '#fff',
                      color: 'primary.main',
                      height: '50px',
                      width: '150px',
                      borderRadius: '8px',
                    }}
                  >
                    Back
                  </Button>
                )}

                <Button
                  onClick={handleCreatePoint}
                  variant="contained"
                  sx={{ height: '50px', width: '150px', borderRadius: '8px' }}
                >
                  Next
                </Button>
              </Box>
            </>
          )}
        </Box>
      </Box>
    </>
  );
};

export default CreatePoint;

const FirstStep = ({ activeStep, setActiveStep, handleStepOneData }) => {
  const [type, setType] = useState('');

  const savedType = localStorage.getItem('point_type');
  console.log(typeof savedType, 'Saved');

  useEffect(() => {
    if (savedType) {
      setType(savedType);
    }
  }, [savedType]);

  const handleNext = () => {
    localStorage.setItem('point_type', type);
    setActiveStep((prev) => prev + 1);
    handleStepOneData(type);
  };
  return (
    <>
      <Box sx={{}}>
        <ListItemButton
          selected={type === 'Points'}
          onClick={() => setType('Points')}
          sx={{
            borderRadius: '8px',
            border: '1px solid #dadada',
            height: '70px',
          }}
        >
          <Typography>Points</Typography>
        </ListItemButton>
        <ListItemButton
          selected={type === 'Prize'}
          onClick={() => setType('Prize')}
          sx={{
            borderRadius: '8px',
            border: '1px solid #dadada',
            height: '70px',
            mt: 2,
          }}
        >
          {' '}
          <Typography>Prize</Typography>
        </ListItemButton>
        <ListItemButton
          selected={type === 'Custom'}
          onClick={() => setType('Custom')}
          sx={{
            borderRadius: '8px',
            border: '1px solid #dadada',
            height: '70px',
            mt: 2,
          }}
        >
          {' '}
          <Typography>Custom</Typography>
        </ListItemButton>
      </Box>
      <Box
        sx={{
          mt: 5,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          columnGap: 3,
        }}
      >
        {activeStep > 1 && (
          <Button
            onClick={handleNext}
            variant="contained"
            sx={{
              bgcolor: '#fff',
              color: 'primary.main',
              height: '50px',
              width: '150px',
              borderRadius: '8px',
            }}
          >
            Back
          </Button>
        )}

        <Button
          disabled={!type}
          onClick={handleNext}
          variant="contained"
          sx={{ height: '50px', width: '150px', borderRadius: '8px' }}
        >
          Next
        </Button>
      </Box>
    </>
  );
};

const SecondStep = ({ activeStep, setActiveStep, handleStepTwoData }) => {
  const [values, setValues] = useState({
    reservationCount: 1,
    earn: null,
    from: null,
    to: null,
  });

  const savedDetails = localStorage.getItem('point_details');
  useEffect(() => {
    const parsedObject = JSON.parse(savedDetails);
    if (savedDetails) {
      setValues(parsedObject);
    }
  }, [savedDetails]);

  console.log(savedDetails, 'Dtails');
  const handleNext = () => {
    setActiveStep((prev) => prev + 1);
    handleStepTwoData(values);
    localStorage.setItem('point_details', JSON.stringify(values));
  };

  const { reservationCount, earn, from, to } = values;
  return (
    <>
      <Box
        sx={{
          border: '1px solid',
          borderColor: 'primary.main',
          borderRadius: '8px',
          p: 3,
          bgcolor: '#1a1a1ab7',
          boxSizing: ' border-box',
        }}
      >
        <Box
          sx={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
          }}
        >
          <Typography sx={{ fontWeight: 700, fontSize: '16px' }}>
            Reservation based
          </Typography>
        </Box>
        <Typography
          sx={{ fontSize: '12px', fontWeight: 300, mt: 1, lineHeight: '14px' }}
        >
          Reward your customers for the amount of reservations they complete.
          The more they complete, the more they earn. Great for creating a
          multi-tiered rewards programme.
        </Typography>

        <Box sx={{ mt: 3 }}>
          <Grid container spacing={2}>
            <Grid item md={6}>
              <Box sx={{}}>
                <InputLabel>Everytime a customer completes</InputLabel>
                <TextField
                  fullWidth
                  value={reservationCount}
                  onChange={(e) =>
                    setValues({ ...values, reservationCount: e.target.value })
                  }
                  disabled={true}
                  margin="dense"
                  type="number"
                  placeholder="0"
                  InputProps={{
                    style: { borderRadius: '8px' },
                    endAdornment: (
                      <InputAdornment position="end">
                        <Typography sx={{ color: '#ccccccb7' }}>
                          reservations
                        </Typography>
                      </InputAdornment>
                    ),
                  }}
                  sx={{
                    '& .MuiOutlinedInput-root': {
                      '& fieldset': { borderColor: '#DADADA' },
                    },
                  }}
                />
              </Box>
            </Grid>
            <Grid item md={6}>
              <Box sx={{}}>
                <InputLabel>Customers earn</InputLabel>
                <TextField
                  value={earn}
                  onChange={(e) =>
                    setValues({ ...values, earn: e.target.value })
                  }
                  fullWidth
                  margin="dense"
                  type="number"
                  placeholder="0"
                  InputProps={{
                    style: { borderRadius: '8px' },
                    endAdornment: (
                      <InputAdornment position="end">
                        <Typography sx={{ color: '#ccccccb7' }}>
                          points
                        </Typography>
                      </InputAdornment>
                    ),
                  }}
                  sx={{
                    '& .MuiOutlinedInput-root': {
                      '& fieldset': { borderColor: '#DADADA' },
                    },
                  }}
                />
              </Box>
            </Grid>
            <Grid item md={12}>
              <Box>
                <InputLabel>Duration</InputLabel>
              </Box>
            </Grid>
            <Grid item md={6}>
              <Box sx={{}}>
                <InputLabel>From:</InputLabel>
                <TextField
                  value={from}
                  onChange={(e) =>
                    setValues({ ...values, from: e.target.value })
                  }
                  fullWidth
                  margin="dense"
                  type="time"
                  placeholder="0"
                  InputProps={{ style: { borderRadius: '8px' } }}
                  sx={{
                    '& .MuiOutlinedInput-root': {
                      '& fieldset': { borderColor: '#DADADA' },
                    },
                  }}
                />
              </Box>
            </Grid>
            <Grid item md={6}>
              <Box sx={{}}>
                <InputLabel>To:</InputLabel>
                <TextField
                  value={to}
                  onChange={(e) => setValues({ ...values, to: e.target.value })}
                  fullWidth
                  margin="dense"
                  type="time"
                  placeholder="0"
                  InputProps={{ style: { borderRadius: '8px' } }}
                  sx={{
                    '& .MuiOutlinedInput-root': {
                      '& fieldset': { borderColor: '#DADADA' },
                    },
                  }}
                />
              </Box>
            </Grid>
            <Grid item md={12}>
              <Box>
                <Divider />
              </Box>
            </Grid>
          </Grid>
        </Box>
      </Box>
      <Box
        sx={{
          border: '1px solid',
          borderColor: '#dadada',
          borderRadius: '8px',
          p: 3,
          bgcolor: '#1a1a1ab7',
          boxSizing: ' border-box',
          mt: 3,
        }}
      >
        <Box
          sx={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
          }}
        >
          <Typography sx={{ fontWeight: 700, fontSize: '16px' }}>
            Amount spent
          </Typography>
          <Typography
            sx={{
              bgcolor: '#DF8E14',
              py: 0.5,
              px: 2,
              borderRadius: '4px',
              fontSize: '10px',
            }}
          >
            Coming soon
          </Typography>
        </Box>
        {/* <Typography
          sx={{ fontSize: "12px", fontWeight: 300, mt: 1, lineHeight: "14px" }}
        >
          Reward your customers for the amount they spend per transaction. The
          more they spend, the more they earn. Great for creating a multi-tiered
          rewards programme.
        </Typography>

        <Box sx={{ mt: 3 }}>
          <Grid container spacing={2}>
            <Grid item md={6}>
              <Box sx={{}}>
                <InputLabel disabled>Everytime a customer spends</InputLabel>
                <TextField
                  fullWidth
                  margin="dense"
                  type="number"
                  disabled
                  placeholder="0"
                  InputProps={{ style: { borderRadius: "8px" } }}
                  sx={{
                    "& .MuiOutlinedInput-root": {
                      "& fieldset": { borderColor: "#DADADA" },
                    },
                  }}
                />
              </Box>
            </Grid>
            <Grid item md={6}>
              <Box sx={{}}>
                <InputLabel disabled>Customers earn</InputLabel>
                <TextField
                  fullWidth
                  margin="dense"
                  type="number"
                  disabled
                  placeholder="0"
                  InputProps={{ style: { borderRadius: "8px" } }}
                  sx={{
                    "& .MuiOutlinedInput-root": {
                      "& fieldset": { borderColor: "#DADADA" },
                    },
                  }}
                />
              </Box>
            </Grid>
            <Grid item md={12}>
              <Box>
                <InputLabel>Time Interval</InputLabel>
              </Box>
            </Grid>
            <Grid item md={6}>
              <Box sx={{}}>
                <InputLabel disabled>From:</InputLabel>
                <TextField
                  fullWidth
                  margin="dense"
                  type="time"
                  disabled
                  placeholder="0"
                  InputProps={{ style: { borderRadius: "8px" } }}
                  sx={{
                    "& .MuiOutlinedInput-root": {
                      "& fieldset": { borderColor: "#DADADA" },
                    },
                  }}
                />
              </Box>
            </Grid>
            <Grid item md={6}>
              <Box sx={{}}>
                <InputLabel disabled>To:</InputLabel>
                <TextField
                  fullWidth
                  margin="dense"
                  type="time"
                  disabled
                  placeholder="0"
                  InputProps={{ style: { borderRadius: "8px" } }}
                  sx={{
                    "& .MuiOutlinedInput-root": {
                      "& fieldset": { borderColor: "#DADADA" },
                    },
                  }}
                />
              </Box>
            </Grid>
            <Grid item md={12}>
              <Box>
                <Divider/>
              </Box>
            </Grid>
            <Grid item md={6}>
              <Box sx={{}}>
                <InputLabel disabled>From:</InputLabel>
                <TextField
                  fullWidth
                  margin="dense"
                  type="date"
                  disabled
                  placeholder="0"
                  InputProps={{ style: { borderRadius: "8px" } }}
                  sx={{
                    "& .MuiOutlinedInput-root": {
                      "& fieldset": { borderColor: "#DADADA" },
                    },
                  }}
                />
              </Box>
            </Grid>
            <Grid item md={6}>
              <Box sx={{}}>
                <InputLabel disabled>To:</InputLabel>
                <TextField
                  fullWidth
                  margin="dense"
                  type="date"
                  disabled
                  placeholder="0"
                  InputProps={{ style: { borderRadius: "8px" } }}
                  sx={{
                    "& .MuiOutlinedInput-root": {
                      "& fieldset": { borderColor: "#DADADA" },
                    },
                  }}
                />
              </Box>
            </Grid>
          </Grid>
        </Box> */}
      </Box>

      <Box
        sx={{
          mt: 5,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          columnGap: 3,
        }}
      >
        {activeStep > 1 && (
          <Button
            onClick={() => setActiveStep((prev) => prev - 1)}
            variant="contained"
            sx={{
              bgcolor: '#fff',
              color: 'primary.main',
              height: '50px',
              width: '150px',
              borderRadius: '8px',
            }}
          >
            Back
          </Button>
        )}

        <Button
          disabled={!reservationCount || !earn || !from || !to}
          onClick={handleNext}
          variant="contained"
          sx={{ height: '50px', width: '150px', borderRadius: '8px' }}
        >
          Next
        </Button>
      </Box>
    </>
  );
};

const ThirdStep = ({ activeStep, setActiveStep, handleStepThreeData }) => {
  const [rewards, setRewards] = useState([]);

  const [values, setValues] = useState({
    rewardType: null,
    itemName: null,
    rewardName: null,
    pointNeeded: null,
  });

  const savedRewards = localStorage.getItem('reward_details');
  const savedCurrent = localStorage.getItem('current_reward');

  useEffect(() => {
    const parseReward = JSON.parse(savedRewards);
    const parseCurrent = JSON.parse(savedCurrent);

    if (parseCurrent || parseReward) {
      setRewards(parseReward);
      setValues(parseCurrent);
    }
  }, [savedCurrent, savedRewards]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setValues((prev) => ({ ...prev, [name]: value }));
  };

  const handleSave = () => {
    if (
      values.rewardType &&
      values.itemName &&
      values.rewardName &&
      values.pointNeeded
    ) {
      setRewards((prev) => [...prev, values]);
      setValues({
        rewardType: 'Point',
        itemName: '',
        rewardName: '',
        pointNeeded: '',
      });
    }
  };

  const handleNext = () => {
    setActiveStep((prev) => prev + 1);
    handleStepThreeData(rewards);
    localStorage.setItem('reward_details', JSON.stringify(rewards));
    localStorage.setItem('current_reward', JSON.stringify(values));
  };

  return (
    <>
      {rewards.length > 0 && (
        <>
          {rewards.map((item, index) => (
            <>
              <Box
                key={index}
                sx={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                  mb: 2,
                  height: '85px',
                  border: '1px solid #717171',
                  borderRadius: '8px',
                  p: 3,
                  boxSizing: 'border-box',
                  bgcolor: '#1a1a1ab7',
                }}
              >
                <Box>
                  <Typography sx={{ fontSize: '16px', fontFamily: 'optima' }}>
                    {item?.itemName} -{' '}
                    <span style={{ color: '#717171', fontSize: '14px' }}>
                      {' '}
                      Reward {index + 1}
                    </span>
                  </Typography>
                  <Typography sx={{ mt: 1, fontWeight: 700 }}>
                    <span style={{ fontWeight: 200 }}>
                      {' '}
                      {item?.rewardType} |{' '}
                    </span>{' '}
                    {item?.pointNeeded}
                  </Typography>
                </Box>
                <Box>
                  <IconButton>
                    <img src={delIcon} />
                  </IconButton>
                </Box>
              </Box>
            </>
          ))}
        </>
      )}
      <Box
        sx={{
          border: '1px solid',
          borderColor: 'primary.main',
          borderRadius: '8px',
          p: 3,
          bgcolor: '#1a1a1ab7',
          boxSizing: ' border-box',
        }}
      >
        <Box>
          <Typography sx={{ fontWeight: 700, fontSize: '16px' }}>
            Reward {rewards.length + 1}
          </Typography>
          <Typography
            sx={{
              fontSize: '12px',
              fontWeight: 300,
              mt: 1,
              lineHeight: '14px',
            }}
          >
            Reward your customers for the amount they spend per transaction. The
            more they spend, the more they earn. Great for creating a
            multi-tiered rewards programme.
          </Typography>
        </Box>
        <Box sx={{ mt: 3 }}>
          <Grid container spacing={2}>
            <Grid item md={6} xs={12}>
              <Box>
                <InputLabel sx={{}}>Reward Type</InputLabel>
                <TextField
                  select
                  fullWidth
                  name="rewardType"
                  value={values.rewardType}
                  onChange={handleChange}
                  margin="dense"
                  type="text"
                  placeholder="Free Gift"
                  InputProps={{
                    style: { borderRadius: '8px' },
                  }}
                  sx={{
                    '& .MuiOutlinedInput-root': {
                      '& fieldset': { borderColor: '#DADADA' },
                    },
                  }}
                >
                  <MenuItem value="Point">Point</MenuItem>
                  <MenuItem value="Free gift">Free gift</MenuItem>
                  <MenuItem value="Free money">Free money</MenuItem>
                </TextField>
              </Box>
            </Grid>
            <Grid item md={6} xs={12}>
              <Box>
                <InputLabel sx={{}}>Item Name</InputLabel>
                <TextField
                  name="itemName"
                  placeholder="Name of Item on Menu"
                  value={values.itemName}
                  onChange={handleChange}
                  fullWidth
                  margin="dense"
                  InputProps={{
                    style: { borderRadius: '8px' },
                  }}
                  sx={{
                    '& .MuiOutlinedInput-root': {
                      '& fieldset': { borderColor: '#DADADA' },
                    },
                  }}
                />
              </Box>
            </Grid>
            <Grid item md={12} xs={12}>
              <Box>
                <InputLabel sx={{}}>Points needed to earn this</InputLabel>
                <TextField
                  name="pointNeeded"
                  value={values.pointNeeded}
                  onChange={handleChange}
                  fullWidth
                  margin="dense"
                  type="number"
                  placeholder="0"
                  FormHelperTextProps={{
                    style: {
                      fontSize: '10px',
                    },
                  }}
                  helperText="Customers need to spend 1000naira to warn 1 point"
                  InputProps={{
                    style: { borderRadius: '8px' },
                  }}
                  sx={{
                    '& .MuiOutlinedInput-root': {
                      '& fieldset': { borderColor: '#DADADA' },
                    },
                  }}
                />
              </Box>
            </Grid>
            <Grid item md={12} xs={12}>
              <Box>
                <InputLabel sx={{}}>Reward Name</InputLabel>
                <TextField
                  name="rewardName"
                  value={values.rewardName}
                  onChange={handleChange}
                  fullWidth
                  margin="dense"
                  FormHelperTextProps={{
                    style: {
                      fontSize: '10px',
                    },
                  }}
                  helperText="Your reward name will be dispalyed to your customers in their app"
                  InputProps={{
                    style: { borderRadius: '8px' },
                  }}
                  sx={{
                    '& .MuiOutlinedInput-root': {
                      '& fieldset': { borderColor: '#DADADA' },
                    },
                  }}
                />
              </Box>
            </Grid>
          </Grid>
        </Box>
      </Box>
      <Box align="right">
        <Button
          onClick={handleSave}
          sx={{
            bgcolor: '#fff',
            color: 'primary.main',
            mt: 2,
            py: 1,
            px: 2,
            borderRadius: '8px',
          }}
          startIcon={<IoAddCircleOutline />}
        >
          {' '}
          Add another reward
        </Button>
      </Box>
      <Box
        sx={{
          mt: 5,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          columnGap: 3,
        }}
      >
        {activeStep > 1 && (
          <Button
            onClick={() => setActiveStep((prev) => prev - 1)}
            variant="contained"
            sx={{
              bgcolor: '#fff',
              color: 'primary.main',
              height: '50px',
              width: '150px',
              borderRadius: '8px',
            }}
          >
            Back
          </Button>
        )}

        <Button
          disabled={rewards.length === 0}
          onClick={handleNext}
          variant="contained"
          sx={{ height: '50px', width: '150px', borderRadius: '8px' }}
        >
          Next
        </Button>
      </Box>
    </>
  );
};
