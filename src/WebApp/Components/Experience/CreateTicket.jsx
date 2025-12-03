import { CloseOutlined } from '@mui/icons-material';
import {
  Button,
  Modal,
  Box,
  Typography,
  IconButton,
  Grid,
  TextField,
} from '@mui/material';
import React, { useState } from 'react';
import CustomTextField from '../CustomField/CustomTextField';
import { createEvents, createTicket } from '../../../service/api';
import Loader from '../../Common/Loader';
import { useSnackbar } from 'notistack';
import ReactQuill from 'react-quill';
import 'react-quill/dist/quill.snow.css';
import './editor.css';

const style = {
  position: 'absolute',
  top: '50%',
  left: '50%',
  transform: 'translate(-50%, -50%)',
  width: 600,
  bgcolor: 'background.paper',
  // border: '2px solid #000',
  boxShadow: 24,
  borderRadius: '10px',
  p: 0,
};
const CreateTicket = ({ id, action }) => {
  const { enqueueSnackbar } = useSnackbar();
  const [open, setOpen] = useState(false);
  const [eventName, setEventName] = useState('');
  const [total, setTotal] = useState(null);
  const [price, setPrice] = useState(0);
  const [description, setDescription] = useState('');
  const [loading, setLoading] = useState(false);

  const handleClose = () => {
    setOpen(false);
  };

  const handleAlert = (variant, message) => {
    enqueueSnackbar(message, { variant });
  };

  const [textValue, setTextValue] = useState('');
  const handleChange = (value) => {
    setTextValue(value);
  };

  const handleCreateEvent = async () => {
    setLoading(true);
    await createTicket(id, eventName, total, textValue, price)
      .then((res) => {
        setLoading(false);

        const { data } = res;
        if (data?.status) {
          handleAlert('success', `${data?.success_message}`);
          setOpen(false);
          action();
        } else {
          handleAlert('error', `${data?.error_message}`);
        }
      })
      .catch((err) => {
        setLoading(false);

        // handleAlert("error", `${err.message} `);
      });
  };

  return (
    <>
      {loading && <Loader />}
      <Button
        variant="contained"
        onClick={() => setOpen(true)}
        sx={{ borderRadius: '10px', height: '45px' }}
      >
        Create New Ticket
      </Button>
      <Modal
        open={open}
        onClose={handleClose}
        aria-labelledby="modal-modal-title"
        aria-describedby="modal-modal-description"
      >
        <Box sx={style}>
          <Box
            sx={{
              display: 'flex',
              p: 2,
              px: 4,
              bgcolor: 'background.card',
              justifyContent: 'space-between',
              alignItems: 'center',
              borderBottom: '1px solid #BC172F',
              borderRadius: '10px 10px 0px 0px',
            }}
          >
            <Typography
              sx={{ fontFamily: 'optima', fontWeight: 700, fontSize: '16px' }}
            >
              Create New Ticket
            </Typography>
            <IconButton onClick={handleClose}>
              <CloseOutlined sx={{}} />
            </IconButton>
          </Box>

          <Box sx={{ p: 2, px: 4, mb: 5 }}>
            <Typography sx={{ fontWeight: 500, fontSize: '14px' }}>
              Restaurant Experience
            </Typography>

            <Grid container spacing={2} sx={{ mt: 2 }}>
              <Grid item md={12}>
                <CustomTextField
                  name="Ticket Name"
                  value={eventName}
                  onChange={(e) => setEventName(e.target.value)}
                />
              </Grid>
              <Grid item md={6}>
                <CustomTextField
                  name="Total Ticket"
                  value={total}
                  type="number"
                  helpertext="Limit of available ticket for purchase"
                  onChange={(e) => setTotal(e.target.value)}
                />
              </Grid>
              <Grid item md={6}>
                <CustomTextField
                  type="number"
                  name="Ticket Price"
                  value={price}
                  helpertext={`NGN ${parseFloat(price).toLocaleString()}.00`}
                  onChange={(e) => setPrice(e.target.value)}
                />
              </Grid>

              <Grid item md={12}>
                <ReactQuill
             
                  value={textValue}
                  onChange={handleChange}
                  className="editor"
                  theme="snow"
                />
              </Grid>

              <Grid item md={12}>
                <Button
                  disabled={!eventName || !price || !total || !textValue}
                  onClick={handleCreateEvent}
                  variant="contained"
                  sx={{ mt: 4 }}
                  fullWidth
                >
                  Create
                </Button>
              </Grid>
            </Grid>
          </Box>
        </Box>
      </Modal>
    </>
  );
};

export default CreateTicket;
