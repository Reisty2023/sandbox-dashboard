import {
  Button,
  Box,
  Typography,
  useTheme,
  useMediaQuery,
  Select,
  MenuItem,
} from '@mui/material';
import { useState } from 'react';

import CustomInput from '../CustomField/CustomInput';
import {
  addSpecialOccasion,
} from '../../../service/api';
import Loader from '../../Common/Loader';
import { useSnackbar } from 'notistack';
import CustomModal from '../../Common/CustomModal';
import CustomTextField from '../CustomField/CustomTextField';
import { useQueryGetFloorplan } from '../../../service/queries';



const CreateSpecialOccasion = ({ action }) => {
  const { enqueueSnackbar } = useSnackbar();

  const [isLoading, setIsLoading] = useState(false);
  const [from, setFrom] = useState('');
  const [to, setTo] = useState('');
  const [name, setName] = useState('');
  const [date, setDate] = useState('');

  const handleAlert = (variant, message) => {
    enqueueSnackbar(message, { variant });
  };


  const handleCreateReservationHour = async () => {
    setIsLoading(true);
    await addSpecialOccasion(name, date, from, to, false, selectedFloorplans)
      .then((res) => {
        setIsLoading(false);
        if (res.data.status) {
          handleAlert('success', 'Special occasion  created');
          handleCloseModal();
          action();
        } else {
          handleAlert('error', `${res?.data.error_message}`);
        }
      })
      .catch((err) => {
        setIsLoading(false);
      });
  };

  const [openModal, setOpenModal] = useState(false);

  const handleOpenModal = () => {
    setOpenModal(true);
  };

  const handleCloseModal = () => {
    setOpenModal(false);
  };

  const resWidth = {
    lg: 500,
    md: 500,
    sm: 400,
    xs: 350,
  };
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down('md'));

    const { data: floorplan, isPending } = useQueryGetFloorplan();

      const [selectedFloorplans, setSelectedFloorplans] = useState([]);
    
      const handleChangeSelectFloor = (event) => {
        const {
          target: { value },
        } = event;
        setSelectedFloorplans(
          // On autofill we get a stringified value.
          typeof value === 'string' ? value.split(',') : value,
        );
      };
  return (
    <>
      {isMobile ? (
        <Button
          fullWidth
          variant="contained"
          color="primary"
          onClick={handleOpenModal}
          sx={{ py: 1.5, px: 4, borderRadius: '10px', fontSize: '10px' }}
        >
          Add special occasion
        </Button>
      ) : (
        <Button
          variant="contained"
          color="primary"
          onClick={handleOpenModal}
          sx={{ py: 2, px: 4, borderRadius: '10px' }}
        >
          Add special occasion time
        </Button>
      )}

      <CustomModal
        open={openModal}
        onClose={handleCloseModal}
        title="Add  Special Occasion"
        width={resWidth}
      >
        <Box>
          {isLoading && <Loader />}

          <Box sx={{ mt: 4, bgcolor: '', borderRadius: 2, p: 2 }}>
            <Box sx={{ mt: 2 }}>
              <CustomTextField
                name="Name of event"
                value={name}
                onChange={(e) => setName(e.target.value)}
              />
            </Box>
            <Box sx={{ mt: 3 }}>
              <Typography
                sx={{
                  color: '#fff',
                  fontSize: '14px',
                  fontWeight: 500,
                  mb: 0,
                }}
              >
                Date of Event:
              </Typography>
              <CustomTextField
                type={'date'}
                value={date}
                onChange={(e) => setDate(e.target.value)}
              />
            </Box>
    <Box sx={{ mt: 2 }}>
              <Typography sx={{ fontSize: '14px', fontWeight: 500 }}>
                Floorplan
              </Typography>

              <Select
                multiple
                disabled={isPending}
                fullWidth
                value={isPending ? "Loading..." : selectedFloorplans}
                onChange={handleChangeSelectFloor}
                sx={{
                  my: 2,
                  mt:1,
                  borderRadius: '10px',
                  fontFamily: 'outfit',

                  fontSize: '13px',
                  border: '1px solid #ccc',
                }}
                
                displayEmpty
                inputProps={{
                  'aria-label': 'Without label',
                  style: {
                    fontSize: '13px',
                    borderRadius: '10px',
                    offset: ' 1px solid #737373',
                  },
                }}
              >
            
                {floorplan &&
                  floorplan?.map((plan, idx) => (
                    <MenuItem
                      key={idx}
                      value={plan?.Id}
                      sx={{ fontWeight: 200, fontSize: '13px' }}
                    >
                      {plan?.Name}
                    </MenuItem>
                  ))}
              </Select>
              <Box align="right">
                <Button
                  onClick={() => setSelectedFloorplans([])}
                  sx={{ py: 0, m: 0 }}
                >
                  Clear All
                </Button>
              </Box>
            </Box>
            <Box
              sx={{
                mt: 3,
                alignItems: 'center',
              }}
            >
              <Typography
                sx={{
                  color: '#fff',
                  fontSize: '13px',
                  fontWeight: 500,
                  fontFamily: 'outfit',
                }}
              >
                Time of Event:
              </Typography>

              <Box
                sx={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                  columnGap: 2,
                }}
              >
                <Box sx={{ width: '45%' }}>
                  <Typography
                    sx={{ fontSize: '12px', color: '#fff', mt: 2, mb: 1 }}
                  >
                    From:
                  </Typography>
                  <CustomInput
                    size="normal"
                    type="time"
                    value={from}
                    onChange={(e) => setFrom(e.target.value)}
                  />
                </Box>
                <Box sx={{ width: '45%' }}>
                  <Typography
                    sx={{ fontSize: '12px', color: '#fff', mt: 2, mb: 1 }}
                  >
                    To:
                  </Typography>
                  <CustomInput
                    size="normal"
                    type="time"
                    value={to}
                    onChange={(e) => setTo(e.target.value)}
                  />
                </Box>
              </Box>

              <Box align="right" sx={{ mt: 4 }}>
                <Button
                  disabled={!to || !from || !name || !date}
                  variant="contained"
                  fullWidth
                  sx={{
                    py: 2,
                    px: 4,
                    borderRadius: '10px',
                    textTransform: 'initial',
                    fontFamily: 'outfit',
                    fontWeight: 500,
                  }}
                  onClick={() => {
                    handleCreateReservationHour();
                  }}
                >
                  Create
                </Button>
              </Box>
            </Box>
          </Box>
        </Box>
      </CustomModal>
    </>
  );
};

export default CreateSpecialOccasion;
