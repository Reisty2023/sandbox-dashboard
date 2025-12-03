import {
  Box,
  Tabs,
  Tab,
  Button,
  Grid,
  Typography,
  TextField,
  IconButton,
  TableContainer,
  Table,
  TableHead,
  TableRow,
  TableCell,
  TableBody,
  Chip,
  InputAdornment,
} from '@mui/material';
import React, { useEffect, useMemo, useState } from 'react';

import PropTypes from 'prop-types';
import { TbFileTypeCsv } from 'react-icons/tb';
import { LuExternalLink, LuSearch } from 'react-icons/lu';
import { IoIosMore } from 'react-icons/io';
import OrderDetails from './OrderDetails';
import DateFilterDropdown from '../../Common/DateFilterDropdown';
import TableLoader from '../PointSystem/PointOverview';
import emptyImg from '../../../assets/img/emptyRes.svg';
import { getDeliveryStatus } from '../../../service/api';
import { deliveryStatusColorMap, statusColor } from '../../../helpers/Format';
import { IoCopyOutline, IoRefreshSharp } from 'react-icons/io5';
import CsvExport from '../../Common/CsvExport';
import { formatDate } from '../Guest/crm/CRM';
import { useCopyToClipboard } from '../../hooks/useCopyToClipboard';
import { MdOutlineDone } from 'react-icons/md';

function CustomTabPanel(props) {
  const { children, value, index, ...other } = props;

  return (
    <div
      role="tabpanel"
      hidden={value !== index}
      id={`simple-tabpanel-${index}`}
      aria-labelledby={`simple-tab-${index}`}
      {...other}
    >
      {value === index && <Box sx={{ p: 0 }}>{children}</Box>}
    </div>
  );
}

CustomTabPanel.propTypes = {
  children: PropTypes.node,
  index: PropTypes.number.isRequired,
  value: PropTypes.number.isRequired,
};

function a11yProps(index) {
  return {
    id: `simple-tab-${index}`,
    'aria-controls': `simple-tabpanel-${index}`,
  };
}

