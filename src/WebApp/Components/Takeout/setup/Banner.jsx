import { Box, Button, LinearProgress, Typography } from '@mui/material';

import React, { useEffect, useRef, useState } from 'react';
import { CiImageOn } from 'react-icons/ci';
import { getImageUrl } from '../../../../service/api';

const Banner = ({ isEdit, handleAlert, prevData, updateImageUrl }) => {
  const fileInputRef = useRef(null);

  const [selectedImage, setSelectedImage] = useState(null);

  const [imageUrl, setImageUrl] = useState(null);

  const handleButtonClick = () => {
    fileInputRef.current?.click(); // Trigger input
  };

  useEffect(() => {
    if (prevData) {
      setImageUrl(prevData?.Image?.Url);
    }
  }, [prevData]);

  useEffect(() => {
    updateImageUrl(imageUrl);
  }, [imageUrl]);

  const handleImageChange = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;

    setSelectedImage(file);
    setImageUrl(URL.createObjectURL(file));
  };

  const [imageLoader, setImageLoader] = useState(false);
  const [progress, setProgress] = useState(0);

  const handleGenerateImageUrl = async () => {
    setProgress(0);
    setImageLoader(true);
    await getImageUrl(selectedImage, (percent) => {
      setProgress(percent);
    })
      .then((res) => {
        console.log(res);

        if (res?.data?.status) {
          setImageUrl(res?.data?.result);
          handleAlert('success', `Image Uploaded successfully`);
        } else {
          handleAlert('error', `${res?.data?.error_message}`);
        }
      })
      .catch((err) => {})
      .finally(() => {
        setImageLoader(false);
      });
  };

  useEffect(() => {
    if (selectedImage) {
      handleGenerateImageUrl();
    }
  }, [selectedImage]);

  return (
    <>
      <Box sx={{ mt: 4 }}>
        <Typography sx={{ fontSize: '16px', fontWeight: 600 }}>
          Set up your header image
        </Typography>
        <Typography sx={{ color: '#ccc', fontSize: '14px', fontWeight: 200 }}>
          Upload the image you want your customers to see on your widget
        </Typography>

        <Box
          sx={{
            mt: 3,
            bgcolor: '#1a1a1a',
            width: { md: '70%', xs: '100%' },
            borderRadius: 3,
            p: 3,
            boxSizing: 'border-box',
            display: 'flex',
            alignItems: 'center',
            columnGap: 4,
          }}
        >
          <Typography sx={{ width: '10%' }}>Image</Typography>
          <Box sx={{ flex: 1 }}>
            <Box
              sx={{
                display: 'flex',
                alignItems: 'center',
                columnGap: 4,
                flex: 1,
                border: '1px dashed #fff',
                height: '300px',
                bgcolor: '#333',
                borderRadius: '8px',
                flexDirection: 'column',
                justifyContent: 'center',
                backgroundImage: `linear-gradient(to bottom, rgba(0,0,0,0.7), rgba(0,0,0,0.7)), url(${imageUrl})`,
                backgroundPosition: 'center',

                backgroundSize: 'cover',
              }}
            >
              {imageLoader ? (
                <>
                  <Box sx={{ width: '50%' }} align="center">
                    <LinearProgress
                      variant="buffer"
                      value={progress}
                      valueBuffer={progress + 5}
                    />
                    <Typography sx={{ color: '#ffff' }}>
                      {`${progress}%`}
                    </Typography>
                  </Box>
                </>
              ) : (
                <>
                  <CiImageOn style={{ fontSize: '30px' }} />
                  <Typography sx={{ mt: 1, fontSize: '12px' }}>
                    Drag or drop your image here
                  </Typography>{' '}
                  <Button
                    onClick={handleButtonClick}
                    variant="contained"
                    sx={{
                      mt: 1,
                      height: '45px',
                      borderRadius: '8px',
                      width: '130px',
                    }}
                  >
                    {' '}
                    Browse File
                  </Button>
                </>
              )}
              <input
                type="file"
                ref={fileInputRef}
                style={{ display: 'none' }}
                accept="image/*"
                multiple
                onChange={handleImageChange}
              />
            </Box>
          </Box>
        </Box>
      </Box>
      {/* {isEdit && (
        <Box align="right" sx={{ mt: 2, width: { md: "70%", xs: "100%" } }}>
          <Button
            startIcon={
              imageUrl !== prevData?.Image?.Url && <span class="loader"></span>
            }
            disabled={imageUrl === prevData?.Image?.Url}
            variant="contained"
            sx={{ height: "50px", borderRadius: "8px" }}
          >
            Save Changes
          </Button>
        </Box>
      )} */}
    </>
  );
};

export default Banner;
