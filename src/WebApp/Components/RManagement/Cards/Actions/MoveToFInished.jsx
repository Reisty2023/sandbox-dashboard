import React from 'react';
import { Box, Modal, Typography, Button } from '@mui/material';
import { IoCheckmarkDoneCircleOutline } from 'react-icons/io5';


const style2 = {
  position: "absolute",
  top: "50%",
  left: "50%",
  transform: "translate(-50%, -50%)",
  width: { lg: 400, md: 400, sm: 400, xs: 350 },
  maxHeight: "70vh",
  overflow: "scroll",
  bgcolor: "#1a1a1a",
  borderRadius: 2,
  boxShadow: 24,
  p: 4,
  boxSizing: "border-box",
};

const MoveToFInished = ({data, open, handleModifyReservation, handleClose}) => {

  return (
<>
      <Modal
        open={open}
        onClose={handleClose}
        aria-labelledby="modal-modal-title"
        aria-describedby="modal-modal-description"
      >
        <Box sx={style2}>
          <Typography
            sx={{ fontSize: "16px", color: "#fff", textAlign: "center" }}
          >
            Move{" "}
            <b style={{ fontSize: "14px" }}>
              {" "}
              {data?.bookingUserDetails?.Name?.split(" ")[0] || "--"}
            </b>{" "}
            to Finished?
          </Typography>
          <Typography
            sx={{ color: "#ccc", fontSize: "12px", textAlign: "center" }}
          >
            This action cannot be reversed.
          </Typography>
          <Box sx={{ display: "grid", placeContent: "center", mt: 2 }}>
            <IoCheckmarkDoneCircleOutline style={{ fontSize: "40px" }} />
          </Box>
          <Box
            sx={{ display: "flex", alignItems: "center", columnGap: 2, mt: 3 }}
          >
            <Button
              variant="outlined"
              onClick={handleClose}
              fullWidth
              sx={{ color: "#fff", borderColor: "#fff" }}
            >
              Not yet
            </Button>
            <Button
              onClick={() => handleModifyReservation("Finished")}
              variant="contained"
              fullWidth
              sx={{}}
            >
              Yes, Move
            </Button>
          </Box>
        </Box>
      </Modal>
</>
  )
}

export default MoveToFInished