const TakeoutOverview = ({ handleUpdateDate, data, loader, refetch }) => {
  const [value, setValue] = React.useState(0);

  const [tableData, setTableData] = useState([]);

  const handleChange = (event, newValue) => {
    setValue(newValue);
  };

  const handleFilterValue = (newStart, newEnd) => {
    handleUpdateDate(newStart, newEnd);
  };

  useEffect(() => {
    if (data) {
      const Data = data?.CustomerOrders || [];
      setTableData(Data);
    }
  }, [data]);

  const RestaurantName = localStorage.getItem('restaurantName');

  const [filteredOrder, setFilteredOrder] = useState([]);

  // Memoized counts to avoid recalculating on each render
  const statusCounts = useMemo(() => {
    const counts = {
      Ongoing: tableData?.filter((item) => item.OverallStatus === 'Ongoing')
        .length,
      Completed: tableData?.filter((item) => item.OverallStatus === 'Completed')
        .length,
      Cancelled: tableData?.filter((item) => item.OverallStatus === 'Cancelled')
        .length,
    };
    return counts;
  }, [tableData, data]);

  const [searchTerm, setSearchTerm] = useState('');
  const [searchedOrders, setSearchecOrders] = useState(tableData);

  useEffect(() => {
    if (tableData) {
      setSearchecOrders(tableData);
    }
  }, [tableData]);

  const handleSearch = (event) => {
    const value = event.target.value.toLowerCase();
    setSearchTerm(value);

    const newSearchedData = tableData.filter((item) =>
      item.CustomerName.toLowerCase().includes(value),
    );
    setSearchecOrders(newSearchedData);
  };

  useEffect(() => {
    if (value === 0) {
      setFilteredOrder(searchedOrders);
    } else if (value === 1) {
      setFilteredOrder(
        searchedOrders.filter((item) => item.OverallStatus === 'Ongoing'),
      );
    } else if (value === 2) {
      setFilteredOrder(
        searchedOrders.filter((item) => item.OverallStatus === 'Completed'),
      );
    } else if (value === 3) {
      setFilteredOrder(
        searchedOrders.filter((item) => item.OverallStatus === 'Cancelled'),
      );
    } else {
      setFilteredOrder(searchedOrders);
    }
  }, [value, searchedOrders]);

  const restaurantName = localStorage.getItem('restaurantName');

  const { copiedValue, handleCopy } = useCopyToClipboard();

  const link_url = `https://takeout.reisty.com/${RestaurantName}`;

  return (
    <>
      <Box sx={{ boxSizing: 'border-box', p: 3 }}>
        {/* === TABS === */}
        <Box
          sx={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
          }}
        >
          <Box>
            <Tabs
              textColor="#ffffff"
              TabIndicatorProps={{
                style: {
                  background: '#fff',
                  borderRadius: '8px 8px 0px 0px',
                },
              }}
              value={value}
              onChange={handleChange}
              aria-label="basic tabs example"
            >
              <Tab label="All Orders" {...a11yProps(0)} />
              <Tab
                label={`Ongoing (${statusCounts.Ongoing})`}
                {...a11yProps(1)}
              />
              <Tab
                label={`Completed (${statusCounts.Completed})`}
                {...a11yProps(2)}
              />
              <Tab
                label={`Cancelled (${statusCounts.Cancelled})`}
                {...a11yProps(3)}
              />
            </Tabs>
          </Box>
          <Box sx={{ display: 'flex', alignItems: 'center', columnGap: 4 }}>
            <DateFilterDropdown
              handleFilterValue={handleFilterValue}
              outlined={true}
            />
            <CsvExport
              data={filteredOrder}
              name={`${restaurantName} Order Management - ${formatDate(new Date())}`}
            />
          </Box>
        </Box>

        {/* === CARDS === */}

        <Box sx={{ mt: 2 }}>
          <Grid container spacing={2}>
            <Grid item md={4} xs={12}>
              <Box
                sx={{
                  bgcolor: '#1a1a1a',
                  borderRadius: '8px',
                  p: 3,
                  boxSizing: 'border-box',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  height: '150px',
                }}
              >
                <Box>
                  <Typography>All Orders</Typography>
                  <Typography
                    sx={{
                      fontFamily: 'optima',
                      fontWeight: 700,
                      fontSize: '40px',
                      mt: 2,
                    }}
                  >
                    {data?.AllAnalytics?.Total || 0}
                  </Typography>
                </Box>
                <Typography
                  sx={{
                    color:
                      data?.AllAnalytics?.PercentageIncrease > 0
                        ? '#189B62'
                        : '#ed7765',
                  }}
                >
                  {data?.AllAnalytics?.PercentageIncrease || 0}%
                </Typography>
              </Box>
            </Grid>
            <Grid item md={4} xs={12}>
              <Box
                sx={{
                  bgcolor: '#1a1a1a',
                  borderRadius: '8px',
                  p: 3,
                  boxSizing: 'border-box',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  height: '150px',
                }}
              >
                <Box>
                  <Typography> Total Sales</Typography>
                  <Typography
                    sx={{
                      fontFamily: 'optima',
                      fontWeight: 700,
                      fontSize: '40px',
                      mt: 2,
                    }}
                  >
                    {data?.OngoingAnalytics?.Total || 0}
                  </Typography>
                </Box>
                <Typography
                  sx={{
                    color:
                      data?.OngoingAnalytics?.PercentageIncrease > 0
                        ? '#189B62'
                        : '#ed7765',
                  }}
                >
                  {data?.OngoingAnalytics?.PercentageIncrease || 0}%
                </Typography>
              </Box>
            </Grid>
            <Grid item md={4} xs={12}>
              <Box
                sx={{
                  bgcolor: '#1a1a1a',
                  borderRadius: '8px',
                  p: 3,
                  boxSizing: 'border-box',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  height: '150px',
                }}
              >
                <Box>
                  <Typography>Completed Orders</Typography>
                  <Typography
                    sx={{
                      fontFamily: 'optima',
                      fontWeight: 700,
                      fontSize: '40px',
                      mt: 2,
                    }}
                  >
                    {data?.CompletedAnalytics?.Total || 0}
                  </Typography>
                </Box>
                <Typography
                  sx={{
                    color:
                      data?.CompletedAnalytics?.PercentageIncrease > 0
                        ? '#189B62'
                        : '#ed7765',
                  }}
                >
                  {data?.CompletedAnalytics?.PercentageIncrease || 0}%
                </Typography>
              </Box>
            </Grid>
          </Grid>
        </Box>

        <Box sx={{ my: 2 }}>
          <TextField
            fullWidth
            sx={{ width: '50%' }}
            value={link_url}
            InputProps={{
              startAdornment: (
                <InputAdornment position="start">
                  <Typography sx={{ color: 'primary.main', fontWeight:600 }}>Takeout Link:</Typography>
                </InputAdornment>
              ),
              endAdornment: (
                <InputAdornment position="end">
                  <IconButton onClick={() => handleCopy(link_url)}>
                    {copiedValue === link_url ? (
                      <MdOutlineDone style={{ fontSize: '22px' }} />
                    ) : (
                      <IoCopyOutline style={{ fontSize: '22px' }} />
                    )}
                  </IconButton>
                  <a href={link_url} target="_blank">
                    <IconButton>
                      <LuExternalLink style={{ fontSize: '22px' }} />
                    </IconButton>
                  </a>
                </InputAdornment>
              ),
            }}
          />
        </Box>
        {/* === TABLE DATA === */}

        <Box
          sx={{
            mt: 3,
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
          }}
        >
          <Box
            sx={{
              display: 'flex',
              alignItems: 'center',
              columnGap: 2,
              flex: 1,
            }}
          >
            <TextField
              sx={{ width: '26%' }}
              placeholder="Search for an order"
              onChange={handleSearch}
              value={searchTerm}
              InputProps={{
                style: {
                  borderRadius: '8px',
                  background: '#fff',
                  color: '#333',
                  height: '50px',
                },
              }}
            />
            <Button
              variant="contained"
              sx={{ height: '50px', borderRadius: '10px' }}
            >
              <LuSearch style={{ fontSize: '20px' }} />
            </Button>
          </Box>
          <IconButton onClick={refetch}>
            <IoRefreshSharp style={{ fontSize: '20px' }} />
          </IconButton>
        </Box>

        <CustomTabPanel value={value} index={0}>
          <CustomTable
            tableData={filteredOrder}
            loader={loader}
            refetch={refetch}
          />
        </CustomTabPanel>
        <CustomTabPanel value={value} index={1}>
          <CustomTable
            tableData={filteredOrder}
            loader={loader}
            refetch={refetch}
          />
        </CustomTabPanel>
        <CustomTabPanel value={value} index={2}>
          <CustomTable
            tableData={filteredOrder}
            loader={loader}
            refetch={refetch}
          />
        </CustomTabPanel>
        <CustomTabPanel value={value} index={3}>
          <CustomTable
            tableData={filteredOrder}
            loader={loader}
            refetch={refetch}
          />
        </CustomTabPanel>
      </Box>
    </>
  );
};

