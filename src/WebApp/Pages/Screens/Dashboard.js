import  { useState } from 'react';
import { Box} from '@mui/material';
import Loader from '../../Common/Loader';
import { RsButton, RsTabs } from '../../Components/ui/index';
import GeneralOverview from '../../Components/Dashboard/GeneralOverview/GeneralOverview';
import SalesSummary from '../../Components/Dashboard/SalesSummary';
import ReservationDetails from '../../Components/Dashboard/ReservationDetails';
import exportIcon from '../../../assets/Icons/export.svg';
import SEO from '../../../Utility/SEO';
import { ThemeContextProvider } from '../../../STYLES/theme/ThemeContextProvider';
import DateFilterDropdown from '../../Common/DateFilterDropdown';
import {
  useQueryDashboardAnalysis,
  useQueryDashboardOverview,
  useQueryDashboardReservationList,
} from '../../../service/queries';


const Dashboard = () => {
  const [isOverview, setIsOverview] = useState(true);
  const [reservationDate, setReservationDate] = useState({
    start: new Date().toISOString().split('T')[0],
    end: '',
  });
  const dayInterval = 7;

  const user = JSON.parse(window.localStorage.getItem('userInfo'));

  const handleFilterValue = (newStart, newEnd) => {
    setReservationDate({ ...reservationDate, start: newStart, end: newEnd });
  };

  const [detailsData, setDetailsData] = useState(null);
  const handleDetailsScreen = (newData) => {
    setIsOverview(!isOverview);
    setDetailsData(newData);
  };

  const { data, isPending } = useQueryDashboardOverview(
    reservationDate.start,
    reservationDate.end,
  );

  const { data: metricsData, isPending: valueLoading } =
    useQueryDashboardAnalysis(reservationDate.start, reservationDate.end);

  const {
    data: tableData,
    isPending: isLoading,
    refetch: handleTableData,
  } = useQueryDashboardReservationList(dayInterval);


  const Tabs = [
    {
      label: 'General Overview',
      content: (
        <GeneralOverview
          data={data}
          valueLoading={valueLoading}
          handleDetailsScreen={handleDetailsScreen}
          values={metricsData?.ShowReservationDashboradOverview1}
          tableData={tableData}
          action={handleTableData}
        />
      ),
    },
    {
      label: 'Analytics',
      content: (
        <SalesSummary
          values={metricsData?.ShowReservationDashboradOverview1}
          metricsData={metricsData?.ShowReservationDashboradOverview2}
        />
      ),
    },
  ];

  return (
    <>
      <SEO
        title="Reisty | Restaurant Dashboard "
        description="Enhance your restaurant management with Reisty’s intuitive dashboard and real-time insights."
        name="Reisty"
        type="article"
        canonicalUrl="https://restaurant.reisty.com/dashboard"
      />
      <ThemeContextProvider>
        {isLoading && <Loader />}

        <Box
          sx={{
            margin: '0 auto',
            width: { xl: '90%', lg: '90%', md: '90%', sm: '90%', xs: '90%' },
            pb: 10,
            mt: 2,
          }}
        >
          <Box
            sx={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
            }}
          >
            <p className="optima text-[14px] capitalize">
              Hello,{' '}
              <span style={{ fontWeight: 700 }}>{user.fullname}</span>{' '}
            </p>

            <RsButton
              disabled
              endIcon={<img src={exportIcon} />}
              variant="primary"
              title=" Export as CSV"
            />
          </Box>

          {isOverview ? (
            <>
              <Box sx={{ width: '100%', mt: 3 }}>
                <Box>
                  <RsTabs
                    tabsSx={{
                      bgcolor: 'background.default',
                      borderRadius: '24px 0px 0px 0px',
                    }}
                    tabs={Tabs}
                    actionButton={
                      <DateFilterDropdown
                        handleFilterValue={handleFilterValue}
                      />
                    }
                  />
                </Box>
              </Box>
            </>
          ) : (
            <>
              <ReservationDetails
                handleDetailsScreen={handleDetailsScreen}
                data={detailsData}
              />
            </>
          )}
        </Box>
      </ThemeContextProvider>
    </>
  );
};

export default Dashboard;
