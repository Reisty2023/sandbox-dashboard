import React, { useEffect, useState } from 'react';
import { BsFillHexagonFill, BsHexagon } from 'react-icons/bs';
import { Box, Typography, Divider, Tooltip } from '@mui/material';
import { getPoints } from '../../../service/api';

const PointList = ({ point_list }) => {
  const [isLoading, setIsLoading] = useState(false);

  return (
    <>
      {!point_list || point_list?.length === 0 ? (
        <></>
      ) : (
        <>
          <Box
            sx={{
              display: 'flex',
              alignItems: 'center',
              columnGap: 2,
              justifyContent: 'space-evenly',
            }}
          >
            {point_list?.slice(0, 5)?.map((point, index) => (
              <Box key={index} display="flex" alignItems="center">
                <Box
                  sx={{
                    display: 'flex',
                    alignItems: 'center',
                    flexDirection: 'column',
                  }}
                >
                  <Hexagon name={point?.Name} key={index} />

                  <Box sx={{ flex: 1 }}>
                    <Typography
                      sx={{
                        textAlign: 'center',
                        color: '#ccc',
                        fontSize: '14px',
                        fontFamily: 'optima',
                      }}
                    >
                      {`${point?.Value}`}
                    </Typography>
                    <Typography
                      sx={{
                        textAlign: 'center',
                        color: '#ccc',
                        fontSize: '10px',
                      }}
                    >
                      Points Away
                    </Typography>
                    <Typography
                      sx={{
                        textAlign: 'center',
                        color: '#ccc',
                        fontSize: '12px',
                      }}
                    >
                      {` (${point?.CustomersCount} customers)`}
                    </Typography>
                  </Box>
                </Box>
              </Box>
            ))}
          </Box>
        </>
      )}
    </>
  );
};

export default PointList;

export const Hexagon = ({ name }) => {
  return (
    <Tooltip
      title={<Typography sx={{ fontSize: '10px' }}>{name}</Typography>}
      placement="top"
      arrow
    >
      <Box sx={{ width: '55px' }}>
        <Typography
          sx={{ position: 'relative', top: 37, zIndex: 1000, left: 18 }}
        >
          {`${name?.charAt(0)}${name?.charAt(1).toUpperCase()}`}
        </Typography>
        <BsHexagon style={{ fontSize: '55px', color: 'rgb(120, 16, 32)' }} />
        <BsFillHexagonFill
          style={{
            fontSize: '40px',
            marginLeft: '-47px',
            position: 'relative',
            top: '-8px',
            color: '#BC172F',
          }}
        />
      </Box>
    </Tooltip>
  );
};
