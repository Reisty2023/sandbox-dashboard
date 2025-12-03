import React from "react";
import Modal from "@material-ui/core/Modal";
import Backdrop from "@material-ui/core/Backdrop";
import { Box, IconButton, Typography } from "@mui/material";
import { makeStyles } from "@material-ui/core/styles";
import { IoMdClose } from "react-icons/io";
import { useSpring, animated } from "@react-spring/web";
import PropTypes from "prop-types";

const Fade = React.forwardRef(function Fade(props, ref) {
  const {
    children,
    in: open,
    onClick,
    onEnter,
    onExited,
    ownerState,
    ...other
  } = props;
  const style = useSpring({
    from: { opacity: 0 },
    to: { opacity: open ? 1 : 0 },
    onStart: () => {
      if (open && onEnter) {
        onEnter(null, true);
      }
    },
    onRest: () => {
      if (!open && onExited) {
        onExited(null, true);
      }
    },
  });

  return (
    // @ts-expect-error https://github.com/pmndrs/react-spring/issues/2341
    <animated.div ref={ref} style={style} {...other}>
      {React.cloneElement(children, { onClick })}
    </animated.div>
  );
});

Fade.propTypes = {
  children: PropTypes.element.isRequired,
  in: PropTypes.bool,
  onClick: PropTypes.any,
  onEnter: PropTypes.func,
  onExited: PropTypes.func,
  ownerState: PropTypes.any,
};

const useStyles = makeStyles((theme) => ({
  modal: {
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
  },
  backdrop: {
    transition: "0.1s all linear",
    backdropFilter: "blur(1px)",
    backgroundColor: "#000000b7",
  },
}));

const CustomModal = ({ open, onClose, children, title, width }) => {
  const style = {
    position: "absolute",
    top: "50%",
    left: "50%",
    transform: "translate(-50%, -50%)",
    width: width,
    boxSizing: "border-box",
   
  };
  const classes = useStyles();

  return (
    <Modal
      aria-labelledby="spring-modal-title"
      aria-describedby="spring-modal-description"
      open={open}
      onClose={onClose}
      className={classes.modal}
      closeAfterTransition
      BackdropComponent={Backdrop}
      slots={{ backdrop: Backdrop }}
      slotProps={{
        backdrop: {
          TransitionComponent: Fade,
        },
      }}
      BackdropProps={{
        className: classes.backdrop,
      }}
    >
      <Fade in={open}>
        <Box sx={style} className="hide_scrollbar">
          <Box
            sx={{
              borderRadius: "5px 5px 0px 0px",
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              bgcolor: "background.card",
              borderBottom: "1px solid #BC172F",
              px: 4,
               height: '58px',
              width: "100%",
              boxSizing: "border-box",
            }}
          >
            <Typography
              sx={{ fontSize: "16px", fontWeight: 700, fontFamily: "optima" }}
            >
              {title}
            </Typography>
            <IconButton onClick={onClose}>
              <IoMdClose style={{ fontSize: "20px" }} />
            </IconButton>
          </Box>
<Box  className="show_scrollbar"   sx={{
          
              bgcolor: 'background.paper',
              boxShadow: 24,
              borderRadius: '0px 0px 8px 8px',
              maxHeight: '80vh',
              overflowY: 'scroll',
              mt: 0.3,
            }}> 

          {children}
</Box>
        </Box>
      </Fade>
    </Modal>
  );
};

export default CustomModal;