export default TakeoutOverview;

export const TableEmpty = ({ tableHead }) => {
  return (
    <Box
      sx={{
        mt: 3,
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'center',
        alignItems: 'center',
        width: '100%',
      }}
    >
      <TableContainer sx={{ width: '100%', mb: 5 }}>
        <Table>
          <TableHead sx={{ bgcolor: '#262626' }}>
            <TableRow>
              {tableHead?.map((i, index) => (
                <TableCell key={index}>{i}</TableCell>
              ))}
            </TableRow>
          </TableHead>
        </Table>
      </TableContainer>
      <img src={emptyImg} width={150} />
      <Typography sx={{ color: '#ccc', fontSize: '12px', mt: 2 }}>
        No data available
      </Typography>
    </Box>
  );
};

const CustomTable = ({ tableData, loader, refetch }) => {
  console.log(tableData, 'New');
  const [openModal, setOpenModal] = useState(false);

  const [allStatus, setAllStatus] = useState();

  const handleGetAllStatus = async () => {
    try {
      const res = await getDeliveryStatus();
      if (res?.data?.status) {
        const result = res.data.result;

        // Save to localStorage
        localStorage.setItem('deliveryStatus', JSON.stringify(result));

        // Update state from localStorage
        const storedStatus = JSON.parse(localStorage.getItem('deliveryStatus'));
        setAllStatus(storedStatus);
      } else {
        console.error('Failed to fetch status:', res?.data?.error_message);
      }
    } catch (err) {
      console.error('Error fetching status:', err.message);
    }
  };

  useEffect(() => {
    handleGetAllStatus();
  }, []);

  useEffect(() => {
    const storedStatus = localStorage.getItem('deliveryStatus');
    if (storedStatus) {
      setAllStatus(JSON.parse(storedStatus));
    }
  }, []);

  const [selectedId, setSelectedId] = useState(null);
  return (
    <>
      {tableData.length === 0 && !loader ? (
        <>
          <TableEmpty
            tableHead={[
              'Order ID',
              'Name of customer',
              'Price',
              'Source',
              'Payment mode',
              '',
            ]}
          />
        </>
      ) : (
        !loader && (
          <TableContainer sx={{ mt: 3 }}>
            <Table sx={{}}>
              <TableHead sx={{ bgcolor: '#262626' }}>
                <TableRow>
                  <TableCell>Order ID</TableCell>
                  <TableCell>Name of customer</TableCell>
                  <TableCell>Order Total</TableCell>
                  <TableCell>Source</TableCell>
                  <TableCell align="center">Payment Status</TableCell>
                  <TableCell align="center">Order Status</TableCell>
                  <TableCell></TableCell>
                </TableRow>
              </TableHead>

              <TableBody sx={{ bgcolor: '#333' }}>
                {tableData.map((item, index) => (
                  <TableRow
                    hover
                    key={index}
                    onClick={() => {
                      setOpenModal(true);
                      setSelectedId(item);
                    }}
                    sx={{ cursor: 'pointer' }}
                  >
                    <TableCell>{item?.CustomerOrderId}</TableCell>
                    <TableCell>{item?.CustomerName}</TableCell>
                    <TableCell> ₦{item?.Price?.toLocaleString()} </TableCell>
                    <TableCell>{item?.Type}</TableCell>
                    <TableCell align="center">
                      <Chip
                        label={statusColor(item?.PaymentStatus)}
                        variant="outlined"
                        sx={{
                          borderRadius: '8px',
                          color:
                            deliveryStatusColorMap[
                              item?.PaymentStatus || 'pending'
                            ],
                          borderColor:
                            deliveryStatusColorMap[
                              item?.PaymentStatus || 'pending'
                            ],
                        }}
                      />
                    </TableCell>
                    <TableCell align="center">
                      <Chip
                        variant="outlined"
                        sx={{ borderRadius: '8px' }}
                        label={statusColor(item?.OverallStatus)}
                      />
                    </TableCell>
                    <TableCell>
                      <IconButton>
                        <IoIosMore />
                      </IconButton>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </TableContainer>
        )
      )}
      {loader && <TableLoader />}

      <OrderDetails
        handleFilterValue={refetch}
        data={selectedId}
        open={openModal}
        onClose={() => setOpenModal(false)}
      />
    </>
  );
};
