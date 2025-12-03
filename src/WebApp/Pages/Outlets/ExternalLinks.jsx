import React, { useState, useEffect } from 'react';
import {
  Box,
  Typography,
  TextField,
  InputAdornment,
  IconButton,
  Collapse,
  Alert,
  Snackbar,
} from '@mui/material';
import Loader from '../../Common/Loader';
import { MdOutlineDone } from 'react-icons/md';
import { LiaCopy } from 'react-icons/lia';
import { useCopyToClipboard } from '../../hooks/useCopyToClipboard';
import SEO from '../../../Utility/SEO';
import Header from '../../Components/Header';
import { useQueryExperience } from '../../../service/queries';
import { FaInstagram } from 'react-icons/fa';
import { LuFacebook } from 'react-icons/lu';
import { IoLogoTiktok } from 'react-icons/io5';
import {
  PiGlobeThin,
  PiInstagramLogoThin,
  PiTiktokLogoThin,
  PiWhatsappLogoThin,
} from 'react-icons/pi';
import { IoLogoWhatsapp } from 'react-icons/io';
import { FcGoogle } from 'react-icons/fc';

const ExternalLinks = () => {
  const [Experience, setExperience] = useState(null);
  const selectedRestaurant = localStorage.getItem('restaurantID');
  const selectedRestaurantName = localStorage.getItem('restaurantName');

  const { copiedValue, handleCopy } = useCopyToClipboard();

  const { isPending, data } = useQueryExperience();

  useEffect(() => {
    if (data) {
      setExperience(data?.data?.result);
    }
  }, [data]);

  const formattedText = selectedRestaurantName
    .toLowerCase()
    .replace(/\s+/g, '-');
  return (
    <>
      <SEO
        title="Reisty | Restaurant Online Reservations Management"
        description="Enhance your restaurant management with Reisty’s intuitive dashboard and real-time insights."
        name="Reisty"
        type="article"
        canonicalUrl="https://restaurant.reisty.com/online-reservation"
      />
      {isPending && <Loader />}
      <Box>
        <Header
          title="Online Reservation Link"
          description="Shareable Link for Online Reservations"
        />
        <Box sx={{ margin: '0 auto', width: '93%', mt: 5 }}>
          <Typography
            sx={{
              mt: 1,
              fontWeight: 500,
              width: '80%',
              fontSize: '14px',
            }}
          >
            Restaurant Profile Link
          </Typography>
          <Typography
            sx={{
              mt: 1,
              fontWeight: 500,
              width: '80%',
              fontSize: '12px',
            }}
          >
            Share this link on your social media or website to allow easy online
            reservations. Your guests can access your menu and book
            conveniently.
          </Typography>

          <Box
            sx={{
              mt: 3,
              width: '80%',
              display: 'flex',
              alignItems: 'center',
              columnGap: 5,
            }}
          >
            <TextField
              fullWidth
              sx={{ width: '50%' }}
              value={`https://www.reisty.com/restaurant/${formattedText}`}
              // value={data?.online_reservation_link}
              InputProps={{
                endAdornment: (
                  <InputAdornment>
                    {copiedValue ===
                    `https://www.reisty.com/restaurant/${formattedText}` ? (
                      <IconButton>
                        <MdOutlineDone style={{ color: '#56b85c' }} />
                      </IconButton>
                    ) : (
                      <IconButton
                        onClick={() =>
                          handleCopy(
                            `https://www.reisty.com/restaurant/${formattedText}`,
                          )
                        }
                      >
                        <LiaCopy style={{ color: '#151515' }} />
                      </IconButton>
                    )}
                  </InputAdornment>
                ),
                style: {
                  border: '1.57px solid #C56000',
                  borderRadius: '10px',
                  background: '#FFF2E5',
                  color: '#333',
                  fontWeight: 500,
                  fontSize: '12px',
                },
              }}
            />
            <Socials
              link={`https://www.reisty.com/restaurant/${formattedText}`}
            />
          </Box>
          <Box
            sx={{ borderBottom: '1px solid #8f8f8f', my: 4, width: '60%' }}
          />
          <Typography
            sx={{
              mt: 1,
              fontWeight: 500,
              width: '80%',
              fontSize: '14px',
            }}
          >
            Widget Link
          </Typography>
          <Typography
            sx={{
              mt: 1,
              fontWeight: 500,
              width: '80%',
              fontSize: '12px',
            }}
          >
            Share this link on your social media or website to allow easy online
            reservations. Your guests can access your menu and book
            conveniently.
          </Typography>

          <Box
            sx={{
              mt: 3,
              width: '80%',
              display: 'flex',
              alignItems: 'center',
              columnGap: 5,
            }}
          >
            <TextField
              fullWidth
              sx={{ width: '50%' }}
              value={`https://app.reisty.com/${formattedText}/reservation`}
              // value={data?.online_reservation_link}
              InputProps={{
                endAdornment: (
                  <InputAdornment>
                    {copiedValue ===
                    `https://app.reisty.com/${formattedText}/reservation` ? (
                      <IconButton>
                        <MdOutlineDone style={{ color: '#56b85c' }} />
                      </IconButton>
                    ) : (
                      <IconButton
                        onClick={() =>
                          handleCopy(
                            `https://app.reisty.com/${formattedText}/reservation`,
                          )
                        }
                      >
                        <LiaCopy style={{ color: '#151515' }} />
                      </IconButton>
                    )}
                  </InputAdornment>
                ),
                style: {
                  border: '1.57px solid #C56000',
                  borderRadius: '10px',
                  background: '#FFF2E5',
                  color: '#333',
                  fontWeight: 500,
                  fontSize: '12px',
                },
              }}
            />
            <Socials
              link={`https://app.reisty.com/${formattedText}/reservation`}
            />
          </Box>
          <Box
            sx={{ borderBottom: '1px solid #8f8f8f', my: 4, width: '60%' }}
          />
          <Typography
            sx={{
              mt: 1,
              fontWeight: 500,
              width: '80%',
              fontSize: '14px',
            }}
          >
            Event Link
          </Typography>
          <Typography
            sx={{
              mt: 1,
              fontWeight: 500,
              width: '80%',
              fontSize: '12px',
            }}
          >
            Share this link on your social media or website to allow easy online
            reservations. Your guests can access your menu and book
            conveniently.
          </Typography>
          {!Experience || Experience?.length === 0 ? (
            <>
              <Typography
                sx={{
                  fontSize: '16px',
                  // textAlign: "center",
                  fontWeight: 700,
                  color: ' #C56000',
                  my: 3,
                }}
              >
                No Event links available for this restaurant.
              </Typography>
            </>
          ) : (
            <>
              {Experience?.map((item, index) => (
                <Box key={index} sx={{ mt: 3, width: '80%' }}>
                  <Typography
                    sx={{ fontFamily: 'optima', mb: 1, fontWeight: 500 }}
                  >
                    {item?.EventName}
                  </Typography>
                  <Box
                    sx={{ display: 'flex', alignItems: 'center', columnGap: 5 }}
                  >
                    <TextField
                      sx={{ width: '50% ' }}
                      fullWidth
                      value={`https://ticket.reisty.com/event/${item?.EventName?.split(
                        ' ',
                      ).join('-')}/${selectedRestaurant}`}
                      // value={data?.online_reservation_link}
                      InputProps={{
                        style: {
                          border: '1.57px solid #C56000',
                          borderRadius: '10px',
                          background: '#FFF2E5',
                          color: '#333',
                          fontWeight: 500,
                          fontSize: '12px',
                        },
                        endAdornment: (
                          <InputAdornment>
                            {copiedValue ===
                            `https://ticket.reisty.com/event/${item?.EventName?.split(
                              ' ',
                            ).join('-')}/${selectedRestaurant}` ? (
                              <IconButton>
                                <MdOutlineDone style={{ color: '#56b85c' }} />
                              </IconButton>
                            ) : (
                              <IconButton
                                onClick={() =>
                                  handleCopy(
                                    `https://ticket.reisty.com/event/${item?.EventName?.split(
                                      ' ',
                                    ).join('-')}/${selectedRestaurant}`,
                                  )
                                }
                              >
                                <LiaCopy style={{ color: '#151515' }} />
                              </IconButton>
                            )}
                          </InputAdornment>
                        ),
                      }}
                    />

                    <Socials
                      link={`https://ticket.reisty.com/event/${item?.EventName?.split(
                        ' ',
                      ).join('-')}/${selectedRestaurant}`}
                    />
                  </Box>
                </Box>
              ))}
            </>
          )}
          <Box sx={{ borderBottom: '2px solid #fff', my: 4, width: '60%' }} />
          {/* <Box sx={{ display: "flex", alignItems: "center", columnGap: 5 }}>
            <Box>
              <Typography sx={{ color: "#fff", fontWeight: 700 }}>
                Dark Mode Website
              </Typography>
              <Typography
                sx={{ color: "#8f8f8f", fontWeight: 400, fontSize: "12px" }}
              >
                Enabling this option will make your reservation link a dark
                themed website when users browse your link
              </Typography>
            </Box>
            <Switch size="medium" />
          </Box> */}
          <Box sx={{ mt: 4 }}>
            {/* <a href="">
              <Typography
                color="primary"
                sx={{ textDecoration: "underline", fontWeight: 500 }}
              >
                Click here to view how your profile appears for online
                reservation
              </Typography>
            </a> */}
          </Box>
        </Box>
      </Box>
    </>
  );
};

