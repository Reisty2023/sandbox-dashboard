import React, { useContext, useEffect, useState } from 'react';
import Header from '../../Components/Header';
import { CloseOutlined } from '@mui/icons-material';
import {
  Avatar,
  Box,
  Button,
  Grid,
  IconButton,
  Typography,
  InputLabel,
  useTheme,
  useMediaQuery,
  Checkbox,
  TextField,
  MenuItem,
  Divider,
  ListItemButton,
  Switch,
  Drawer,
  Tooltip,
} from '@mui/material';
import { Helmet } from 'react-helmet-async';
import Modal from '@mui/material/Modal';
import CloseIcon from '@mui/icons-material/Close';
import ReactQuill from 'react-quill';
import 'react-quill/dist/quill.snow.css';
import { FaRedo } from 'react-icons/fa';
import { LiaEdit } from 'react-icons/lia';
import { formatDate2 } from '../../../helpers/Format';
import CreateExperience from '../../Components/Experience/CreateExperience';
import { deleteEvent, editEvent } from '../../../service/api';
import Loader from '../../Common/Loader';
import { useSnackbar } from 'notistack';
import emptyRes from '../../../assets/img/emptyRes.svg';
import { GoTrash } from 'react-icons/go';
import { IoIosShareAlt } from 'react-icons/io';
import { Link, useNavigate } from 'react-router-dom';
import { PiShareFat } from 'react-icons/pi';
import { ImWhatsapp } from 'react-icons/im';
import { RiTwitterXFill } from 'react-icons/ri';
import { LiaCopy } from 'react-icons/lia';
import CustomTextField from '../../Components/CustomField/CustomTextField';
import { FiFacebook } from 'react-icons/fi';
import { MdEventAvailable, MdOutlineDone } from 'react-icons/md';
import { BiCalendarEdit } from 'react-icons/bi';
import { AiOutlineDelete } from 'react-icons/ai';
import SEO from '../../../Utility/SEO';
import { ThemeContext } from '../../../STYLES/theme/ThemeContextProvider';
import DeleteModal from '../../Common/DeleteModal';
import CustomModal from '../../Common/CustomModal';
import RecurringEvent, {
  daysData,
} from '../../Components/Experience/RecurringEvent';
import { useQueryExperience } from '../../../service/queries';

const style = {
  position: 'absolute',
  top: '50%',
  left: '50%',
  transform: 'translate(-50%, -50%)',
  width: 400,
  borderRadius: '5px',
  boxShadow: 24,
  bgcolor: '#1a1a1a',
  borderRadius: '12px',
  pb: 3,
};

const style2 = {
  position: 'absolute',
  top: '50%',
  left: '50%',
  transform: 'translate(-50%, -50%)',
  width: 600,
  borderRadius: '5px',
  boxShadow: 24,
  bgcolor: '#1a1a1a',
  borderRadius: '12px',
  pb: 3,
  maxHeight: '80vh',
  overflowY: 'scroll',
};

