import React, { useEffect, useState } from 'react';
import {
  Box,
  Typography,
  FormControlLabel,
  RadioGroup,
  Radio,
  Checkbox,
  FormControl,
  Select,
  MenuItem,
  TextField,
  Button,
  Paper,
  Grid,
  InputAdornment,
  IconButton,
  CircularProgress,
  Divider,
} from '@mui/material';
import { styled } from '@mui/material/styles';
import delIcon from '../../assets/Icons/bin.svg';
import editIcon from '../../assets/Icons/pen.svg';
import { useQueryGetFloorplan } from '../../service/queries';
import {
  useDeleteDepositCharge,
  useEditDepositCharge,
} from '../../service/mutation';
import useAlerts from '../hooks/useAlerts';
import Loader from '../Common/Loader';
import { bitmaskToDays, daysData } from './Experience/RecurringEvent';
import DeleteModal from '../Common/DeleteModal';

const StyledPaper = styled(Paper)(({ theme }) => ({
  backgroundColor: 'background.card',
  padding: theme.spacing(3),
  borderRadius: '8px',
  color: '#ffffff',
  '& .MuiFormControlLabel-label': {
    color: '#ffffff',
    fontSize: '14px',
  },
  '& .MuiRadio-root': {
    color: '#666',
    '&.Mui-checked': {
      color: '#BC172F',
    },
  },
  '& .MuiCheckbox-root': {
    color: '#666',
    '&.Mui-checked': {
      color: '#BC172F',
    },
  },
  '& .MuiTextField-root': {
    '& .MuiOutlinedInput-root': {
      backgroundColor: '#3a3a3a',
      borderRadius: '8px',
      color: '#ffffff',
      fontSize: '14px',
      '& fieldset': {
        borderColor: '#555',
      },
      '&:hover fieldset': {
        borderColor: '#777',
      },
      '&.Mui-focused fieldset': {
        borderColor: '#BC172F',
      },
    },
    '& .MuiInputLabel-root': {
      color: '#aaa',
      fontSize: '14px',
    },
  },
  '& .MuiSelect-root': {
    backgroundColor: '#3a3a3a',
    borderRadius: '12px',
    color: '#ffffff',
    fontSize: '14px',
    '& .MuiOutlinedInput-notchedOutline': {
      borderColor: '#555',
    },
    '&:hover .MuiOutlinedInput-notchedOutline': {
      borderColor: '#777',
    },
    '&.Mui-focused .MuiOutlinedInput-notchedOutline': {
      borderColor: '#BC172F',
    },
  },
  '& .MuiMenuItem-root': {
    backgroundColor: '#3a3a3a',
    color: '#ffffff',

    '&:hover': {
      backgroundColor: '#4a4a4a',
    },
  },
}));

const DayButton = styled(Button)(({ theme, selected }) => ({
  minWidth: '70px',
  height: '50px',
  padding: '8px 12px',
  fontSize: '14px',
  backgroundColor: selected ? '#BC172F' : '#333333',
  color: '#ffffff',

  borderRadius: '0px',
  '&:hover': {
    backgroundColor: selected ? '#b71c1c' : '#4a4a4a',
  },
}));