export default ExternalLinks;

const Socials = ({ link }) => {
  const [open, setOpen] = React.useState(false);
  const { copiedValue, handleCopy } = useCopyToClipboard();

  const handleSocialClick = (referer) => {
    handleCopy(`${link}?utm_source=${referer}`);
    setOpen(true);
    setTimeout(() => {
      setOpen(false);
    }, 2000);
  };
  return (
    <>
      <Box sx={{ display: 'flex', alignItems: 'center', columnGap: 2 }}>
        <IconButton onClick={() => handleSocialClick('instagram')}>
          <PiInstagramLogoThin style={{ fontSize: '25px' }} />
        </IconButton>
        <IconButton onClick={() => handleSocialClick('google')}>
          <FcGoogle style={{ fontSize: '25px' }} />
        </IconButton>
        <IconButton onClick={() => handleSocialClick('tiktok')}>
          <PiTiktokLogoThin style={{ fontSize: '25px' }} />
        </IconButton>
        <IconButton onClick={() => handleSocialClick('website')}>
          <PiGlobeThin style={{ fontSize: '25px' }} />
        </IconButton>
        <IconButton onClick={() => handleSocialClick('whatsapp')}>
          <PiWhatsappLogoThin style={{ fontSize: '25px' }} />
        </IconButton>
      </Box>

      <Snackbar
        open={open}
        autoHideDuration={100}
        anchorOrigin={{ vertical: 'top', horizontal: 'center' }}
      >
        <Alert
          sx={{
            mb: 2,
            bgcolor: 'rgb(204, 232, 205)',
            color: 'rgb(12, 19, 13)',
          }}
        >
          <span style={{ fontSize: '12px' }}>
            {copiedValue} <b>copied </b>
          </span>
        </Alert>
      </Snackbar>
    </>
  );
};