const Experience = () => {
  const selectedRestaurant = localStorage.getItem('restaurantID');
  const { enqueueSnackbar } = useSnackbar();
  const [experience, setExperience] = useState(null);
  const [open, setOpen] = React.useState(false);
  const [loading, setLoading] = useState(false);
  const [name, setName] = useState('');
  const [copied, setCopied] = useState(false);
  const [eventItem, setEventItem] = useState(null);
  const [openOneTimeEvent, setOpenOneTimeEvent] = useState(false);
  const [openRecurringEvent, setOpenRecurringEvent] = useState(false);
  const [selectedFileURL, setSelectedFileURL] = useState(null);

  const handleOpenOneTimeEvent = () => {
    setOpenOneTimeEvent(true);
    setOpenCreateModal(false);
  };
  const handleRecurringEvent = () => {
    setOpenRecurringEvent(true);
    setOpenCreateModal(false);
  };
  const handleOpen = (id, name) => {
    setEventId(id);
    setName(name);
    setOpen(true);
  };
  const [open2, setOpen2] = useState(false);
  const handleOpen2 = (name) => {
    setOpen2(true);
    setName(name);
  };
  const [open3, setOpen3] = useState(false);
  const handleOpen3 = (item) => {
    setOpen3(true);
    setEventItem(item);
  };
  const handleClose = () => setOpen(false);
  const [eventId, setEventId] = useState('');

  const handleAlert = (variant, message) => {
    enqueueSnackbar(message, { variant });
  };

  const { isPending, data, refetch } = useQueryExperience();

  const handleDelete = async () => {
    setLoading(true);
    await deleteEvent(eventId)
      .then((res) => {
        setLoading(false);
        if (res.data.status) {
          handleAlert('success', `${name} Event, deleted successfully`);
          setOpen(false);
          refetch();
        }
      })
      .catch((err) => {
        setLoading(false);
      });
  };

  useEffect(() => {
    if (data) {
      setExperience(data?.data?.result);
    }
  }, [data]);

  const url_event = `https://ticket.reisty.com/event/${name
    ?.split(' ')
    .join('-')}/${selectedRestaurant}`;

  const handleCopy = () => {
    navigator.clipboard
      .writeText(url_event)
      .then((res) => {
        setCopied(true);
      })
      .catch((err) => {});
  };

  useEffect(() => {
    if (copied) {
      setTimeout(() => {
        setCopied(false);
      }, 2000);
    }
  }, [copied]);

  const shareOnWhatsApp = () => {
    const message = `Check out our latest event: ${name} ${url_event}`;
    const url = `whatsapp://send?text=${encodeURIComponent(message)}`;
    window.open(url);
  };
  const shareOnFacebook = () => {
    const url = `https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(
      url_event,
    )}`;
    window.open(url, '_blank');
  };

  const shareOnTwitter = () => {
    const tweetText = encodeURIComponent(
      `Check out our latest event: ${name} ${url_event}`,
    );
    const url = `https://twitter.com/intent/tweet?text=${tweetText}`;
    window.open(url, '_blank');
  };

  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down('md'));

  const [eventName, setEventName] = useState('');
  const [time, setTime] = useState('');
  const [from, setFrom] = useState('');
  const [to, setTo] = useState('');
  const [date, setDate] = useState(0);
  const [description, setDescription] = useState('');
  const handleChange = (value) => {
    setTextValue(value);
  };
  const [isActive, setIsActive] = useState(true);
  const [selectedFile, setSelectedFile] = useState(' ');
  const [textValue, setTextValue] = useState('');
  const [isTicketed, setIsTicketed] = useState(false);
  const [recurringDays, setRecurringDays] = useState(0);
  const [buffer, setBuffer] = useState({
    checked: false,
    value: '00:15:00',
  });

  const handleFile = (event) => {
    const file = event.target.files[0];
    setSelectedFile(file);
    if (file) {
      const reader = new FileReader();
      reader.onload = (e) => {
        const dataURL = e.target.result;
        setSelectedFileURL(dataURL);
      };
      reader.readAsDataURL(file);
    }
  };

  useEffect(() => {
    if (eventItem) {
      setEventName(eventItem?.EventName);
      setTime(eventItem?.EventTime);
      setDate(eventItem?.EventDate);
      setTextValue(eventItem?.Description);
      setFrom(eventItem?.DurationFrom);
      setTo(eventItem?.DurationTo);
      setSelectedFile(eventItem?.EventImage);
      setSelectedFileURL(eventItem?.EventImage);
      setIsTicketed(eventItem?.IsTicketed);
      setBuffer({
        ...buffer,
        checked: eventItem?.BookingBuffer ? true : false,
        value: eventItem?.BookingBuffer,
      });
      setRecurringDays(eventItem?.RecurringDays);
      const days = bitmaskToDays(eventItem?.RecurringDays);

      const matchedDays = daysData.filter((item) => days.includes(item.day));
      setSelectedDays(matchedDays.map((item) => item.bitmask));
    }
  }, [eventItem]);

  const handleEditEvent = async () => {
    setLoading(true);
    const newTime = isTicketed ? time || null : null;
    const From = isTicketed ? null : from || null;
    const To = isTicketed ? null : to || null;
    const total = selectedDays.reduce((sum, item) => sum + item, 0);

    const buffer_value = buffer.checked ? buffer?.value : null;
    const newDateValue = recurringDays > 0 ? null : date;
    await editEvent(
      eventItem?.EventId,
      isActive,
      isTicketed,
      eventName,
      textValue,
      newDateValue,
      total,
      newTime,
      selectedFile,
      From,
      To,
      buffer_value,
    )
      .then((res) => {
        setLoading(false);
        if (res?.data?.status) {
          handleAlert('success', `${res?.data?.success_message}`);
          setOpen3(false);
          refetch();
        } else {
          handleAlert('error', `${res?.data?.error_message}`);
        }
      })
      .catch((err) => {
        setLoading(false);
      });
  };
  const { isDarkTheme } = useContext(ThemeContext);

  const [openCreateModal, setOpenCreateModal] = useState(false);

  const [selectedDays, setSelectedDays] = useState([]);

  const handleSelectDay = (value) => {
    const isAvialable = selectedDays.includes(value);
    if (isAvialable) {
      const newArray = selectedDays.filter((item) => item !== value);
      setSelectedDays(newArray);
    } else {
      setSelectedDays((prevDays) => [...prevDays, value]);
    }

    console.log(selectedDays);
  };
  return (
    <>
      <SEO
        title="Reisty | Restaurant Experiences Management"
        description="Enhance your restaurant management with Reisty’s intuitive dashboard and real-time insights."
        name="Reisty"
        type="article"
        canonicalUrl="https://restaurant.reisty.com/dashboard/experience"
      />
      {(loading || isPending) && <Loader />}
      <Box
        sx={{
          p: 2,

          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          height: '80px',
          background: isDarkTheme ? '#1a1a1a' : '#ffff',
          borderBottom: '0.2px solid #ccccccb7',
        }}
      >
        <Box>
          <Typography
            sx={{
              fontWeight: 200,
              fontSize: '24px',
              fontWeight: 700,
              fontFamily: 'optima',
            }}
          >
            {' '}
            Experience
          </Typography>
          <Typography
            variant="caption"
            sx={{ fontWeight: 200, fontSize: '12px', mt: 0.5 }}
          >
            {' '}
            Host Unforgettable Events: Easily Create, Manage, and Sell Tickets
            for Your Restaurant's Special Occasions.
          </Typography>
        </Box>
        <Button variant="contained" onClick={() => setOpenCreateModal(true)}>
          Create New Experience
        </Button>

        {/* <CreateExperience action={refetch} /> */}
      </Box>
      <Box
        sx={{
          margin: '0 auto',
          width: '95%',
          height: '80vh',
          overflow: 'scroll',
        }}
      >
        <Box
          sx={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            mt: 3,
          }}
        >
          <Box>
            <Typography
              variant="body1"
              sx={{ fontSize: '16px', fontWeight: 400, mb: 2 }}
            >
              Restaurant Experience
            </Typography>
          </Box>
        </Box>
        {!experience || experience?.length === 0 ? (
          <>
            <Box
              sx={{
                height: '40vh',
                display: 'flex',
                alignItems: 'center',
                flexDirection: 'column',
                mt: 5,
                borderRadius: '8px',
              }}
            >
              <img src={emptyRes} />
              <Typography sx={{ mt: 5, color: '#fff', fontWeight: 500 }}>
                No Events Available
              </Typography>
            </Box>
          </>
        ) : (
          <>
            <Grid container spacing={2}>
              {experience?.map((item, index) => (
                <Grid item md={3} sm={6} xs={12} key={index}>
                  <EventCard
                    item={item}
                    handleOpen={handleOpen}
                    handleOpen2={handleOpen2}
                    handleOpen3={handleOpen3}
                  />
                </Grid>
              ))}
            </Grid>
          </>
        )}
        {/* <Button variant="contained" sx={{ mt: 3 }}>
          Add New
        </Button> */}
      </Box>

      {/* Modal for Name, contact and date */}

      <DeleteModal
        open={open}
        handleClose={() => setOpen(false)}
        handleDelete={handleDelete}
        isLoading={loading}
        name={`Event "${name}"`}
      />
      <Modal
        open={open2}
        onClose={() => setOpen2(!open2)}
        aria-labelledby="modal-modal-title"
        aria-describedby="modal-modal-description"
      >
        <Box sx={style}>
          <Box
            sx={{
              p: 1,
              px: 3,
              alignItems: 'center',
              display: 'flex',
              justifyContent: 'space-between',
              bgcolor: '#333',
              borderRadius: '12px 12px 0px 0px',
            }}
          >
            <Typography
              sx={{ color: '#fff', fontWeight: 400, fontSize: '14px' }}
            >
              Share
            </Typography>
            <IconButton onClick={() => setOpen2(!open2)}>
              <CloseIcon sx={{ color: '#fff' }} />
            </IconButton>
          </Box>
          <Box
            sx={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              py: 3,
              px: 8,
            }}
          >
            <IconButton onClick={shareOnWhatsApp}>
              <ImWhatsapp style={{ color: '#fff', fontSize: '30px' }} />
            </IconButton>
            <IconButton onClick={shareOnTwitter}>
              <RiTwitterXFill style={{ color: '#fff', fontSize: '30px' }} />
            </IconButton>
            <IconButton onClick={shareOnFacebook}>
              <FiFacebook style={{ color: '#fff', fontSize: '30px' }} />
            </IconButton>
          </Box>

          <Box sx={{ px: 2, display: 'flex' }}>
            <CustomTextField value={url_event} />
            {copied ? (
              <IconButton>
                <MdOutlineDone style={{ color: '#56b85c' }} />
              </IconButton>
            ) : (
              <IconButton onClick={handleCopy}>
                <LiaCopy style={{ color: '#fff' }} />
              </IconButton>
            )}
          </Box>
        </Box>
      </Modal>

      <Drawer
        open={open3}
        onClose={() => setOpen3(!open3)}
        anchor="right"
        aria-labelledby="modal-modal-title"
        aria-describedby="modal-modal-description"
      >
        <Box sx={{ width: '45vw' }} className="hide_scrollbar">
          <Box
            sx={{
              display: 'flex',
              p: 2,
              px: { md: 4, sm: 3, xs: 2 },
              bgcolor: '#333',
              justifyContent: 'space-between',
              alignItems: 'center',
              borderBottom: '1px solid #BC172F',
              borderRadius: '12px 12px 0px 0px',
            }}
          >
            <Typography
              sx={{ color: '#fff', fontWeight: 500, fontFamily: 'optima' }}
            >
              {`Edit Experience - ${eventName} `}
            </Typography>
            <IconButton onClick={() => setOpen3(false)}>
              <CloseOutlined sx={{ color: '#fff' }} />
            </IconButton>
          </Box>

          <Box sx={{ p: 2, px: { md: 4, sm: 3, xs: 2 }, mb: 5 }}>
            <Box
              sx={{
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
              }}
            >
              <Typography
                sx={{ fontWeight: 500, fontSize: '14px', color: '#fff' }}
              >
                Disable this event
              </Typography>
              <Box>
                <Switch
                  checked={isActive}
                  onChange={(e) => setIsActive(e.target.checked)}
                />
              </Box>
            </Box>

            <Grid container spacing={2} sx={{ mt: 2 }}>
              <Grid item md={6} sm={12} xs={12}>
                <CustomTextField
                  name="Event Name"
                  value={eventName}
                  onChange={(e) => setEventName(e.target.value)}
                />
              </Grid>
              <Grid item md={6} sm={12} xs={12}>
                {!eventItem?.IsTicketed ? (
                  <>
                    <Box
                      sx={{
                        display: 'flex',
                        alignItems: 'center',
                        columnGap: 3,
                      }}
                    >
                      <Box>
                        <InputLabel sx={{ fontSize: '12px' }}>From:</InputLabel>
                        <CustomTextField
                          value={FormatTime(from || '12:00')}
                          type="time"
                          onChange={(e) => setFrom(e.target.value)}
                        />{' '}
                      </Box>
                      <Box>
                        <InputLabel sx={{ fontSize: '12px' }}>To:</InputLabel>
                        <CustomTextField
                          value={FormatTime(to || '12:00')}
                          type="time"
                          onChange={(e) => setTo(e.target.value)}
                        />{' '}
                      </Box>
                    </Box>
                  </>
                ) : (
                  <>
                    <CustomTextField
                      name="Event Time"
                      value={FormatTime(time || '12:00')}
                      type="time"
                      onChange={(e) => setTime(e.target.value)}
                    />
                  </>
                )}
              </Grid>
              <Grid item md={12}>
                <Divider />
                <Box
                  sx={{
                    display: 'flex',
                    alignItems: 'center',
                    columnGap: 1,
                    my: 2,
                  }}
                >
                  <Typography sx={{ fontSize: '12px', fontWeight: 300 }}>
                    <Checkbox
                      checked={buffer?.checked}
                      onChange={(e) =>
                        setBuffer({ ...buffer, checked: e.target.checked })
                      }
                    />{' '}
                    Booking Buffer:
                  </Typography>
                  <TextField
                    defaultValue={'00:15:00'}
                    select
                    disabled={!buffer.checked}
                    value={buffer.value}
                    onChange={(e) =>
                      setBuffer({ ...buffer, value: e.target.value })
                    }
                    InputProps={{
                      style: {
                        borderRadius: '8px',
                        height: '47px',
                      },
                    }}
                  >
                    <MenuItem value="00:15:00">15 Minutes</MenuItem>
                    <MenuItem value="00:30:00">30 Minutes</MenuItem>
                    <MenuItem value="01:00:00">1 Hour</MenuItem>
                    <MenuItem value="02:00:00">2 Hours</MenuItem>
                    <MenuItem value="03:00:00">3 Hours</MenuItem>
                  </TextField>
                </Box>
                <Divider />
              </Grid>
              <Grid item md={6} sm={12} xs={12}>
                {recurringDays > 0 ? (
                  <>
                    <InputLabel sx={{ fontSize: '13px', color: '#ccc' }}>
                      {' '}
                      Event Day
                    </InputLabel>

                    <Box
                      sx={{
                        width: '70%',
                        display: 'flex',
                        alignItems: 'center',
                        mt: 1.5,
                      }}
                    >
                      {daysData.map((day, index) => (
                        <ListItemButton
                          selected={selectedDays.includes(day?.bitmask)}
                          onClick={() => handleSelectDay(day?.bitmask)}
                          key={index}
                          sx={{
                            border: '0.5px solid #ccc',
                            display: 'flex',
                            justifyContent: 'center',
                            alignItems: 'center',
                            '&.Mui-selected': { bgcolor: 'primary.main' },
                          }}
                        >
                          <Typography sx={{ fontSize: '10px' }}>
                            {day?.day}
                          </Typography>
                        </ListItemButton>
                      ))}
                    </Box>
                  </>
                ) : (
                  <>
                    <CustomTextField
                      type="date"
                      name="Event Date"
                      value={date}
                      onChange={(e) => setDate(e.target.value)}
                    />
                  </>
                )}
              </Grid>
              <Grid item md={6} sm={12} xs={12}>
                <CustomTextField
                  accept="image/*"
                  name="Event Image"
                  type="file"
                  onChange={handleFile}
                />
              </Grid>
              <Grid item md={12} sm={12} xs={12}>
                {selectedFileURL && (
                  <Box
                    sx={{
                      height: '200px',
                      backgroundImage: `url(${selectedFileURL})`,
                      backgroundSize: 'cover',
                      backgroundPosition: 'center',
                      mt: 2,
                    }}
                  />
                )}
              </Grid>
              <Grid item md={12} sm={12} xs={12}>
                <InputLabel
                  sx={{
                    color: '#ccc',
                    mb: 1,
                    fontWeight: 500,
                    fontSize: '14px',
                  }}
                >
                  Description
                </InputLabel>

                <ReactQuill
                  className="editor"
                  theme="snow"
                  value={textValue}
                  onChange={handleChange}
                />
              </Grid>

              <Grid item md={12} sm={12} xs={12}>
                <Button
                  disabled={!eventName || !date || !textValue}
                  onClick={handleEditEvent}
                  variant="contained"
                  sx={{
                    mt: 4,
                    py: 1.5,
                    borderRadius: '10px',
                    '&:disabled': {
                      bgcolor: '#333',
                      color: '#ccc',
                    },
                  }}
                  fullWidth
                >
                  Save Changes
                </Button>
              </Grid>
            </Grid>
          </Box>
        </Box>
      </Drawer>

      <CustomModal
        open={openCreateModal}
        onClose={() => setOpenCreateModal(false)}
        title="Select Experience Type"
        width={500}
      >
        <Box sx={{ p: 4, boxSizing: 'border-box' }}>
          <Typography sx={{ my: 2, fontWeight: 500 }}>
            What type of experience do you want to add?
          </Typography>
          <ListItemButton
            onClick={handleOpenOneTimeEvent}
            sx={{ border: '0.5px solid #fff', borderRadius: '10px', py: 2 }}
          >
            <Box sx={{ display: 'flex', alignItems: 'center', columnGap: 2 }}>
              <MdEventAvailable style={{ fontSize: '25px' }} />
              <Box>
                <Typography sx={{ fontSize: '18px', fontFamily: 'optima' }}>
                  One - Time Event
                </Typography>
                <Typography>(Suitable for a one time event)</Typography>
              </Box>
            </Box>
          </ListItemButton>
          <ListItemButton
            onClick={handleRecurringEvent}
            sx={{
              border: '0.5px solid #fff',
              borderRadius: '10px',
              py: 2,
              mt: 3,
            }}
          >
            <Box sx={{}}>
              <Box sx={{ display: 'flex', alignItems: 'center', columnGap: 2 }}>
                <FaRedo style={{ fontSize: '20px' }} />
                <Box>
                  <Typography sx={{ fontSize: '18px', fontFamily: 'optima' }}>
                    Recurring Event
                  </Typography>
                  <Typography>
                    (Suitable for a events that occur frequently)
                  </Typography>
                </Box>
              </Box>
            </Box>
          </ListItemButton>
        </Box>
      </CustomModal>

      <CreateExperience
        action={refetch}
        open={openOneTimeEvent}
        onClose={() => setOpenOneTimeEvent(false)}
      />
      <RecurringEvent
        action={refetch}
        open={openRecurringEvent}
        onClose={() => setOpenRecurringEvent(false)}
      />
    </>
  );
};

