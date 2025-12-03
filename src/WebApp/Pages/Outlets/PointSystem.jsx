import React, { useEffect, useState } from 'react';
import Header from '../../Components/Header';
import { Box, Button, Typography } from '@mui/material';

import emptyRes from '../../../assets/img/emptyRes.svg';
import { getPointGuestList, getPoints } from '../../../service/api';
import Loader from '../../Common/Loader';
import { Link } from 'react-router-dom';
import { PATHS } from '../../../Routes/route.path';
import { PointOverview } from '../../Components/PointSystem/PointOverview';
import Joyride from 'react-joyride';

const steps = [
  {
    target: '.my-dashboard-button',
    content: 'Click here to view your dashboard!',
  },
  {
    target: '.new-feature-box',
    content: 'This is a new feature we just added!',
  },
];

const PointSystem = () => {
  const [createPointModal, setCreatePointModal] = useState(false);

  const [isLoading, setIsLoading] = useState(false);

  const [point, setPoint] = useState(null);

  const [guest_list, setGuest_list] = useState(null);

  const handleGetPointList = async () => {
    setIsLoading(true);
    await getPoints()
      .then((res) => {
        setPoint(res?.data?.result);
      })
      .catch((err) => {})
      .finally(() => {
        setIsLoading(false);
      });
  };

  const handleGetGuest = async () => {
    setIsLoading(true);
    await getPointGuestList()
      .then((res) => {
        // console.log(res);
        setGuest_list(res?.data?.result);
      })
      .catch((err) => {
        // console.log(err);
      })
      .finally(() => {
        setIsLoading(false);
      });
  };

  useEffect(() => {
    handleGetPointList();
    handleGetGuest();
  }, []);

  return (
    <>
      <Joyride steps={steps} continuous showSkipButton showProgress />
      {isLoading && <Loader />}
      <Header
        title="Point System Management"
        description="Manage and update essential restaurant details, including name, location, contact information, and logo"
      ></Header>
      <Box
        className=".my-dashboard-button"
        sx={{
          margin: '0 auto',
          width: '95%',
          // height: "100%",
          overflow: 'scroll',
        }}
      >
        {!point?.PointAnalysis || point?.PointAnalysis?.length === 0 ? (
          <Box
            sx={{
              height: '70vh',
              display: 'flex',
              alignItems: 'center',
              flexDirection: 'column',
              justifyContent: 'center',
            }}
          >
            <img src={emptyRes} width={150} />
            <Typography sx={{ fontWeight: 700, fontSize: '20px', mt: 3 }}>
              No Point System Setup
            </Typography>
            <Typography sx={{ mt: 1, textAlign: 'center' }}>
              Your havent setup the point system for your restaurant. <br />
              Click the button below and follow the steps to get started.
            </Typography>
            <Link to={PATHS.DASHBOARD.CREATE_POINT}>
              <Button
                className=".my-dashboard-button"
                variant="contained"
                sx={{
                  color: '#000',
                  bgcolor: '#fff',
                  borderRadius: '8px',
                  height: '50px',
                  width: '200px',
                  mt: 5,
                }}
              >
                Start Setup
              </Button>
            </Link>
          </Box>
        ) : (
          <>
            <PointOverview
              className=".my-dashboard-button"
              data={point}
              action={handleGetPointList}
            />
          </>
        )}
      </Box>
    </>
  );
};

export default PointSystem;
