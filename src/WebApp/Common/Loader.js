import React from "react";
import {
  Modal,
  Box,
  LinearProgress,

} from "@mui/material";

const style = {
  width: "100%",
    border: "none",
  position:'absolute',
  mt:8.5
};


const Loader = () => {
  const [open, _] = React.useState(true);
  return (

      <Modal
        open={open}
        aria-labelledby="modal-modal-title"
        aria-describedby="modal-modal-description"
      >
        <Box sx={style}>
          <LinearProgress  sx={{height:1.5}}/>
        </Box>
      </Modal>

  );
};

export default Loader;
