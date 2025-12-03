import { Box, Button, InputLabel, TextField, Typography } from '@mui/material'
import React, { useState } from 'react';
import logo from '../../../assets/Logo/logo-white.svg'

const ChangePassword = () => {
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("")
  return (
    <>
    <Box sx={{backgroundColor:'#000', height:'100vh', display:'grid', placeItems:'center'}}>
    <Box sx={{width:'50%', margin:'auto', display:'flex', flexDirection:'column', justifyContent:'center', alignItems:'center' }}>
<img src={logo}/>
<Box sx={{mt:5}}>
  <Typography sx={{color:'#ccc', fontSize:'20px', fontWeight:700, textAlign:'center'}}>
    Change Password
  </Typography>
  <Typography sx={{fontSize:'12px', color:'#ccc', textAlign:'center', lineHeight:'14px', mt:2}}>Please create a strong and secure password to access  Rapa Noi dashboard registered with . This will ensure that your account remains protected, and you can confidently manage all your activities</Typography>

  <Box sx={{width:'60%', margin:'0 auto',mt:4,}}>
    <InputLabel sx={{color:'#ccc', fontSize:'12px'}}>New Password</InputLabel>
    <TextField
    fullWidth
    margin='dense'
    InputProps={{
      style:{
        borderRadius:'8px',
        fontSize:'12px'
      }
    }}
    />
    <InputLabel sx={{color:'#ccc', fontSize:'12px', mt:3}}>Confirm New Password</InputLabel>
    <TextField
    fullWidth
    margin='dense'
    InputProps={{
      style:{
        borderRadius:'8px',
        fontSize:'12px'
      }
    }}
    />
    <Box sx={{mt:3}} align="right">
      <Button variant='contained' sx={{py:1.5, px:5, borderRadius:'10px'}}>
        Save
      </Button>
    </Box>
  </Box>
</Box>
    </Box>
    </Box>
    </>
  )
}

export default ChangePassword