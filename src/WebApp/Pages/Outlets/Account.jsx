import { Box, Button, Typography } from '@mui/material';
import { styled } from '@mui/material/styles';
import React, { useContext, useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { useSnackbar } from 'notistack';
import Switch from '@mui/material/Switch';
import TeamMembers from '../../Components/Account/TeamMembers';
import { getPermissions } from '../../../service/api';

import MembersInfo from '../../Components/Account/MembersInfo';

const Account = () => {
  const user = JSON.parse(window.localStorage.getItem('userInfo'));
  const { enqueueSnackbar } = useSnackbar();

  const [isLoading, settIsLoading] = useState(false);

  const [isEdit, setIsEdit] = useState(false);
  const handleAlert = (variant, message) => {
    // variant could be success, error, warning, info, or default
    enqueueSnackbar(message, { variant });
  };

  const [editDetails, setEditDetails] = useState(null);

  const handleEdit = (newData) => {
    setIsEdit(true);
    setEditDetails(newData);
  };
  const [permission, setPermission] = useState(null);
  const [permissionLoading, setPermissionLoading] = useState(false);

  const handleGetPermissions = async () => {
    setPermissionLoading(true);
    await getPermissions()
      .then((res) => {
        setPermissionLoading(false);
        setPermission(res?.data);
      })
      .catch((err) => {
        setPermissionLoading(false);
      });
  };

  useEffect(() => {
    handleGetPermissions();
  }, []);

  return (
    <>
      {isEdit ? (
        <>
          <MembersInfo
            handleBack={() => setIsEdit(false)}
            editDetails={editDetails}
          />
        </>
      ) : (
        <>
          <Box
            sx={{
              bgcolor: 'background.default',
              borderBottom: '0.2px solid #ccccccb7',
              py: 1,
              px: 4,
              borderLeft: '0px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              height: '80px',
            }}
          >
            <Box>
              <Typography
                sx={{
                  fontWeight: 700,
                  fontFamily: 'optima',
                  fontSize: { lg: '24px', md: '24px', sm: '12px', xs: '12px' },
                }}
              >
                Account Information
              </Typography>
              <Typography sx={{ fontSize: { sm: '12px', xs: '10px' } }}>
                Manage your personal details, team members, and login
                credentials.
              </Typography>
            </Box>
            <Link to="/quick-setup">
              <Button variant="contained">Quick Setup</Button>
            </Link>
          </Box>

          <Box sx={{ px: 4, mt: 4 }}>
            <Box
              sx={{
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
              }}
            >
              <Box>
                <Typography sx={{ fontWeight: 500 }}>
                  Account controls
                </Typography>
                <Typography variant="captioin" sx={{ fontSize: '12px' }}>
                  Manage your ReistyOS account details
                </Typography>
              </Box>
              <Button
                variant="outlined"
                sx={{
                  bgcolor: '#1a1a1a',
                  border: '1px solid #dadada',
                  color: '#fff',
                }}
              >
                Edit
              </Button>
            </Box>
            <Box
              sx={{
                bgcolor: 'background.card',
                borderRadius: '8px',
                mt: 3,
                px: 3,
                py: 3,
                boxShadow:
                  'rgba(0, 0, 0, 0.05) 0px 6px 24px 0px, rgba(0, 0, 0, 0.08) 0px 0px 0px 1px',
              }}
            >
              <Box
                sx={{
                  display: 'flex',
                  columnGap: 4,
                  alignItems: 'center',
                  mb: 2,
                }}
              >
                <Typography
                  sx={{ fontWeight: 500, width: '20%', fontSize: '12px' }}
                >
                  Restaurant Admin:
                </Typography>
                <Typography sx={{ fontWeight: 500, fontSize: '12px' }}>
                  {user.first_name?.trim() && user.last_name?.trim()
                    ? `${user.first_name} ${user.last_name.charAt(0)}.`
                    : user.fullname}
                </Typography>
              </Box>
              <Box
                sx={{
                  display: 'flex',
                  columnGap: 4,
                  alignItems: 'center',
                  mb: 2,
                }}
              >
                <Typography
                  sx={{ fontWeight: 500, width: '20%', fontSize: '12px' }}
                >
                  Email Address:
                </Typography>
                <Typography sx={{ fontWeight: 500, fontSize: '12px' }}>{`${
                  user?.email || '--'
                }`}</Typography>
              </Box>
              <Box sx={{ display: 'flex', columnGap: 4, alignItems: 'center' }}>
                <Typography
                  sx={{ fontWeight: 500, width: '20%', fontSize: '12px' }}
                >
                  Subscription Plan:
                </Typography>
                <Box
                  sx={{ display: 'flex', columnGap: 4, alignItems: 'center' }}
                >
                  <Typography sx={{ fontWeight: 500, fontSize: '12px' }}>
                    {user?.roles[0] || 'Free'}
                  </Typography>
                  <Button
                    variant="contained"
                    sx={{ borderRadius: '5px', fontSize: '10px' }}
                  >
                    Change Plan
                  </Button>
                </Box>
              </Box>
            </Box>
            <Box
              sx={{
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                mt: 6,
              }}
            >
              <Box>
                <Typography sx={{ fontWeight: 500 }}>Security</Typography>
                <Typography variant="caption" sx={{ fontSize: '12px' }}>
                  Update password and all security settings
                </Typography>
              </Box>
              <Button
                variant="outlined"
                sx={{
                  bgcolor: '#1a1a1a',
                  border: '1px solid #dadada',
                  color: '#fff',
                }}
              >
                Change
              </Button>
            </Box>
            <Box
              sx={{
                bgcolor: 'background.card',
                borderRadius: '5px',
                mt: 2,
                px: 3,
                py: 3,
                boxShadow:
                  'rgba(0, 0, 0, 0.05) 0px 6px 24px 0px, rgba(0, 0, 0, 0.08) 0px 0px 0px 1px',
              }}
            >
              <Box
                sx={{
                  display: 'flex',
                  columnGap: 4,
                  alignItems: 'center',
                  mb: 2,
                }}
              >
                <Typography sx={{ fontWeight: 500 }}>
                  Change Password
                </Typography>
                {/* <Typography  sx={{color:'#fff', fontWeight:500}}>Michael Boston</Typography> */}
              </Box>
            </Box>

            <TeamMembers handleEdit={handleEdit} />
          </Box>
        </>
      )}
    </>
  );
};

export default Account;
