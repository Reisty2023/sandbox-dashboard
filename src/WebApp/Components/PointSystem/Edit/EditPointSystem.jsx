import {
  Box,
  Button,
  Divider,
  Grid,
  InputAdornment,
  InputLabel,
  Modal,
  TextField,
  Typography,
} from '@mui/material';
import { useEffect, useState } from 'react';
import CustomModal from '../../../Common/CustomModal';
import { editPointSystem } from '../../../../service/api';
import useAlerts from '../../../hooks/useAlerts';
import Loader from '../../../Common/Loader';

const EditPointSystem = ({ open, onClose, data, action }) => {
  const [values, setValues] = useState({
    name: null,
    earn: null,
    from: null,
    to: null,
  });

  const handleAlert = useAlerts();

  useEffect(() => {
    if (data) {
      setValues({
        from: data?.From?.slice(0, 5),
        to: data?.To,
        name: data?.Name,
        earn: data?.Value,
      });
    }
  }, [data]);

  const [loading, setLoading] = useState(false);

  const { name, earn, from, to } = values;

  const handleNext = async () => {
    setLoading(true);
    await editPointSystem(earn, from, to, data?.Id, name)
      .then((res) => {
        if (res?.data?.status) {
          handleAlert({
            message: `Point details updated successfully`,
            variant: 'success',
          });
          action();
          onClose();
        } else {
          handleAlert({
            message: `${res?.data?.error_message}`,
            variant: 'error',
          });
        }
        action();
      })
      .catch((err) => {
        // handleAlert({ message: `${err?.message}`, variant: "error" });
      })
      .finally(() => {
        setLoading(false);
      });
  };

  return (
    <>
      {loading && <Loader />}
      <CustomModal open={open} onClose={onClose} title="Edit Point System">
        <Box sx={{ p: 3, boxSizing: 'border-box' }}>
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
              sx={{
                fontSize: '12px',
                fontWeight: 300,
                mt: 1,
                lineHeight: '14px',
              }}
            >
              Reward your customers for the amount of reservations they
              complete. The more they complete, the more they earn. Great for
              creating a multi-tiered rewards programme.
            </Typography>

            <Box sx={{ mt: 3 }}>
              <Grid container spacing={2}>
                {/* <Grid item md={6}>
                  <Box sx={{}}>
                    <InputLabel>Point Name</InputLabel>
                    <TextField
                      fullWidth
                      value={name}
                      onChange={(e) =>
                        setValues({ ...values, name: e.target.value })
                      }
                      margin="dense"
                      InputProps={{
                        style: { borderRadius: "8px" },
                      }}
                      sx={{
                        "& .MuiOutlinedInput-root": {
                          "& fieldset": { borderColor: "#DADADA" },
                        },
                      }}
                    />
                  </Box>
                </Grid> */}
                <Grid item md={12}>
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
                    <InputLabel>To: {to}</InputLabel>
                    <TextField
                      value={to}
                      onChange={(e) =>
                        setValues({ ...values, to: e.target.value })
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
              mt: 5,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              columnGap: 3,
            }}
          >
            <Button
              disabled={!name || !earn || !from || !to}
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

export default EditPointSystem;
