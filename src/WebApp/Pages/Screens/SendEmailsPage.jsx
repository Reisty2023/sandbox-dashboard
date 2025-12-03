import {
  Button,
  Box,
  Typography,
  Modal,
  TextField,
  IconButton,
  InputLabel,
  Divider,
  LinearProgress,
  ListItemButton,
  CircularProgress,
  InputAdornment,
} from '@mui/material';
import React, {useState, useEffect} from 'react';
import { getFormattedDateTime } from '../../../helpers/Format';
import { useSnackbar } from 'notistack';
import { CloseOutlined } from '@mui/icons-material';
import { IoMailOutline } from 'react-icons/io5';
import Editor from '../../Components/Guest/crm/Editor';
import Loader from '../../Common/Loader';
import { sendEmail } from '../../../service/api';

const SendEmailsPage = () => {
    const [open, setOpen] = React.useState(false);
  const handleOpen = () => setOpen(true);
  const handleClose = () => setOpen(false);

  const selectedRestaurant = localStorage.getItem('restaurantName');

    const [emails, setEmails] = useState([]);
    const [isFiltered, setIsFiltered] = useState(null);

useEffect(() => {
  // Step 1: Listen for the data from the main tab
  const handleMessage = (event) => {
    if (event.origin !== window.location.origin) return;

    if (event.data.type === 'EMAIL_LIST') {
      console.log('✅ Received Email Data:', event.data.payload);
      setEmails(event.data.payload.emails);
      setIsFiltered(event.data.payload.isFiltered);
    }

    // Step 2: When main tab sends 'PING', reply with 'READY'
    if (event.data.type === 'PING') {
      event.source?.postMessage({ type: 'READY' }, event.origin);
    }
  };

  // Step 3: Notify opener that this tab is ready (alternative to PING)
  if (window.opener) {
    window.opener.postMessage({ type: 'READY' }, window.location.origin);
  }

  window.addEventListener('message', handleMessage);
  return () => window.removeEventListener('message', handleMessage);
}, []);


  const templates = [
    {
      name: 'Reservations',
      defaultTemplate:
        '<p><strong>Hi </strong><strong style="color: #FFDFF7;">$[FNAME]$</strong><strong>,</strong></p><p><br></p><p>We are delighted to invite you to a special "Dine for Free" event, an exclusive evening of exquisite cuisine and delightful company. Join us for an unforgettable dining experience, where you can savor a variety of gourmet dishes prepared by our renowned chefs, all on the house! This event is our way of expressing gratitude to our valued guests like you.</p><p><br></p><p>Event Details:</p><ul><li>Date: [Event Date]</li><li>Time: [Event Time]</li><li>Location: [Event Venue], [Venue Address]</li></ul><p><br></p><p>Please RSVP by [RSVP Date] to confirm your attendance. You can RSVP by replying to this email or by calling us at [Phone Number].</p><p><br></p><p>We look forward to welcoming you and sharing a wonderful evening together.</p><p><br></p><p>Thanks,</p><p><strong>Restaurant Name</strong></p>',
    },
    {
      name: 'Feedback survey',
      defaultTemplate: `<p>${getFormattedDateTime()}</p><p><br></p><h2>Your Feedback Matters - Share Your Dining Experience with Us</h2><p><br></p><p>Dear Paul Kehinde,</p><p><br></p><p>We hope you had a fantastic dining experience at ${selectedRestaurant}. We value your opinion and would like to hear your thoughts about your visit.</p><p><br></p><p>Please take a few minutes to complete our post-dining survey. Your feedback will help us enhance our services and ensure that every visit to ${selectedRestaurant} is memorable.</p><p><br></p><p>SurveryLink:&nbsp;<span style="color: rgb(188, 23, 47);">www.reisty.com/postdiningsurvey/Bistro-at-the-Theatre</span></p><p><span style="color: rgb(188, 23, 47);">﻿</span></p><p>Thank you for choosing ${selectedRestaurant}. We appreciate your support and look forward to welcoming you back soon. If have any questions or need any support, contact:</p><p><br></p><p><strong>Phone:</strong><a href="about:blank" rel="noopener noreferrer" target="_blank" style="color: rgb(188, 23, 47);"><strong>&nbsp;[Restaurant Phone Number]</strong></a></p><p><strong>Email:&nbsp;&nbsp;</strong><a href="mailto:" rel="noopener noreferrer" target="_blank" style="color: rgb(188, 23, 47);"><strong>[Restaurant Email Address]</strong></a></p><p><br></p><p><strong>Thanks,</strong></p><p><strong>The Reisty Team.</strong></p>`,
    },
    {
      name: 'Event',
      defaultTemplate: `<p>Dear </strong><strong style="color: #FFDFF7;">$[FNAME]$</strong><strong></p><p><br></p><p>We are thrilled to confirm your ticket booking for the upcoming [EventName] scheduled to take place on [EventDate] at [EventAddress] Thank you for choosing to be a part of this exciting event!</p><p><br></p><p>Here are the details of your booking:</p><p>Event: [EventName]</p><p>Date: [EventDate]</p><p>Time: [EventTime]</p><p>Venue: [EventAddress]</p><p><br></p><p>Ticket Details:</p><p><br></p><p><br></p><p>Ticket Type: [Ticket Type]</p><p>Quantity: [Ticket Quantity]</p><p>Total Cost: [Cost]</p><p>Ticket Id: [ID]</p><p>Referral code:</p><p><br></p><p>If have any questions or need any support, contact:</p><p>support@reisty.com</p><p><br></p><p>Thanks,</p><p>The Reisty Team.</p>`,
    },
    {
      name: 'Empty',
      defaultTemplate: '',
    },
  ];

  const { enqueueSnackbar } = useSnackbar();
  const handleAlert = (variant, message) => {
    // variant could be success, error, warning, info, or default
    enqueueSnackbar(message, { variant });
  };

  const [active_template, setActiveTemplate] = useState(templates[0]);
  const [selectedTemplate, setSelectedTemplate] = useState(
    active_template.defaultTemplate,
  );

  useEffect(() => {
    setSelectedTemplate(active_template?.defaultTemplate);
  }, [active_template]);

  const handleChange = (value) => {
    setSelectedTemplate(value);
  };

  const [subject, setSubject] = useState('');
  const [selectedFile, setSelectedFile] = useState(null);
  const [isLoading, setIsLoading] = useState(false);

  const [restaurantEmail, setRestaurantEmail] = useState('');



  const [isSuccessful, setIsSuccessful] = useState(false);

  const transformedData = emails.map(
    (item) => `${item.email}_${item.name}`,
  );

  // console.log(selectedTemplate)

  const handleSendEmail = async () => {
    setIsLoading(true);
    setIsSuccessful(false);
    await sendEmail(
      selectedTemplate,
      subject,
      selectedFile,
      transformedData,
      restaurantEmail,
      isFiltered,
    )
      .then((res) => {
        setIsLoading(false);
        if (res?.data?.status) {
          setIsSuccessful(true);
          handleAlert('success', `Email sent successfully`);
        } else {
          handleAlert('error', `${res?.data?.error_message}`);
        }
      })
      .catch((err) => {
        setIsLoading(false);
        // handleAlert("error", `${err?.message}`);
      });
  };

  useEffect(() => {
    if (isSuccessful) {
      setTimeout(() => {
        setIsSuccessful(false);
      }, 3000);
    }
  }, [isSuccessful]);

  const [emailError, setEmailError] = useState('');

  const validateEmail = (email) => {
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailPattern.test(email);
  };

  const handleEmailChange = (e) => {
    const emailValue = e.target.value;
    setRestaurantEmail(emailValue);

    if (!validateEmail(emailValue)) {
      setEmailError('Please enter a valid email address.');
    } else {
      setEmailError('');
    }
  };

  
  return (
    <>
      <Box
        sx={{
          px: 4,
          height: '58px',
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          bgcolor: isSuccessful ? '#10893e' : '#333333',
         
          borderBottom: '1px solid',
          borderColor: 'primary.main',
        }}
      >
        {isLoading ? (
          <>
            <Box
              sx={{
                width: '100%',
                display: 'flex',
                alignItems: 'center',
                columnGap: 3,
              }}
            >
              <Typography sx={{ mb: 1, textAlign: 'center', color: '#ccc' }}>
                Sending...
              </Typography>
              <CircularProgress size={15} />
            </Box>
          </>
        ) : (
          <>
            {isSuccessful ? (
              <>
                <Typography
                  sx={{
                    color: '#fff',
                    textAlign: 'center',
                    my: 1,
                    fontSize: '12px',
                  }}
                >
                  Email Sent Successfully{' '}
                  <SiMinutemailer style={{ fontSize: '20px' }} />
                </Typography>
              </>
            ) : (
              <>
                <Typography
                  sx={{
                    color: '#fff',
                    fontWeight: 700,
                    fontFamily: 'optima',
                    fontSize: '16px',
                  }}
                >
                  Email - {emails?.length} Guest selected
                </Typography>

                <Box>
               
              
                </Box>
              </>
            )}
          </>
        )}
      </Box>
      {isLoading && <Loader />}

      <Box
        className="show_scrollbar"
        sx={{
          display: 'flex',
          bgcolor: '#000',
          boxShadow: 24,
        
          
          overflowY: 'scroll',
          
        }}
      >
        <Box
          sx={{
            width: '15%',
            bgcolor: '#000',
            height: '100%',
            boxSizing: 'border-box',

            p: 0,
          }}
        >
          <Typography sx={{ fontSize: '16px', p: 3, fontFamily: 'optima', color:'#fff' }}>
            Templates
          </Typography>
          <Divider sx={{}} />
          <Box sx={{ mt: 4 }}>
            {templates?.map((tem, index) => (
              <ListItemButton
                key={index}
                onClick={() => {
                  setActiveTemplate(tem);
                  // console.log(tem, active_template);
                }}
                selected={tem?.name == active_template?.name}
                sx={{
                  mb: 1,
                  '&.Mui-selected': {
                    borderLeft: '2px solid',
                    borderColor: 'primary.main',
                  },
                }}
              >
                <Typography
                  sx={{ fontSize: '16px', py: 1, ml: 2, fontWeight: 300, color:'#fff' }}
                >
                  {tem.name}
                </Typography>
              </ListItemButton>
            ))}
          </Box>
        </Box>
        <Box
          sx={{
            px: 0,
            pb: 2,
            bgcolor: '#000',
            color:'#fff',
            width: '85%',
            height: '100%',
            overflow: 'scroll',
          }}
        >
          <Box
            sx={{
              display: 'flex',
              alignItems: 'center',
              columnGap: 2,
              height: '50px',
              borderBottom: '0.43px solid #BCBCBC',
              mr: 4,
              ml: 3,
            }}
          >
            <Typography
              sx={{
                fontWeight: 500,
                fontSize: '14px',
                color: '#FFDFF7',
                width: '8%',
                fontFamily: 'optima',
              }}
            >
              From :
            </Typography>
            <TextField
              fullWidth
              sx={{
                '& .MuiOutlinedInput-root': {
                  '& fieldset': {
                    border: 'none',
                  },
                },
              }}
              value={restaurantEmail}
              onChange={handleEmailChange}
              placeholder="your email"
              InputProps={{
                endAdornment: (
                  <InputAdornment position="end">
                    <Typography
                      sx={{
                        color: '#ed4337',
                        fontSize: '10px',
                        fontWeight: 300,
                      }}
                    >
                      {emailError || ''}
                    </Typography>
                  </InputAdornment>
                ),
                style: {
                  fontFamily: 'outfit',
                  fontSize: '14px',
                  color: '#fff',
                  fontWeight: 300,
                },
              }}
              size="small"
            />
          </Box>
          <Box
            sx={{
              display: 'flex',
              alignItems: 'center',
              columnGap: 2,
              height: '50px',
              borderBottom: '0.43px solid #BCBCBC',
              mr: 4,
              ml: 3,
            }}
          >
            <Typography
              color={'primary'}
              sx={{
                fontWeight: 500,
                fontSize: '14px',
                color: '#FFDFF7',
                whiteSpace: 'nowrap',
                width: '8%',
                fontFamily: 'optima',
              }}
            >
              To :
            </Typography>
            <InputLabel
              sx={{ fontWeight: 300, fontSize: '13px', color: '#fff' }}
            >
              {emails &&
                emails?.map((guest) => guest?.email).join(', ')}
            </InputLabel>
          </Box>
          <Box
            sx={{
              display: 'flex',
              alignItems: 'center',
              columnGap: 2,
              height: '50px',
              borderBottom: '0.43px solid #BCBCBC',
              mr: 4,
              ml: 3,
            }}
          >
            <Typography
              sx={{
                fontWeight: 500,
                fontSize: '14px',
                color: '#FFDFF7',
                width: '8%',
                fontFamily: 'optima',
              }}
            >
              Subject :
            </Typography>

            <TextField
              fullWidth
              sx={{
                '& .MuiOutlinedInput-root': {
                  '& fieldset': {
                    border: 'none',
                  },
                },
              }}
              value={subject}
              onChange={(e) => setSubject(e.target.value)}
              placeholder="Subject"
              InputProps={{
                style: {
                  fontFamily: 'outfit',
                  fontSize: '14px',
                  color: '#fff',
                  fontWeight: 500,
                },
              }}
              size="small"
              id="custom-css-outlined-input"
            />
          </Box>
          <Box sx={{ mt: 2, px: 3, color:'#fff !important' }}>
            <Editor
              newContent={active_template?.defaultTemplate}
              onChange={(updatedContent) => {
                setSelectedTemplate(updatedContent);
              }}
            />
          </Box>

          <Divider sx={{ my: 3 }} />
          <Box
            sx={{
              mt: 2,
              px: 4,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
            }}
          >
            <Box></Box>

            <Button
              onClick={handleSendEmail}
              disabled={
                !subject ||
                !active_template?.defaultTemplate ||
                !emails ||
                !restaurantEmail
              }
              sx={{
                height: '45px',
                borderRadius: '8px',
                width: '185px',
                mb: 4,
              }}
              variant="contained"
            >
              Send Now
            </Button>
          </Box>
        </Box>
      </Box>
    </>
  );
};

export default SendEmailsPage;
