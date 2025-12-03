import { Box, CircularProgress, LinearProgress } from '@mui/material';
import React, { useEffect, useState } from 'react';
import { signin_thirdparty } from '../../../service/api';
import awari from '../../../assets/Logo/awari.png';
import { getRestuarants } from '../../../store/restaurantSlice';
import { useNavigate } from 'react-router-dom';
import { useDispatch } from 'react-redux';
import { setUser } from '../../../store/userSlice';

const SigninGuest = () => {
  const [isLoading, setIsLoading] = useState(false);
    const navigate = useNavigate();
    const dispatch = useDispatch();

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const token = params.get('token');

    console.log('Token:', token);

    // You could save it to localStorage, context, etc.
    if (token) {
      localStorage.setItem('authToken', token);
      handlePartLogin(token);
    }
  }, []);
  const handlePartLogin = async (token) => {
    setIsLoading(true);
    await signin_thirdparty(token)
      .then((res) => {
        console.log(res, 'GEIS');
        const user = res?.data?.result[0];
console.log(user,'USERINFO');
        // ✅ Save user info first
        localStorage.setItem('userInfo', JSON.stringify(user));
        localStorage.setItem(
          'has_restaurant',
          JSON.stringify(true),
        );

        // ✅ Set Redux user
        dispatch(setUser(user));
        dispatch(getRestuarants());
       
          navigate('/dashboard');
       
      })
      .catch((err) => {});
  };

  return (
    <div className="w-screen h-screen bg-black flex-col flex justify-center items-center">
      <p
        className="glowing-text"
        style={{ color: '#fff', fontSize: '40px', fontWeight: 200 }}
      >
        R E I S T Y
      </p>

      <LinearProgress sx={{ width: '80px', height: '3px' }} />
      <div className="flex items-center gap-x-4">
        <img src={awari} alt="awari_logo" className="w-40" />
      </div>
    </div>
  );
};

export default SigninGuest;
