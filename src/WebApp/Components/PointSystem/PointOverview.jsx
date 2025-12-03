import {
  Box,
  Button,
  Divider,
  Grid,
  IconButton,
  MenuItem,
  Popover,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Typography,
} from '@mui/material';

import React, { useEffect, useState } from 'react';
import PointList, { Hexagon } from './PointList';
import { Link } from 'react-router-dom';
import { PATHS } from '../../../Routes/route.path';
import { AiOutlineMenuFold } from 'react-icons/ai';
import { CiEdit } from 'react-icons/ci';
import { VscChromeClose } from 'react-icons/vsc';
import {
  deletePointSystem,
  getPointSystemDetails,
  getTopCustomers,
} from '../../../service/api';
import { Skeleton } from 'antd';

import { SpinLoading } from 'respinner';
import { useSnackbar } from 'notistack';
import DeleteModal from '../../Common/DeleteModal';
import EditPointSystem from './Edit/EditPointSystem';
import EditReward from './Edit/EditReward';

export const PointOverview = ({ data, action }) => {
  const [topCustomers, setTopCustomers] = useState();
  const [isLoading, setIsLoading] = useState(false);
  const [point, setPoint] = useState(null);
  const [pointLoader, setPointLoader] = useState(false);
  const [openModal, setOpenModal] = useState(false);
  const [editModal, setEditModal] = useState(false);
  const [openReward, setOpenReward] = useState(false);

  const [anchorEl, setAnchorEl] = React.useState(null);

  const handleClick = (event) => {
    setAnchorEl(event.currentTarget);
  };

  const handleClose = () => {
    setAnchorEl(null);
  };

  const open = Boolean(anchorEl);
  const id = open ? 'simple-popover' : undefined;

  const { enqueueSnackbar } = useSnackbar();
  const handleAlert = (variant, message) => {
    enqueueSnackbar(message, { variant });
  };

  const handleGetTopCustomers = async () => {
    setIsLoading(true);

    await getTopCustomers()
      .then((res) => {
        if (res?.data?.status) {
          setTopCustomers(res?.data?.result);
        }
      })
      .catch((err) => {})
      .finally(() => {
        setIsLoading(false);
      });
  };
  useEffect(() => {
    handleGetTopCustomers();
  }, []);

  const handleGetPointSystem = async () => {
    setPointLoader(true);
    await getPointSystemDetails()
      .then((res) => {
        setPoint(res?.data?.result);
        setPointLoader(false);
      })
      .catch((err) => {
        console.log(err);
        setPointLoader(false);
      });
  };

  useEffect(() => {
    handleGetPointSystem();
  }, []);

  const handleDelete = async () => {
    setIsLoading(true);
    await deletePointSystem(point?.Id)
      .then((res) => {
        if (res?.data?.status) {
          action();
          setOpenModal(false);
          handleAlert('success', `Points system deleted successfully`);
        } else {
          handleAlert('error', `${res?.data?.error_message}`);
        }
      })
      .catch((err) => {});
  };

  return (
    <>
      <Box
        sx={{
          mt: 2,
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
        }}
      >
        <Typography sx={{ fontSize: '18px', fontWeight: 500 }}>
          Overview
        </Typography>
        <Box>
          {pointLoader || !point ? (
            <SpinLoading fill="#777" borderRadius={0} count={9} size={30} />
          ) : (
            <>
              <IconButton onClick={handleClick}>
                <AiOutlineMenuFold
                  aria-describedby={id}
                  style={{ fontSize: '20px' }}
                />
              </IconButton>
            </>
          )}
        </Box>
      </Box>

      <Box sx={{ mt: 7 }}>
        <PointList point_list={data?.PointAnalysis ?? []} />

        <Divider sx={{ my: 5 }} />

        <Box>
          <Typography sx={{ fontSize: '18px', fontWeight: 500 }}>
            Points Summary
          </Typography>
          <Grid container spacing={2} sx={{ mt: 2 }}>
            <Grid item md={6} xs={12}>
              <Box
                sx={{
                  bgcolor: '#1A1A1A',
                  borderRadius: '8px',
                  height: '140px',
                  display: 'flex',
                  flexDirection: 'column',
                  justifyContent: 'center',
                  px: 5,
                  boxSizing: 'border-box',
                }}
              >
                <Typography sx={{ fontWeight: 500, fontFamily: 'optima' }}>
                  Today's Point
                </Typography>
                <Box
                  sx={{
                    mt: 2,
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                  }}
                >
                  <Typography sx={{ fontSize: '30px', fontWeight: 600 }}>
                    {data?.TodayPoint}
                  </Typography>
                  <Typography sx={{ color: '#189B62' }}>+0%</Typography>
                </Box>
              </Box>
            </Grid>
            <Grid item md={6} xs={12}>
              <Box
                sx={{
                  bgcolor: '#1A1A1A',
                  borderRadius: '8px',
                  height: '140px',
                  display: 'flex',
                  flexDirection: 'column',
                  justifyContent: 'center',
                  px: 5,
                  boxSizing: 'border-box',
                }}
              >
                <Typography sx={{ fontWeight: 500, fontFamily: 'optima' }}>
                  Total Point given
                </Typography>
                <Box
                  sx={{
                    mt: 2,
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                  }}
                >
                  <Typography sx={{ fontSize: '30px', fontWeight: 600 }}>
                    {data?.TotalPointGiven ?? 0}
                  </Typography>
                  <Typography sx={{ color: '#189B62' }}>+0%</Typography>
                </Box>
              </Box>
            </Grid>
            <Grid item md={6} xs={12}>
              <Box
                sx={{
                  bgcolor: '#1A1A1A',
                  borderRadius: '8px',
                  height: '140px',
                  display: 'flex',
                  flexDirection: 'column',
                  justifyContent: 'center',
                  px: 5,
                  boxSizing: 'border-box',
                }}
              >
                <Typography sx={{ fontWeight: 500, fontFamily: 'optima' }}>
                  Pending Redemption
                </Typography>
                <Box
                  sx={{
                    mt: 2,
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                  }}
                >
                  <Typography sx={{ fontSize: '30px', fontWeight: 600 }}>
                    {data?.TotalPendingRedemptions ?? 0}
                  </Typography>
                  <Link
                    to={`${PATHS.DASHBOARD.LEADERBOARD}?tab=pending_redemption`}
                  >
                    <Typography
                      // onClick={}
                      sx={{
                        bgcolor: 'primary.main',
                        color: '#fff',
                        borderRadius: '50px',
                        px: 2,
                        py: 0.5,
                        cursor: 'pointer',
                      }}
                    >
                      Redeem
                    </Typography>
                  </Link>
                </Box>
              </Box>
            </Grid>
          </Grid>
        </Box>

        <Box sx={{ mt: 8 }}>
          <Box
            sx={{
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
            }}
          >
            <Typography sx={{ fontSize: '18px', fontWeight: 500 }}>
              Top Customers
            </Typography>
            <Link to={PATHS.DASHBOARD.LEADERBOARD}>
              <Button>See more</Button>
            </Link>
          </Box>
          {isLoading ? (
            <TableLoader />
          ) : (
            <>
              <TableContainer sx={{ mt: 2 }}>
                <Table>
                  <TableHead sx={{ bgcolor: '#0D0D0D' }}>
                    <TableRow>
                      <TableCell sx={{ border: 'none' }}>Date</TableCell>
                      <TableCell sx={{ border: 'none' }}>
                        Customer Name
                      </TableCell>
                      <TableCell sx={{ border: 'none' }}>Visits</TableCell>
                      <TableCell sx={{ border: 'none' }}>Points</TableCell>
                      <TableCell sx={{ border: 'none' }}>
                        Amount Spent
                      </TableCell>
                    </TableRow>
                  </TableHead>
                  <TableBody>
                    {topCustomers?.slice(0, 10)?.map((customer, index) => (
                      <TableRow sx={{ bgcolor: '#333333' }}>
                        <TableCell>{customer.Date}</TableCell>
                        <TableCell>{customer?.Name}</TableCell>
                        <TableCell>{customer?.TotalVisit}</TableCell>
                        <TableCell>{customer?.AvailablePoints}</TableCell>
                        <TableCell>
                          ₦{customer?.AmountSpent?.toLocaleString()}
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </TableContainer>
            </>
          )}
        </Box>
      </Box>

      <DeleteModal
        isLoading={isLoading}
        open={openModal}
        handleClose={() => setOpenModal(false)}
        handleDelete={handleDelete}
        name={point?.Name}
      />

      <Popover
        id={id}
        open={open}
        anchorEl={anchorEl}
        anchorOrigin={{
          vertical: 'bottom',
          horizontal: 'left',
        }}
        transformOrigin={{
          vertical: 'top',
          horizontal: 'right',
        }}
        onClose={handleClose}
      >
        <MenuItem
          onClick={() => {
            setOpenReward(true);
            handleClose();
          }}
          sx={{ fontSize: '12px', py: 1.5 }}
        >
          {' '}
          <CiEdit style={{ marginRight: '10px' }} />
          Modify Rewards
        </MenuItem>

        <MenuItem
          onClick={() => {
            setEditModal(true);
            handleClose();
          }}
          sx={{ fontSize: '12px', py: 1.5 }}
        >
          {' '}
          <CiEdit style={{ marginRight: '10px' }} />
          Edit Point Details
        </MenuItem>

        <MenuItem
          onClick={() => {
            setOpenModal(true);
            handleClose();
          }}
          sx={{ fontSize: '12px', color: '#DC818E', py: 1.5 }}
        >
          <VscChromeClose style={{ marginRight: '10px' }} />
          Delete Point System
        </MenuItem>
      </Popover>

      <EditPointSystem
        open={editModal}
        onClose={() => setEditModal(false)}
        data={point}
        action={handleGetPointSystem}
      />
      <EditReward
        open={openReward}
        onClose={() => setOpenReward(false)}
        action={action}
        data={data}
      />
    </>
  );
};

export default function TableLoader({ rows = 5, columns = 5 }) {
  return (
    <TableContainer sx={{ mt: 2 }}>
      <Table>
        <TableHead sx={{ bgcolor: '#0D0D0D' }}>
          <TableRow>
            <TableCell sx={{ border: 'none' }}>...</TableCell>
            <TableCell sx={{ border: 'none' }}>...</TableCell>
            <TableCell sx={{ border: 'none' }}>...</TableCell>
            <TableCell sx={{ border: 'none' }}>...</TableCell>
            <TableCell sx={{ border: 'none' }}>...</TableCell>
          </TableRow>
        </TableHead>
        <TableBody>
          <TableRow sx={{ bgcolor: '#333333' }}>
            <TableCell>
              <Skeleton active />
            </TableCell>
            <TableCell>
              <Skeleton active />
            </TableCell>
            <TableCell>
              <Skeleton active />
            </TableCell>
            <TableCell>
              <Skeleton active />
            </TableCell>
            <TableCell>
              <Skeleton active />
            </TableCell>
          </TableRow>
        </TableBody>
      </Table>
    </TableContainer>
  );
}
