import { Box, Button, IconButton, InputAdornment, InputLabel, TextField, Typography } from '@mui/material'
import React, { useEffect, useState } from 'react'

const Taxes = ({prevData, isEdit, delIcon, isLastEntryValidTaxes, updatePrevTaxes}) => {

  const [taxes, setTaxes] = useState([{ name: "", percentage: "" }]);

  const mappedTaxes = prevData?.Taxes?.map((acc) => ({
    takeoutTaxId:acc.Id,
    name: acc.Name,
    percentage: acc.Percentage,
  }));

  useEffect(()=>{
    if(prevData){
      setTaxes(mappedTaxes)
      console.log(mappedTaxes, taxes)
    }
  }, [prevData])

  useEffect(()=>{
    updatePrevTaxes(taxes)
  }, [taxes])

  const handleAddMoreTaxes = () => {
    setTaxes([...taxes, { name: "", percentage: 0 }]);
  };

  const handleChangeTaxes = (index, field, value) => {
    const updated = [...taxes];
    updated[index][field] = value;
    setTaxes(updated);
  };

  const handleRemoveTaxes = (index) => {
    const updated = [...taxes];
    updated.splice(index, 1);
    setTaxes(updated);
  };


  return (
    <>

<Box sx={{ mt: 4 }}>
          <Typography sx={{ fontSize: "16px", fontWeight: 600 }}>
            Set up your taxes
          </Typography>
          <Typography sx={{ color: "#ccc", fontSize: "14px", fontWeight: 200 }}>
            Tell guestsabout your taxes
          </Typography>

          <Box
            sx={{
              mt: 3,
              bgcolor: "#1a1a1a",
              width: { md: "70%", xs: "100%" },
              borderRadius: 3,
              p: 3,
              boxSizing: "border-box",
              display: "flex",
              alignItems: "center",
              columnGap: 4,
            }}
          >
            <Typography sx={{ width: "10%" }}>Tax</Typography>
            <Box sx={{ flex: 1 }}>
              <Box></Box>
              {taxes?.map((item, index) => (
                <Box
                  key={index}
                  sx={{
                    display: "flex",
                    alignItems: "center",
                    columnGap: 4,
                    mb: 1,
                  }}
                >
                  <Box sx={{ width: "50%" }}>
                    <InputLabel sx={{ color: "#ccc" }}>Name of Tax</InputLabel>
                    <TextField
                      fullWidth
                      margin="dense"
                      value={item.name}
                      onChange={(e) =>
                        handleChangeTaxes(index, "name", e.target.value)
                      }
                      InputProps={{
                        style: {
                          borderRadius: "8px",
                          background: "#333333",
                          border: "1px solid #fff",
                        },
                      }}
                    />
                  </Box>
                  <Box sx={{ width: "50%" }}>
                    <InputLabel sx={{ color: "#ccc" }}>Percentage</InputLabel>
                    <TextField
                      fullWidth
                      margin="dense"
                      type="number"
                      value={item.percentage}
                      onChange={(e) =>
                        handleChangeTaxes(index, "percentage", e.target.value)
                      }
                      InputProps={{
                        endAdornment: (
                          <InputAdornment position="end">%</InputAdornment>
                        ),
                        style: {
                          borderRadius: "8px",
                          background: "#333333",
                          border: "1px solid #fff",
                        },
                      }}
                    />
                  </Box>
                  <IconButton
                    onClick={() => handleRemoveTaxes(index)}
                    sx={{ display: index === 0 && "none" }}
                  >
                    <img src={delIcon} />
                  </IconButton>
                </Box>
              ))}

              <Button
                onClick={handleAddMoreTaxes}
                disabled={!isLastEntryValidTaxes()}
                variant="contained"
                sx={{
                  mt: 2,
                  height: "45px",
                  borderRadius: "8px",
                  width: "130px",
                }}
              >
                {" "}
                Add Another
              </Button>
            </Box>
          </Box>
        </Box>

        {/* {isEdit && (
          <Box align="right" sx={{ mt: 2, width: { md: "70%", xs: "100%" } }}>
            <Button
              startIcon={
                JSON.stringify(mappedTaxes) !== JSON.stringify(taxes) && (
                  <span class="loader"></span>
                )
              }
              disabled={JSON.stringify(mappedTaxes) === JSON.stringify(taxes)}
              variant="contained"
              sx={{ height: "50px", borderRadius: "8px" }}
            >
              Save Changes
            </Button>
          </Box>
        )} */}

    </>
  )
}

export default Taxes