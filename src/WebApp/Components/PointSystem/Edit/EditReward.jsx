import {
  Box,
  Button,
  Grid,
  IconButton,
  InputLabel,
  MenuItem,
  TextField,
  Typography,
} from '@mui/material';
import { useEffect, useState } from 'react';
import CustomModal from '../../../Common/CustomModal';
import { IoAddCircleOutline } from 'react-icons/io5';
import delIcon from '../../../../assets/Icons/delete.svg';
import { CiEdit } from 'react-icons/ci';
import { deleteReward } from '../../../../service/api';
import useAlerts from '../../../hooks/useAlerts';

const EditReward = ({ open, onClose, action, data }) => {
  const [rewards, setRewards] = useState([]);
  const [loading, setLoading] = useState(false);
  const handleAlert = useAlerts();

  const [values, setValues] = useState({
    rewardType: null,
    itemName: null,
    rewardName: null,
    pointNeeded: null,
  });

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

  useEffect(() => {
    if (data) {
      setRewards(data?.PointAnalysis);
    }
  }, [data]);
  const handleNext = () => {};

  const [openAdd, setOpenAdd] = useState(false);

  const [editData, setEditData] = useState(null);

  const handleOpenAdd = (data) => {
    setOpenAdd(true);
    setEditData(data);
  };

  useEffect(() => {
    setValues({
      rewardType: 'Point',
      itemName: editData?.ItemName,
      rewardName: editData?.Name,
      pointNeeded: editData?.Value,
    });
  });

  const handleDeleteReward = async (id) => {
    setLoading(true);

    await deleteReward(id)
      .then((res) => {
        if (res?.data?.status) {
          handleAlert({
            message: ``,
            variant: 'Reward deleted successfully',
          });
          action();
        } else {
          handleAlert({
            message: `${res?.data?.error_message}`,
            variant: 'error',
          });
        }
      })
      .catch((err) => {
        handleAlert({ message: `${err?.message}`, variant: 'error' });
      })
      .finally(() => {
        setLoading(false);
      });
  };

  return (
    <>
      <CustomModal open={open} onClose={onClose} title="Modify Rewards">
        <Box sx={{ p: 3, width: '50vw' }}>
          {rewards?.length > 0 && (
            <>
              {rewards?.map((item, index) => (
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
                        {item?.Name} -{' '}
                        <span style={{ color: '#717171', fontSize: '14px' }}>
                          {' '}
                          {item?.ItemName}
                        </span>
                      </Typography>
                      <Typography sx={{ mt: 1, fontWeight: 700 }}>
                        <span style={{ fontWeight: 200 }}> Value:</span>{' '}
                        {item?.Value} /{' '}
                        <span style={{ fontWeight: 200 }}>
                          Customers Count :
                        </span>{' '}
                        {item?.CustomersCount}
                      </Typography>
                    </Box>
                    <Box>
                      <IconButton
                        onClick={() => handleOpenAdd(item)}
                        sx={{ mr: 1 }}
                      >
                        <CiEdit style={{ fontSize: '20px' }} />
                      </IconButton>
                      <IconButton
                        onClick={() => handleDeleteReward(item?.RewardId)}
                      >
                        <img src={delIcon} />
                      </IconButton>
                    </Box>
                  </Box>
                </>
              ))}
            </>
          )}
        </Box>
      </CustomModal>

      <CustomModal
        open={openAdd}
        onClose={() => {
          setOpenAdd(false);
          setEditData(null);
        }}
        title={`Edit Reward - ${editData?.Name}`}
      >
        <Box sx={{ p: 3 }}>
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
                Reward your customers for the amount they spend per transaction.
                The more they spend, the more they earn. Great for creating a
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
            <Button
              disabled={rewards.length === 0}
              onClick={handleNext}
              variant="contained"
              sx={{ height: '50px', width: '150px', borderRadius: '8px' }}
            >
              Next
            </Button>
          </Box>
        </Box>
      </CustomModal>
    </>
  );
};

export default EditReward;