const ReservationDepositComp = ({ onSave, deposit }) => {
  const [isEditing, setIsEditing] = useState(false);
  const [depositType, setDepositType] = useState('FixedAmount');
  const [partySize, setPartySize] = useState(false);
  const [partySizeValue, setPartySizeValue] = useState(0);
  const [partySizeOperator, setPartySizeOperator] = useState('greaterThan');
  const [time, setTime] = useState(false);
  const [startTime, setStartTime] = useState('');
  const [endTime, setEndTime] = useState('');
  const [seatingArea, setSeatingArea] = useState(false);
  const [selectedFloorplans, setSelectedFloorplans] = useState([]);
  const [selectedDays, setSelectedDays] = useState([]);
  const [amount, setAmount] = useState('');
  const [appliesTo, setAppliesTo] = useState('PerReservation');
  const [refundHours, setRefundHours] = useState(0);
  const [previewSummary, setPreviewSummary] = useState('');

  useEffect(() => {
    if (deposit) {
      setTime(deposit.AppliesToTime);
      setStartTime(deposit?.StartTime);
      setEndTime(deposit?.EndTime);
      setAmount(deposit?.DepositAmount);
      setDepositType(deposit?.DepositType);
      setAppliesTo(deposit?.DepositBased);
      setSeatingArea(deposit?.FloorPlanns.length > 0 ? true : false);
      // Extract IDs from FloorPlanns objects
      setSelectedFloorplans(deposit?.FloorPlanns.map(floor => floor.Id || floor));
      setPartySize(deposit.PartySizeThreshold);
      setPartySizeValue(deposit.PartySizeThreshold);
      setPreviewSummary(deposit?.PreviewSummary);
      setRefundHours(deposit?.RefundIfCancelledBeforeHours);

      const days = bitmaskToDays(deposit?.Days);
      const matchedDays = daysData.filter((item) => days.includes(item.long));
      setSelectedDays(matchedDays.map((item) => item.bitmask));
    }
  }, [deposit]);

  const handleSelectDay = (value) => {
    const isAvialable = selectedDays.includes(value);
    if (isAvialable) {
      const newArray = selectedDays.filter((item) => item !== value);
      setSelectedDays(newArray);
    } else {
      setSelectedDays((prevDays) => [...prevDays, value]);
    }
  };

  const handleChangeSelectFloor = (event) => {
    const {
      target: { value },
    } = event;
    // Value will be an array of IDs when selecting
    setSelectedFloorplans(typeof value === 'string' ? value.split(',') : value);
  };

  const handleAlert = useAlerts();

  // Reset form function
  const resetForm = () => {
    setDepositType('FixedAmount');
    setPartySize(false);
    setPartySizeValue(0);
    setPartySizeOperator('greaterThan');
    setTime(false);
    setStartTime('');
    setEndTime('');
    setSeatingArea(false);
    setSelectedFloorplans([]);
    setSelectedDays([]);
    setAmount('');
    setAppliesTo('PerReservation');
    setRefundHours(0);
    setPreviewSummary('');
  };

  const { data: floorplans, isPending } = useQueryGetFloorplan();
  const EditDepositCharge = useEditDepositCharge();
  const DeleteDepositCharge = useDeleteDepositCharge();
  
  // Handle edit button click
  const handleEditClick = () => {
    setIsEditing(!isEditing);
  };
  
  // Cancel edit mode
  const handleCancelEdit = () => {
    setIsEditing(false);
    // Reset to original deposit values
    if (deposit) {
      setTime(deposit.AppliesToTime);
      setStartTime(deposit?.StartTime);
      setEndTime(deposit?.EndTime);
      setAmount(deposit?.DepositAmount);
      setDepositType(deposit?.DepositType);
      setAppliesTo(deposit?.DepositBased);
      setSeatingArea(deposit?.FloorPlanns.length > 0 ? true : false);
      // Extract IDs from FloorPlanns objects
      setSelectedFloorplans(deposit?.FloorPlanns.map(floor => floor.Id || floor));
      setPartySize(deposit.PartySizeThreshold);
      setPartySizeValue(deposit.PartySizeThreshold);
      setPreviewSummary(deposit?.PreviewSummary);
      setRefundHours(deposit?.RefundIfCancelledBeforeHours);
      const days = bitmaskToDays(deposit?.Days);
      const matchedDays = daysData.filter((item) => days.includes(item.long));
      setSelectedDays(matchedDays.map((item) => item.bitmask));
    }
  };

  // Validation function
  const validateForm = () => {
    const errors = [];

    // Check if amount is provided
    if (!amount || amount <= 0) {
      errors.push('Deposit amount is required and must be greater than 0');
    }

    // Check if party size is enabled but values are missing
    if (partySize && (!partySizeValue || partySizeValue <= 0)) {
      errors.push(
        'Party size value is required when party size condition is enabled',
      );
    }

    // Check if time is enabled but start/end times are missing
    if (time && (!startTime || !endTime)) {
      errors.push(
        'Start time and end time are required when time condition is enabled',
      );
    }

    // Check if seating area is enabled but no floor plans selected
    if (seatingArea && selectedFloorplans.length === 0) {
      errors.push(
        'At least one seating area must be selected when seating area condition is enabled',
      );
    }

    // Check if no days are selected
    if (selectedDays.length === 0) {
      errors.push('At least one day must be selected');
    }

    // Check if preview summary is provided
    if (!previewSummary.trim()) {
      errors.push('Preview summary is required');
    }

    return errors;
  };

  // Function to format time from 24-hour to 12-hour format
  const formatTimeToAMPM = (time24) => {
    if (!time24) return null;

    const [hours, minutes] = time24.split(':');
    const hour12 = parseInt(hours) % 12 || 12;
    const ampm = parseInt(hours) >= 12 ? 'PM' : 'AM';

    return `${hour12}:${minutes}${ampm.toLowerCase()}`;
  };

  const handleEditDepositCharge = async () => {
    // Validate form before submission
    const validationErrors = validateForm();

    if (validationErrors.length > 0) {
      handleAlert({
        message: validationErrors.join('. '),
        variant: 'error',
      });
      return;
    }

    const totalSelectedDays = selectedDays.reduce((sum, item) => sum + item, 0);
    try {
      const res = await EditDepositCharge.mutateAsync({
        depositType: depositType === 'FixedAmount' ? 2 : 1,
        depositAmount: amount,
        partySizeThreshold: partySize ? partySizeValue : null,
        compareSize: partySize
          ? partySizeOperator === 'greaterThan'
            ? 1
            : partySizeOperator === 'lessThan'
              ? 2
              : 3
          : null,
        appliesToTime: time,
        startTime: time ? formatTimeToAMPM(startTime) : null,
        endTime: time ? formatTimeToAMPM(endTime) : null,
        floorPlanIds: selectedFloorplans,
        days: totalSelectedDays,
        depositBased: appliesTo === 'PerReservation' ? 1 : 2,
        refundIfCancelledBeforeHours: refundHours,
        previewSummary: previewSummary,
        reservationDepositId: deposit?.Id,
      });
      if (res?.data?.status) {
        handleAlert({
          message: 'Deposit charge updated successfully',
          variant: 'success',
        });
        setIsEditing(false); // Exit edit mode
        if (onSave) {
          onSave(); // Call callback if provided
        }
      } else {
        handleAlert({
          message: `${res?.data?.error_message}`,
          variant: 'error',
        });
      }
    } catch (error) {}
  };

  const [openModal, setOpenModal] = useState(false);
  const handleDeleteDepositCharge = async () => {
    try {
      const res = await DeleteDepositCharge.mutateAsync({
        id: deposit.Id,
      });
      if (res?.data?.status) {
        setOpenModal(false);
        handleAlert({
          message: 'Deposit charge deleted successfully',
          variant: 'success',
        });
        resetForm();
        if (onSave) {
          onSave(); // Call callback if provided
        }
      } else {
        handleAlert({
          message: `${res?.data?.error_message}`,
          variant: 'error',
        });
      }
    } catch (error) {}
  };

  return (
    <>
      {(EditDepositCharge.isPending || DeleteDepositCharge?.isPending) && (
        <Loader />
      )}
      <StyledPaper elevation={0}>
        {/* Header */}
        <Box
          display="flex"
          alignItems="center"
          justifyContent="space-between"
          mb={3}
        >
          <Box display="flex" alignItems="center" gap={2}>
            <Typography sx={{ fontWeight: 600, fontSize: '16px' }}>
              Inform your guests about your availability.
              <br />
              <span style={{ fontSize: '14px', fontWeight: 400 }}>
                Tell guests when you are open
              </span>
            </Typography>
            {isEditing && (
              <Box
                sx={{
                  backgroundColor: '#BC172F',
                  color: '#ffffff',
                  px: 2,
                  py: 0.5,
                  borderRadius: '4px',
                  fontSize: '12px',
                  fontWeight: 600,
                }}
              >
                EDITING
              </Box>
            )}
          </Box>
          <Box display="flex" gap={1}>
            <IconButton onClick={handleEditClick} disabled={EditDepositCharge.isPending}>
              <img src={editIcon} alt="edit_icon" />
            </IconButton>
            <IconButton onClick={() => setOpenModal(true)} disabled={isEditing}>
              <img src={delIcon} alt="delete_icon" />
            </IconButton>
          </Box>
        </Box>

        {/* Deposit Type */}
        <Box
          mb={3}
          sx={{ display: 'flex', alignItems: 'center', columnGap: 5 }}
        >
          <Typography sx={{ fontSize: '14px' }}>Deposit Type :</Typography>
          <FormControl component="fieldset" disabled={!isEditing}>
            <RadioGroup
              row
              value={depositType}
              onChange={(e) => setDepositType(e.target.value)}
            >
              <FormControlLabel
                value="PercentageOfBookingValue"
                control={
                  <Radio
                    sx={{
                      '& .MuiSvgIcon-root': {
                        fontSize: 28,
                      },
                    }}
                  />
                }
                label="Percentage of Booking Value"
              />
              <FormControlLabel
                value="FixedAmount"
                control={
                  <Radio
                    sx={{
                      '& .MuiSvgIcon-root': {
                        fontSize: 28,
                      },
                    }}
                  />
                }
                label="Fixed Amount"
                sx={{ ml: 3 }}
              />
            </RadioGroup>
          </FormControl>
        </Box>

        <Box
          display="flex"
          alignItems="center"
          mb={2}
          mt={3}
          sx={{ alignItems: 'center', columnGap: 9 }}
        >
          <Typography>Amount:</Typography>

          <TextField
            type="number"
            value={amount}
            onChange={(e) => setAmount(parseInt(e.target.value))}
            disabled={!isEditing}
            error={isEditing && (!amount || amount <= 0)}
            helperText={isEditing && (!amount || amount <= 0) ? 'Amount is required' : ''}
            InputProps={{
              startAdornment: (
                <InputAdornment position="start">₦</InputAdornment>
              ),
            }}
            inputProps={{ min: 0 }}
          />
        </Box>

        {/* Applies When Section */}
        <Typography sx={{ mt: 4 }}>Applies when :</Typography>

        {/* Party Size */}
        <Box display="flex" alignItems="center" mb={2} mt={3}>
          <FormControlLabel
            control={
              <Checkbox
                checked={partySize}
                onChange={(e) => setPartySize(e.target.checked)}
                disabled={!isEditing}
                sx={{ '& .MuiSvgIcon-root': { fontSize: 28 } }}
              />
            }
            label="Party-size"
            sx={{ minWidth: '120px' }}
          />

          <FormControl sx={{ minWidth: 320, mr: 1 }}>
            <TextField
              select
              value={partySizeOperator}
              onChange={(e) => setPartySizeOperator(e.target.value)}
              disabled={!partySize || !isEditing}
            >
              <MenuItem value="greaterThan">Greater than</MenuItem>
              <MenuItem value="lessThan">Less than</MenuItem>
              <MenuItem value="equalTo">Equal to</MenuItem>
            </TextField>
          </FormControl>

          <TextField
            type="number"
            value={partySizeValue}
            onChange={(e) => setPartySizeValue(parseInt(e.target.value) || 0)}
            disabled={!partySize || !isEditing}
            sx={{ width: '80px' }}
            inputProps={{ min: 0 }}
          />
        </Box>

        {/* Time */}
        <Box display="flex" alignItems="center" mb={2} mt={4}>
          <FormControlLabel
            control={
              <Checkbox
                checked={time}
                onChange={(e) => setTime(e.target.checked)}
                disabled={!isEditing}
                sx={{ '& .MuiSvgIcon-root': { fontSize: 28 } }}
              />
            }
            label="Time"
            sx={{ minWidth: '120px' }}
          />

          <TextField
            placeholder="Start time"
            type="time"
            value={startTime}
            onChange={(e) => setStartTime(e.target.value)}
            disabled={!time || !isEditing}
            sx={{ width: '120px', mr: 1 }}
          />

          <Typography sx={{ mx: 1, color: '#aaa' }}>to</Typography>

          <TextField
            type="time"
            placeholder="End time"
            value={endTime}
            onChange={(e) => setEndTime(e.target.value)}
            disabled={!time || !isEditing}
            sx={{ width: '120px', ml: 1 }}
          />
        </Box>

        {/* Seating Area */}
        <Box display="flex" alignItems="center" mb={2} mt={4}>
          <FormControlLabel
            control={
              <Checkbox
                checked={seatingArea}
                onChange={(e) => setSeatingArea(e.target.checked)}
                disabled={!isEditing}
                sx={{ '& .MuiSvgIcon-root': { fontSize: 28 } }}
              />
            }
            label="Seating area"
            sx={{ minWidth: '120px' }}
          />

          <FormControl sx={{ minWidth: 400 }}>
            <TextField
              SelectProps={{
                multiple: true
              }}
              select
              InputProps={{
                endAdornment: (
                  <InputAdornment position="end">
                    {isPending && <CircularProgress size={20} />}
                  </InputAdornment>
                ),
              }}
              value={selectedFloorplans.map(floor => floor.Id || floor)}
              onChange={handleChangeSelectFloor}
              disabled={!seatingArea || !isEditing}
              displayEmpty
            >
              <MenuItem value="">
                <em>Select seating area</em>
              </MenuItem>
              {floorplans?.map((floor, idx) => (
                <MenuItem key={idx} value={floor.Id}>
                  {floor?.Name}
                </MenuItem>
              ))}
            </TextField>
          </FormControl>
        </Box>

        {/* Days */}
        <Box
          mb={3}
          mt={4}
          sx={{ display: 'flex', columnGap: 5, alignItems: 'center' }}
        >
          <FormControlLabel
            control={
              <Checkbox
                checked
                disabled={!isEditing}
                sx={{ '& .MuiSvgIcon-root': { fontSize: 28 } }}
              />
            }
            label="Days"
            sx={{ mb: 1, display: 'block' }}
          />
          <Box display="flex">
            {daysData.map((day, idx) => (
              <DayButton
                key={idx}
                selected={selectedDays.includes(day?.bitmask)}
                onClick={() => isEditing && handleSelectDay(day?.bitmask)}
                disabled={!isEditing}
                sx={{
                  opacity: !isEditing ? 0.6 : 1,
                  cursor: !isEditing ? 'not-allowed' : 'pointer'
                }}
              >
                {day?.day}
              </DayButton>
            ))}
          </Box>
        </Box>

        {/* Applies To */}
        <Box
          mb={3}
          sx={{ display: 'flex', alignItems: 'center', columnGap: 5 }}
        >
          <Typography mb={1}>Applies to :</Typography>
          <FormControl component="fieldset" disabled={!isEditing}>
            <RadioGroup
              row
              value={appliesTo}
              onChange={(e) => setAppliesTo(e.target.value)}
            >
              <FormControlLabel
                value="PerReservation"
                control={
                  <Radio
                    sx={{
                      '& .MuiSvgIcon-root': {
                        fontSize: 28,
                      },
                    }}
                  />
                }
                label="Each booking"
              />
              <FormControlLabel
                value="PerGuest"
                control={
                  <Radio
                    sx={{
                      '& .MuiSvgIcon-root': {
                        fontSize: 28,
                      },
                    }}
                  />
                }
                label="Each guest in the party"
                sx={{ ml: 3 }}
              />
            </RadioGroup>
          </FormControl>
        </Box>

        {/* Refund Policy */}
        <Box display="flex" alignItems="center" mb={3}>
          <Typography sx={{ minWidth: '120px' }}>Refund Policy :</Typography>
          <Typography variant="body2" sx={{ mr: 1 }}>
            Refund if cancelled
          </Typography>
          <TextField
            InputProps={{
              endAdornment: (
                <InputAdornment position="end">
                  <p style={{ color: '#717171' }}>hrs</p>
                </InputAdornment>
              ),
            }}
            type="number"
            value={refundHours}
            onChange={(e) => setRefundHours(parseInt(e.target.value) || 0)}
            disabled={!isEditing}
            sx={{ width: '80px', mr: 1 }}
            inputProps={{ min: 0 }}
          />
          <Typography variant="body2"> before booking</Typography>
        </Box>

        {/* Preview Summary */}
        <Box
          sx={{
            display: 'flex',
            columnGap: 5,
          }}
        >
          <Typography sx={{ whiteSpace: 'nowrap' }}>
            Preview Summary :
          </Typography>

          <TextField
            multiline
            value={previewSummary}
            onChange={(e) => setPreviewSummary(e.target.value)}
            disabled={!isEditing}
            error={isEditing && !previewSummary.trim()}
            helperText={
              isEditing && !previewSummary.trim() ? 'Preview summary is required' : ''
            }
            minRows={3}
            placeholder="   A ₦5,000 deposit will be collected for bookings to the 'Teriyaki
          Night' experience, or parties larger than 4 people made between 6:00
          PM and 10:00 PM. Deposit is refundable if cancelled at least 24 hours
          in advance."
            fullWidth
          />
        </Box>
        <Divider sx={{ my: 3 }} />
        {isEditing && (
          <Box sx={{ display: 'flex', justifyContent: 'right', gap: 2, mt: 3 }}>
            <Button
              onClick={handleCancelEdit}
              disabled={EditDepositCharge.isPending}
              variant="outlined"
              sx={{
                height: '50px',
                borderRadius: '8px',
                borderColor: '#666',
                color: '#ffffff',
                '&:hover': {
                  borderColor: '#888',
                  backgroundColor: 'rgba(255, 255, 255, 0.05)',
                },
              }}
            >
              Cancel
            </Button>
            <Button
              onClick={handleEditDepositCharge}
              disabled={EditDepositCharge.isPending}
              variant="contained"
              sx={{
                height: '50px',
                borderRadius: '8px',
                backgroundColor: '#BC172F',
                '&:hover': {
                  backgroundColor: '#a0142a',
                },
                '&:disabled': {
                  backgroundColor: '#666',
                },
              }}
            >
              {EditDepositCharge.isPending ? 'Updating...' : 'Update Deposit Charge'}
            </Button>
          </Box>
        )}

        <DeleteModal
          open={openModal}
          handleClose={() => setOpenModal(false)}
          isLoading={DeleteDepositCharge.isPending}
          name={'Reservation Deposit'}
          handleDelete={handleDeleteDepositCharge}
        />
      </StyledPaper>
    </>
  );
};

export default ReservationDepositComp;