export default Experience;

const FormatTime = (time12h) => {
  if (!time12h) return '';

  const [time, modifier] = time12h?.split(' ');
  if (!time) return time12h; // Return as-is if no modifier found (already in 24h format)

  let [hours, minutes] = time?.split(':');
  if (!hours || !minutes) return time12h; // Return as-is if parsing failed

  if (modifier === 'PM' && hours !== '12') {
    hours = String(parseInt(hours, 10) + 12);
  } else if (modifier === 'AM' && hours === '12') {
    hours = '00';
  }

  return `${hours}:${minutes}`;
};

function bitmaskToDays(bitmask) {
  const daysMap = {
    1: 'Sun',
    2: 'Mon',
    4: 'Tue',
    8: 'Wed',
    16: 'Thu',
    32: 'Fri',
    64: 'Sat',
  };

  return Object.keys(daysMap)
    .map(Number) // Convert keys to numbers
    .filter((dayBit) => (bitmask & dayBit) !== 0) // Check which bits are set
    .map((dayBit) => daysMap[dayBit]); // Get corresponding day names
}

const EventCard = ({ item, handleOpen, handleOpen2, handleOpen3 }) => {
  const navigate = useNavigate();

  return (
    <Box
      sx={{
        width: '100%',
        // height: "300px",
        bgcolor: '#1a1a1a',
        p: 1,
        pb: 0,
        overflow: 'hidden',
        cursor: 'pointer',
        transition: '0.2s all linear',
        borderRadius: '8px',
        '&:hover': {},
      }}
    >
      <Box
        sx={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
        }}
      >
        <Tooltip
          title={
            <Typography sx={{ fontSize: '10px' }}>Delete Event</Typography>
          }
        >
          <IconButton
            onClick={() => handleOpen(item?.EventId, item?.EventName)}
          >
            <GoTrash style={{ fontSize: '20px', color: '#d1d1d6' }} />
          </IconButton>
        </Tooltip>
        <Box sx={{ display: 'flex', alignItems: 'center', columnGap: 1 }}>
          <Tooltip
            title={
              <Typography sx={{ fontSize: '10px' }}>Share Links</Typography>
            }
          >
            <IconButton onClick={() => handleOpen2(item?.EventName)}>
              <IoIosShareAlt style={{ fontSize: '20px', color: '#d1d1d6' }} />
            </IconButton>
          </Tooltip>
          <Tooltip
            title={
              <Typography sx={{ fontSize: '10px' }}>Edit Event</Typography>
            }
          >
            <IconButton onClick={() => handleOpen3(item)}>
              <LiaEdit style={{ fontSize: '20px', color: '#d1d1d6' }} />
            </IconButton>
          </Tooltip>
        </Box>
      </Box>
      <Box
        sx={{
          height: '80px',
          backgroundImage: `url('${item?.EventImage}')`,
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          p: 2,
          borderRadius: '5px',
        }}
      >
        {/* <Box
          align="center"
          sx={{
            bgcolor: "#1a1a1a",
            width: "fit-content",
            p: 1,
          }}
        >
          {item?.RecurringDays > 0 ? (
            <>
              <Typography
                sx={{
                  fontWeight: 300,
                  color: "#fff",
                  fontSize: "10px",
                }}
              >
                Recurring Event
              </Typography>
            </>
          ) : (
            <>
              <Typography
                sx={{
                  fontWeight: 900,
                  color: "#fff",
                  fontSize: "20px",
                }}
              >
                {new Date(item?.EventDate).getDate()}
              </Typography>
              <Typography
                sx={{
                  fontSize: "12px",
                  fontWeight: 500,
                  color: "#fff",
                }}
              >
                {new Date(item?.EventDate).toLocaleString("default", {
                  month: "short",
                })}
              </Typography>
            </>
          )}
        </Box> */}
      </Box>
      <Box sx={{ p: 1, mt: 0 }}>
        <Typography
          sx={{
            fontWeight: 500,
            color: '#fff',
            fontSize: '18px',
            overflow: 'hidden',
            textOverflow: 'ellipsis',
            fontWeight: 700,
            fontFamily: 'optima',
            mt: 0.5,
          }}
        >
          {item?.EventName}
        </Typography>
        <Box
          sx={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            height: '40px',
          }}
        >
          <Typography
            sx={{
              fontWeight: 300,
              color: '#fff',
              fontSize: '10px',
              width: '60%',
              overflow: 'hidden',
              textOverflow: 'ellipsis',
              bgcolor: '#333',
              width: 'fit-content',
              py: 0.5,
              px: 1,
              borderRadius: '8px',
            }}
          >
            {item?.IsTicketed ? 'Ticketed' : 'No Ticket'}
          </Typography>
          <Box>
            {item?.RecurringDays > 0 ? (
              <>
                <Typography sx={{ color: '#ccc', fontSize: '10px' }}>
                  Recurring
                </Typography>
              </>
            ) : (
              <>
                <Typography sx={{ color: '#ccc', fontSize: '10px' }}>
                  One-Time
                </Typography>
              </>
            )}
          </Box>
        </Box>
        {item?.RecurringDays > 0 ? (
          <Typography
            sx={{
              color: '#ccc',
              fontSize: '12px',
              width: '100%',
              textOverflow: 'ellipsis',
              overflow: 'hidden',
              whiteSpace: 'nowrap',
            }}
          >
            {bitmaskToDays(item?.RecurringDays)?.join(', ')}
          </Typography>
        ) : (
          <Typography sx={{ color: '#ccc', fontSize: '12px' }}>
            {formatDate2(item?.EventDate)}
          </Typography>
        )}

        <Box
          sx={{
            mt: 1,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            width: '100%',
          }}
        >
          <Button
            onClick={() =>
              navigate(
                `/dashboard/experience/tickets/${item?.EventName}/${item?.EventId}`,
              )
            }
            variant="contained"
            sx={{ borderRadius: '10px', height: '50px', mb: 1 }}
            fullWidth
          >
            View Details
          </Button>
        </Box>
      </Box>
    </Box>
  );
};
