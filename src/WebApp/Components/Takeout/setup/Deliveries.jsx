import {
  Box,
  Button,
  IconButton,
  InputAdornment,
  InputLabel,
  MenuItem,
  TextField,
  Typography,
} from '@mui/material';
import React, { useEffect, useState } from 'react';
import { getLocalization } from '../../../../service/api';

const Deliveries = ({
  prevData,
  delIcon,
  isEdit,
  isLastEntryValid,
  updatePrevData,
}) => {
  const [entries, setEntries] = useState([{ location: '', price: '' }]);

  const [neighborhoods, setNeighborhoods] = useState({
    loading: false,
    data: null,
  });

  const mappedDeliveries = prevData?.Deliveries.map((acc) => ({
    takeoutDeliveryId: acc.Id,
    location: acc.Location,
    price: acc.Price,
  }));

  useEffect(() => {
    if (prevData) {
      setEntries(mappedDeliveries);
    }
  }, [prevData]);

  useEffect(() => {
    updatePrevData(entries);
  }, [entries]);

  const getNeighborhood = async () => {
    setNeighborhoods((prev) => ({ ...prev, loading: true }));
    await getLocalization()
      .then((res) => {
        console.log(res);
        if (res?.data?.status) {
          localStorage.setItem(
            'neighborhoods',
            JSON.stringify(res?.data?.result),
          );
          setNeighborhoods((prev) => ({
            ...prev,
            data: res?.data?.result,
          }));
        }
      })
      .catch((err) => {
        console.log(err);
      })
      .finally(() => {
        setNeighborhoods((prev) => ({ ...prev, loading: false }));
      });
  };

  useEffect(() => {
    const stored = localStorage.getItem('neighborhoods');
    if (stored) {
      try {
        const parsed = JSON.parse(stored);
        setNeighborhoods((prev) => ({
          ...prev,
          data: parsed,
        }));
      } catch (err) {
        console.error('Failed to parse neighborhoods from localStorage', err);
      }
    }
  }, []);
  useEffect(() => {
    getNeighborhood();
  }, []);

  const handleChange = (index, field, value) => {
    const updated = [...entries];
    updated[index][field] = value;
    setEntries(updated);
  };

  const handleAddMore = () => {
    setEntries([...entries, { location: '', price: '' }]);
  };
  const handleRemove = (index) => {
    const updated = [...entries];
    updated.splice(index, 1);
    setEntries(updated);
  };

  const [isLoading, setIsLoading] = useState(false);

  return (
    <>
      <Box sx={{ mt: 4 }}>
        <Typography sx={{ fontSize: '16px', fontWeight: 600 }}>
          Set up your delivery locations and price
        </Typography>
        <Typography sx={{ color: '#ccc', fontSize: '14px', fontWeight: 200 }}>
          Tell guests where you can deliver to and their prices
        </Typography>

        <Box
          sx={{
            mt: 3,
            bgcolor: '#1a1a1a',
            width: { md: '70%', xs: '100%' },
            borderRadius: 3,
            p: 3,
            boxSizing: 'border-box',
            display: 'flex',
            alignItems: 'center',
            columnGap: 4,
          }}
        >
          <Typography sx={{ width: '10%' }}>Locations</Typography>
          <Box sx={{ flex: 1 }}>
            <Box></Box>
            {entries.map((entry, index) => (
              <Box
                key={index}
                sx={{
                  display: 'flex',
                  alignItems: 'center',
                  columnGap: 4,
                  mb: 2,
                }}
              >
                <Box sx={{ width: '35%' }}>
                  <InputLabel sx={{ color: '#ccc' }}>
                    Delivery Location
                  </InputLabel>
                  <TextField
                    fullWidth
                    margin="dense"
                    value={entry.location}
                    onChange={(e) =>
                      handleChange(index, 'location', e.target.value)
                    }
                    InputProps={{
                      style: {
                        borderRadius: '8px',
                        background: '#333333',
                        border: '1px solid #fff',
                      },
                    }}
                    select
                  >
                    <MenuItem value="" disabled>
                      Select Neighborhood
                    </MenuItem>
                    {neighborhoods?.data?.map((location, index) => (
                      <MenuItem
                        key={index}
                        value={location.Value}
                        divider
                        sx={{ mx: 2, py: 1.5 }}
                      >
                        {location.Text}
                      </MenuItem>
                    ))}
                  </TextField>
                </Box>
                <Box>
                  <InputLabel sx={{ color: '#ccc' }}>Price</InputLabel>
                  <TextField
                    margin="dense"
                    type="number"
                    value={entry.price}
                    onChange={(e) =>
                      handleChange(index, 'price', Number(e.target.value))
                    }
                    InputProps={{
                      startAdornment: (
                        <InputAdornment position="start">₦</InputAdornment>
                      ),
                      style: {
                        borderRadius: '8px',
                        background: '#333333',
                        border: '1px solid #fff',
                      },
                    }}
                  />
                </Box>
                <IconButton
                  onClick={() => handleRemove(index)}
                  sx={{ display: index === 0 && 'none' }}
                >
                  <img src={delIcon} />
                </IconButton>
              </Box>
            ))}

            <Button
              onClick={handleAddMore}
              disabled={!isLastEntryValid()}
              variant="contained"
              sx={{
                mt: 2,
                height: '45px',
                borderRadius: '8px',
                width: '130px',
              }}
            >
              {' '}
              Add Another
            </Button>
          </Box>
        </Box>
      </Box>
      {/* {isEdit && (
          <Box align="right" sx={{ mt: 2, width: { md: "70%", xs: "100%" } }}>
            <Button
              startIcon={
                JSON.stringify(mappedDeliveries) !==
                  JSON.stringify(entries) && <span class="loader"></span>
              }
              disabled={
                JSON.stringify(mappedDeliveries) === JSON.stringify(entries)
              }
              variant="contained"
              sx={{ height: "50px", borderRadius: "8px" }}
            >
              Save Changes
            </Button>
          </Box>
        )} */}
    </>
  );
};

export default Deliveries;
