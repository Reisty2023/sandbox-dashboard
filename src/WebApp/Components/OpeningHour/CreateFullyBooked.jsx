import {
  Button,
  Box,
  Typography,
  useMediaQuery,
  useTheme,
  MenuItem,
  Select,
} from '@mui/material';
import React, { useState } from 'react';

import { format, parseISO } from 'date-fns';
import { addSpecialOccasion } from '../../../service/api';
import Loader from '../../Common/Loader';
import { useSnackbar } from 'notistack';

import CustomModal from '../../Common/CustomModal';

import Calender from '../../Common/Calender';
import { useQueryGetFloorplan } from '../../../service/queries';

const CreateFullyBooked = ({ action }) => {
  const { enqueueSnackbar } = useSnackbar();
  const [open, setOpen] = React.useState(false);

  const [isLoading, setIsLoading] = useState(false);

  const dateObject = new Date();
  const toDate = dateObject.toISOString().split('T')[0];
  const [value, setValue] = React.useState(toDate);
  const parsedDate = parseISO(value);
  const formattedDate1 = format(parsedDate, 'EEEE, MMMM d');

  const handleAlert = (variant, message) => {
    enqueueSnackbar(message, { variant });
  };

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

  const handleCreateReservationHour = async () => {
    setIsLoading(true);
    await addSpecialOccasion(null, value, null, null, true, selectedFloorplans)
      .then((res) => {
        setIsLoading(false);
        if (res.data.status) {
          handleAlert('success', `Fully booked created for ${formattedDate1}`);
          handleCloseModal();
          action();
        } else {
          handleAlert('error', `${res?.data.error_message}`);
        }
      })
      .catch((err) => {
        setIsLoading(false);

        // handleAlert("error", `${err}`);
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
  return (
    <>
      {isMobile ? (
        <Button
          variant="contained"
          color="primary"
          fullWidth
          onClick={handleOpenModal}
          sx={{ py: 1.5, px: 4, borderRadius: '10px', fontSize: '10px' }}
        >
          Fully Booked
        </Button>
      ) : (
        <Button
          variant="contained"
          color="primary"
          onClick={handleOpenModal}
          sx={{ py: 2, px: 4, borderRadius: '10px' }}
        >
          Fully Booked
        </Button>
      )}



      <CustomModal
        open={openModal}
        onClose={handleCloseModal}
        title=" Fully Booked"
        width={resWidth}
      >
        <Box sx={{px:4}}>
          {isLoading && <Loader />}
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
            <MenuItem  sx={{ fontWeight: 200, fontSize: '13px' }} disabled value="">Select</MenuItem>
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
          <Box sx={{ mt: 2, bgcolor: '',}}>
            <Calender
              future={false}
              past={false}
              onChildValue={(value) => setValue(value)}
            />
            <Typography
              sx={{
                color: '#fff',
                fontSize: '20px',
                fontWeight: 700,
                textAlign: 'center',
                mb: 1,
                mt:4
              }}
            >
              {formattedDate1}
            </Typography>

            <Box
              sx={{
                mt: 3,
                alignItems: 'center',
              }}
            >
              <Box align="right" sx={{ mt: 4 }}>
                <Button
                  // disabled={}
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

export default CreateFullyBooked;
