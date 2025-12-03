import FiberManualRecordIcon from '@mui/icons-material/FiberManualRecord';
import { Box, Grid, Typography, ListItemButton } from '@mui/material';
import { useEffect, useState } from 'react';
import tag from '../../../../assets/Icons/table/filled/tag.svg';
import clock from '../../../../assets/Icons/table/filled/clock.svg';
import flag from '../../../../assets/Icons/table/filled/flag.svg';
import emptyIcon from '../../../../assets/img/emptyRes.svg';
import ReservationPieChart from './ReservationPieChart';
import Statistics from './Statistics';
import { getDashboardReviews } from '../../../../service/api';
import ReservationTable from './ReservationTable';
import { PATHS } from '../../../../Routes/route.path';
import { useNavigate } from 'react-router-dom';
import ExperienceTable from './ExperienceTable';
import ReservationCard from './ReservationCard';
import ReviewCard from './ReviewCard';

const GeneralOverview = ({
  data,
  handleDetailsScreen,
  values,
  tableData,
  action,
  valueLoading,
}) => {
  const [isLoading, setIsLoading] = useState(false);

  const navigate = useNavigate();

  const [reviews, setReviews] = useState(null);

  const handleGetReviews = async () => {
    setIsLoading(true);
    await getDashboardReviews()
      .then((res) => {
        if (res?.data?.status) {
          setReviews(res?.data?.result);
        }
      })
      .catch((err) => {})
      .finally(() => {
        setIsLoading(false);
      });
  };

  useEffect(() => {
    handleGetReviews();
  }, []);

  const [activeTab, setActiveTab] = useState('Reservation');

  const [openListDrawer, setOpenListDrawer] = useState(false);

  return (
    <>
      <Box>
        <Grid container spacing={2}>
          <Grid item md={4} sm={6} xs={12}>
            <ReservationCard
              title="Ongoing Reservations"
              color="#19A662"
              values={values}
              tag={tag}
              flag={flag}
              clock={clock}
              typeKey="TodayOngoingReservations"
              onCardClick={handleDetailsScreen}
            />
          </Grid>

          <Grid item md={4} sm={6} xs={12}>
            <ReservationCard
              title="Upcoming Reservations"
              color="#BC172F"
              values={values}
              tag={tag}
              flag={flag}
              clock={clock}
              typeKey="TodayUpcomingReservations"
              isLoading={valueLoading}
              showSeeMore
              onCardClick={(data) => {
                if (data.length === 1) {
                  navigate(
                    `${PATHS.DASHBOARD.RESERVATION_MANAGEMENT}?panel=Expected&BookingID=${data[0]?.BoookingId}`,
                  );
                } else if (data.length > 1) {
                  navigate(
                    `${PATHS.DASHBOARD.RESERVATION_MANAGEMENT}?panel=Expected`,
                  );
                }
              }}
            />
          </Grid>

          <Grid item md={4} sm={6} xs={12}>
            <ReservationCard
              title="Finished Reservations"
              color="#4787E6"
              values={values}
              tag={tag}
              flag={flag}
              clock={clock}
              typeKey="TodayFinishedReservations"
              onCardClick={handleDetailsScreen}
            />
          </Grid>

          <Grid item lg={8} md={8} sm={12} xs={12}>
            <div className="custom-card rounded-[10px] h-[400px] mt-7">
              {/* Header */}
              <div className="p-1 bg-[#BC172F] flex items-center justify-between rounded-t-[10px] px-2 h-[60px]">
                <p className="text-white text-[14px] font-[optima]">
                  Reservation Notes
                </p>
              </div>

              {/* Empty state */}
              <div className="p-2 h-[200px] flex flex-col items-center justify-center">
                <img src={emptyIcon} alt="empty_icon" width={100} />
                <p className="text-[10px] text-[#fff] mt-2">
                  There are no reservation notes currently
                </p>
              </div>
            </div>
          </Grid>
          <Grid item lg={4} md={4} sm={12} xs={12}>
            <ReviewCard
              title="Customer Reviews"
              isLoading={isLoading}
              reviews={reviews}
              emptyIcon={emptyIcon}
            />
          </Grid>

          <Grid item lg={8} md={8} sm={12} xs={12}>
            <div className="custom-card h-[400px] ">
              <div className="px-4">
                <div className="flex justify-between items-center">
                  <p className="text-[14px] optima">Reservations</p>
                </div>

                <ReservationPieChart Rdata={data} />
              </div>
            </div>
          </Grid>
          <Grid item lg={4} md={4} sm={12} xs={12}>
            <div className="custom-card h-[400px] px-4 py-4">
              <span className="optima">Statistics</span>

              <div className="w-full flex items-center justify-center">
                <Statistics data={data} />
              </div>

              <div className="flex justify-center gap-3 mt-2">
                <div className="flex items-center gap-1">
                  <FiberManualRecordIcon className="text-[#FF0025]" />
                  <p className="text-[10px]">
                    {data?.TotalOnline || 0} Booked Online
                  </p>
                </div>

                <div className="flex items-center gap-1">
                  <FiberManualRecordIcon className="text-white" />
                  <p className="text-[10px]">
                    {data?.TotalWalkIn || 0} Walk-ins
                  </p>
                </div>
              </div>
            </div>
          </Grid>

          <Grid item md={12} sm={12} xs={12}>
            <Box
              sx={{
                display: 'flex',
                width: '30%',
                bgcolor: '#1a1a1a',
                margin: '0 auto',
                mb: 2,
                borderRadius: '50px',
                p: 1,
              }}
            >
              <ListItemButton
                selected={activeTab === 'Reservation'}
                onClick={() => setActiveTab('Reservation')}
                sx={{
                  border: '1px solid red',
                  textAlign: 'center',
                  borderRadius: '25px 0px 0px 25px',
                  boxShadow: 3,
                  '&.Mui-selected': {
                    bgcolor: 'primary.main',
                  },
                }}
              >
                <Typography sx={{ textAlign: 'center', width: '100%' }}>
                  Reservation
                </Typography>
              </ListItemButton>
              <ListItemButton
                onClick={() => setActiveTab('Experience')}
                selected={activeTab === 'Experience'}
                sx={{
                  border: '1px solid red',
                  textAlign: 'center',
                  borderRadius: '0px 25px 25px 0px',
                  '&.Mui-selected': {
                    bgcolor: 'primary.main',
                  },
                }}
              >
                <Typography sx={{ textAlign: 'center', width: '100%' }}>
                  Experience
                </Typography>
              </ListItemButton>
            </Box>
            {activeTab === 'Reservation' && (
              <ReservationTable
                tableData={tableData}
                action={action}
                handleDetailsScreen={handleDetailsScreen}
              />
            )}
            {activeTab === 'Experience' && <ExperienceTable />}
          </Grid>
        </Grid>
      </Box>

    
    </>
  );
};

export default GeneralOverview;
