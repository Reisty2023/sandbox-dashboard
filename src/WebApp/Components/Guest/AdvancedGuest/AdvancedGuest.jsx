import {
  Avatar,
  Box,
  Button,
  Drawer,
  Grid,
  IconButton,
  InputAdornment,
  LinearProgress,
  ListItemButton,
  TextField,
  Typography,
  useMediaQuery,
  useTheme,
} from '@mui/material';
import { FixedSizeList as VirtualizedList } from 'react-window';
import { useEffect, useState } from 'react';
import SearchIcon from '@mui/icons-material/Search';
import { BiFoodMenu } from 'react-icons/bi';
import { getGuestAnalysis } from '../../../../service/api';
import { addToUrl } from '../../../../helpers/fn';
import AdvancedGuestOutlet from './AdvancedGuestOutlet';
import { useSearchParams } from 'react-router-dom';
import Header from '../../Header';
import { CloseOutlined } from '@mui/icons-material';

const GuestList = ({ data, action, isPaidPremium, setIsCrm, handleOpen }) => {
  const [selected, setSelected] = useState(null);
  const [outletData, setOutletData] = useState(null);
  const [isLoading, setIsLoading] = useState(false);
  const [datas, setData] = useState(null);

  const [urlParams] = useSearchParams();
  const guestParams = urlParams.get('guest');

  const handleSelect = (guest) => {
    setSelected(guest.Id);
    setOutletData(guest);
    addToUrl('guest', guest.Id);
    setOpenDrawer(false);
  };

  const handleGetAnalysis = async () => {
     if (!selected) return;
    setIsLoading(true);
    await getGuestAnalysis(selected)
      .then((res) => {
    
        if (res?.data?.status) {
          setData(res?.data?.result[0]);
        }
      })
      .catch((err) => {
        setIsLoading(false);
      }).finally(()=>{
            setIsLoading(false);
      })
  };
  useEffect(() => {
    handleGetAnalysis();
  }, [outletData, selected]);

  const [searchParams, setSearchParams] = useState('');

  const [filteredData, setFilteredData] = useState(data);

  const handleSearch = (e) => {
    const searchTerm = e.target.value.toLowerCase();
    // Filter items based on the search term
    const filteredItems = data?.filter(
      (item) =>
        item?.FirstName?.toLowerCase()?.includes(searchTerm) ||
        '' ||
        item?.LastName?.toLowerCase()?.includes(searchTerm) ||
        '' ||
        item?.EmailAddress?.toLowerCase()?.includes(searchTerm) ||
        '',
    );

    setFilteredData(filteredItems);
    setSearchParams(searchTerm);
  };

  useEffect(() => {
    setFilteredData(data);
  }, [data]);

  const theme = useTheme();
  const isMiniTab = useMediaQuery(theme.breakpoints.down('md'));

  const [openDrawer, setOpenDrawer] = useState(true);

  useEffect(() => {
    if (guestParams && data) {
      const guest = data?.find((item) => item.Id === guestParams);
      setSelected(guestParams);
      setOutletData(guest);
    }
  }, [guestParams, data]);

  return (
    <>
      {isMiniTab && (
        <Header
          title="Guestbook"
          description=" Manage and track guest entries, feedback, and special
                      requests for a personalized dining experience."
        >
          <IconButton onClick={() => setOpenDrawer(true)}>
            <BiFoodMenu style={{ fontSize: '20px' }} />
          </IconButton>
        </Header>
      )}

      <Grid container sx={{ display: 'flex' }}>
        {!isMiniTab && (
          <Grid item lg={3} md={4} sm={3} sx={{}}>
            <Box
              className="hide_scrollbar"
              sx={{
                borderRight: '0.5px solid',
                height: '85vh',
                overflow: 'hidden', // Prevent full list rendering
                borderColor: 'text.primary',
              }}
            >
              <Box
                sx={{
                  p: 2,
                  bgcolor: 'background.default',
                  borderBottom: '0.5px solid #fff',
                  width: '100%',
                }}
              >
                <TextField
                  value={searchParams}
                  onChange={handleSearch}
                  size="small"
                  fullWidth
                  placeholder="Search contact, email or phone no"
                  InputProps={{
                    startAdornment: (
                      <InputAdornment position="start">
                        <SearchIcon />
                      </InputAdornment>
                    ),
                    style: {
                      fontFamily: 'outfit',
                      fontSize: '13px',
                      borderRadius: '10px',
                      fontWeight: 500,
                      background: 'background.paper',
                    },
                  }}
                />
              </Box>

              <Box
                sx={{
                  bgcolor: 'background.card',
                  p: 1,
                  px: 2,
                  mb: 2,
                  boxShadow:
                    'rgba(0, 0, 0, 0.05) 0px 6px 24px 0px, rgba(0, 0, 0, 0.08) 0px 0px 0px 1px',
                }}
              >
                <Typography sx={{ fontSize: '12px', fontWeight: 500 }}>
                  All available guests
                </Typography>
              </Box>

              <VirtualizedList
                height={800} // Visible height
                itemCount={filteredData.length} // Total items
                itemSize={60} // Approx height per item
                width={'100%'}
              >
                {({ index, style }) => {
                  const item = filteredData[index];

                  return (
                    <ListItemButton
                      selected={item.Id === selected}
                      key={index}
                      onClick={() => handleSelect(item)}
                      sx={{
                        '&.Mui-selected': { background: 'background.card' },
                        cursor: 'pointer',
                        ...style, // Apply virtualization styles
                      }}
                    >
                      <Box
                        sx={{
                          width: '100%',
                          display: 'flex',
                          alignItems: 'center',
                          columnGap: 3,
                        }}
                      >
                        <Avatar
                          sx={{
                            width: '40px',
                            height: '40px',
                            bgcolor: '#d9d9d9',
                            color: '#000',
                          }}
                        >
                          {`${item.FirstName?.charAt(0)}${item.LastName?.charAt(
                            0,
                          )}`}
                        </Avatar>
                        <Box>
                          <Typography
                            sx={{ fontSize: '12px', fontWeight: 500 }}
                          >
                            {`${item?.FirstName} ${item?.LastName}`}
                          </Typography>
                          <Typography
                            sx={{ fontSize: '10px', fontWeight: 400, mt: -0.5 }}
                          >
                            {item?.EmailAddress}
                          </Typography>
                          <Typography
                            sx={{ fontSize: '10px', fontWeight: 300, mt: -0.4 }}
                          >
                            {item?.PhoneNumber}
                          </Typography>
                        </Box>
                      </Box>
                    </ListItemButton>
                  );
                }}
              </VirtualizedList>
            </Box>
          </Grid>
        )}

        <Grid
          item
          lg={9}
          md={8}
          sm={12}
          xs={12}
          sx={{ height: '85vh', overflow: 'scroll' }}
        >
          { !outletData ? (
            <>
              <Box
                sx={{ display: 'grid', placeItems: 'center', height: '100%' }}
              >
              <Box>

                <Typography sx={{ fontWeight: 500 }}>
                {
                  isLoading ? "Retrieving Data..." : " No guest selected" 
                }
                
                </Typography>
              </Box>
             
              </Box>
            </>
          ) : (
            <>
              <AdvancedGuestOutlet
                datas={datas}
                outletData={outletData}
                action={handleGetAnalysis}
                isLoading={isLoading}
              />
            </>
          )}
        </Grid>
      </Grid>

      {isMiniTab && (
        <Drawer
          open={openDrawer}
          onClose={() => setOpenDrawer(false)}
          anchor="left"
        >
          <Box
            sx={{
              width: { sm: '60vw', xs: '80vw' },
              bgcolor: '#000000b7',
              minHeight: '100vh',
              borderRight: '1px solid rgba(255, 255, 255, 0.1)',
            }}
          >
            <Box
              sx={{
                display: 'flex',
                alignItems: 'center',
                columnGap: 2,
                justifyContent: 'space-between',

                p: 2,
              }}
            >
              <Button
                variant="contained"
                onClick={handleOpen}
                sx={{ whiteSpace: 'nowrap' }}
              >
                Create Guest
              </Button>
              <IconButton onClick={() => setOpenDrawer(false)}>
                <CloseOutlined sx={{ fontSize: '30px' }} />
              </IconButton>
            </Box>
            <Box
              className="hide_scrollbar"
              sx={{
                overflow: 'hidden', // Prevent full list rendering
                borderColor: 'text.primary',
              }}
            >
              <Box
                sx={{
                  p: 1,
                  bgcolor: '#333',
                  borderBottom: '0.5px solid rgba(255, 255, 255, 0.1)',
                  width: '100%',
                }}
              >
                <TextField
                  value={searchParams}
                  onChange={handleSearch}
                  size="small"
                  fullWidth
                  placeholder="Search contact, email or phone no"
                  InputProps={{
                    startAdornment: (
                      <InputAdornment position="start">
                        <SearchIcon />
                      </InputAdornment>
                    ),
                    style: {
                      fontFamily: 'outfit',
                      fontSize: '13px',
                      borderRadius: '10px',
                      fontWeight: 500,
                      background: 'background.paper',
                    },
                  }}
                />
              </Box>

              <Box
                sx={{
                  bgcolor: 'background.card',
                  p: 1,
                  px: 2,
                  mb: 2,
                  boxShadow:
                    'rgba(0, 0, 0, 0.05) 0px 6px 24px 0px, rgba(0, 0, 0, 0.08) 0px 0px 0px 1px',
                }}
              >
                <Typography sx={{ fontSize: '12px', fontWeight: 500 }}>
                  All available guests
                </Typography>
              </Box>

              <VirtualizedList
                height={800} // Visible height
                itemCount={filteredData.length} // Total items
                itemSize={60} // Approx height per item
                width={'100%'}
              >
                {({ index, style }) => {
                  const item = filteredData[index];

                  return (
                    <ListItemButton
                      selected={index === selected}
                      key={index}
                      onClick={() => handleSelect(item)}
                      sx={{
                        '&.Mui-selected': { background: 'background.card' },
                        cursor: 'pointer',
                        ...style, // Apply virtualization styles
                      }}
                    >
                      <Box
                        sx={{
                          width: '100%',
                          display: 'flex',
                          alignItems: 'center',
                          columnGap: 3,
                        }}
                      >
                        <Avatar
                          sx={{
                            width: '40px',
                            height: '40px',
                            bgcolor: '#d9d9d9',
                            color: '#000',
                          }}
                        >
                          {`${item.FirstName?.charAt(0)}${item.LastName?.charAt(
                            0,
                          )}`}
                        </Avatar>
                        <Box>
                          <Typography
                            sx={{ fontSize: '12px', fontWeight: 500 }}
                          >
                            {`${item?.FirstName} ${item?.LastName}`}
                          </Typography>
                          <Typography
                            sx={{ fontSize: '10px', fontWeight: 400, mt: -0.5 }}
                          >
                            {item?.EmailAddress}
                          </Typography>
                          <Typography
                            sx={{ fontSize: '10px', fontWeight: 300, mt: -0.4 }}
                          >
                            {item?.PhoneNumber}
                          </Typography>
                        </Box>
                      </Box>
                    </ListItemButton>
                  );
                }}
              </VirtualizedList>
            </Box>
          </Box>
        </Drawer>
      )}
    </>
  );
};

export default GuestList;

function formatDate(dateString) {
  const months = [
    'January',
    'February',
    'March',
    'April',
    'May',
    'June',
    'July',
    'August',
    'September',
    'October',
    'November',
    'December',
  ];
  const days = [
    'Sunday',
    'Monday',
    'Tuesday',
    'Wednesday',
    'Thursday',
    'Friday',
    'Saturday',
  ];

  const date = new Date(dateString);
  const year = date.getFullYear();
  const month = months[date.getMonth()];
  const day = date.getDate();
  const dayOfWeek = days[date.getDay()];

  return `${dayOfWeek}, ${month} ${day}, ${year}`;
}
