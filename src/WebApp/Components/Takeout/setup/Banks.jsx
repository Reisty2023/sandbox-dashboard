import {
  Box,
  Button,
  Divider,
  IconButton,
  InputLabel,
  TextField,
  Typography,
} from "@mui/material";
import React, { useEffect, useState } from "react";

const Banks = ({
  isEdit,
  prevData,
  delIcon,
  isLastEntryValidBanks,
  updatePrevBanks,
}) => {
  const [bankInfo, setBankInfo] = useState([
    { bankName: "", accountNo: "", accountName: "" },
  ]);

  const mappedAccounts = prevData?.PaymentAccounts.map((acc) => ({
    takeoutAccountId:acc.Id,
    bankName: acc.BankName,
    accountNo: acc.AccountNo,
    accountName: acc.AccountName,
  }));

  useEffect(() => {
    if (prevData) {
      setBankInfo(mappedAccounts);
    }
  }, [prevData]);

  useEffect(() => {
    updatePrevBanks(bankInfo);
  }, [bankInfo]);

  const handleAddMoreBanks = () => {
    setBankInfo([
      ...bankInfo,
      { bankName: "", accountNo: "", accountName: "" },
    ]);
  };

  const handleChangeBanks = (index, field, value) => {
    const updated = [...bankInfo];
    updated[index][field] = value;
    setBankInfo(updated);
  };

  const handleRemoveBanks = (index) => {
    const updated = [...bankInfo];
    updated.splice(index, 1);
    setBankInfo(updated);
  };
  return (
    <>
      <Box sx={{ mt: 4 }}>
        <Typography sx={{ fontSize: "16px", fontWeight: 600 }}>
          Set up your bank account
        </Typography>
        <Typography sx={{ color: "#ccc", fontSize: "14px", fontWeight: 200 }}>
          Set up the bank account that you’d like to receive payments into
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
          <Typography sx={{ width: "15%" }}>Bank Details</Typography>
          <Box sx={{ flex: 1 }}>
            <Box></Box>
            {bankInfo.map((info, index) => (
              <>
                <Box
                  sx={{ display: "flex", alignItems: "center", columnGap: 4 }}
                >
                  <Box sx={{ width: "48%" }}>
                    <InputLabel sx={{ color: "#ccc" }}>Name of Bank</InputLabel>
                    <TextField
                      fullWidth
                      margin="dense"
                      value={info.bankName}
                      onChange={(e) =>
                        handleChangeBanks(index, "bankName", e.target.value)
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
                    <InputLabel sx={{ color: "#ccc" }}>
                      Account Number
                    </InputLabel>
                    <TextField
                      fullWidth
                      margin="dense"
                      type="number"
                      value={info.accountNo}
                      onChange={(e) =>
                        handleChangeBanks(index, "accountNo", e.target.value)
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
                  <IconButton
                    onClick={() => handleRemoveBanks(index)}
                    sx={{ display: index === 0 && "none" }}
                  >
                    <img src={delIcon} />
                  </IconButton>
                </Box>
                <Box sx={{ mt: 2, width: "100%", mb: 2 }}>
                  <InputLabel sx={{ color: "#ccc" }}>Account Name</InputLabel>
                  <TextField
                    margin="dense"
                    fullWidth
                    value={info.accountName}
                    onChange={(e) =>
                      handleChangeBanks(index, "accountName", e.target.value)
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
                <Divider sx={{ mb: 2 }} />
              </>
            ))}

            <Button
              onClick={handleAddMoreBanks}
              disabled={!isLastEntryValidBanks()}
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
{/* 
      {isEdit && (
        <Box align="right" sx={{ mt: 2, width: { md: "70%", xs: "100%" } }}>
          <Button
            startIcon={
              JSON.stringify(mappedAccounts) !== JSON.stringify(bankInfo) && (
                <span class="loader"></span>
              )
            }
            disabled={
              JSON.stringify(mappedAccounts) === JSON.stringify(bankInfo)
            }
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

export default Banks;
