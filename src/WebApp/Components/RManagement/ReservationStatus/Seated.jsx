import React from 'react';
import ReservationCard from '../Cards/ReservationCard';
import { Accordion, AccordionDetails, AccordionSummary } from './Expected';
import { Box, Typography, Grid } from '@mui/material';
import SquareIcon from '@mui/icons-material/Square';

const Seated = ({ expanded, seated, handleChange, handleGetReservations }) => {
  const totalGuests = seated?.reduce((total, item) => {
    const guestCount = parseInt(item.Guest); // extract number from string
    return total + (isNaN(guestCount) ? 0 : guestCount); // ensure it's a valid number
  }, 0);

  return (
    <>
      <Accordion
        expanded={expanded === 'Seated'}
        onChange={handleChange('Seated')}
        sx={{ background: expanded === 'Seated' ? '#1A1A1A' : '#333' }}
      >
        <AccordionSummary
          aria-controls="panel1d-content"
          id="panel1d-header"
          sx={{ border: '0.5px solid #fff' }}
        >
          <Box
            sx={{
              width: '100%',
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
            }}
          >
            <Box sx={{ display: 'flex', columnGap: 2 }}>
              <SquareIcon
                sx={{ color: '#47E673', width: '20px', height: '20px' }}
              />
              <Typography
                sx={{
                  color: '#fff',
                  fontWeight: 500,
                  fontSize: {
                    lg: '12px',
                    md: '12px',
                    sm: '10px',
                    xs: '10px',
                  },
                }}
              >
                SEATED
              </Typography>
            </Box>
            <Typography
              sx={{
                color: '#fff',
                fontSize: '12px',
                fontWeight: 500,
                fontSize: {
                  lg: '12px',
                  md: '12px',
                  sm: '10px',
                  xs: '10px',
                },
              }}
            >
              {`${seated?.length || 0} Reservations `}
              <span style={{ color: '#47E673', fontSize: '17px' }}> | </span>
              <span style={{ fontSize: '12px' }}>
                ({`${totalGuests || 0} Party size`})
              </span>
            </Typography>
          </Box>
        </AccordionSummary>
        <AccordionDetails>
          <Grid container spacing={2}>
            {!seated || seated.length === 0 ? (
              <>
                <Box
                  sx={{
                    p: 4,
                    display: 'grid',
                    placeItems: 'center',
                    width: '100%',
                  }}
                >
                  <Typography sx={{ textAlign: 'center', color: '#fff' }}>
                    No Reservations Available
                  </Typography>
                </Box>
              </>
            ) : (
              seated &&
              seated.map((item, index) => (
                <Grid item lg={3} md={3} sm={6} xs={6} key={index}>
                  <ReservationCard
                    borderColor="#47E673"
                    data={item}
                    action={handleGetReservations}
                    status={expanded}
                  />
                </Grid>
              ))
            )}
          </Grid>
        </AccordionDetails>
      </Accordion>
    </>
  );
};

export default Seated;
