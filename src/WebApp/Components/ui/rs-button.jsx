import {
  Button,
} from "@mui/material";




const ps= {
  //Primary
  bgcolor: "#BC172F",
  color: "#FFFFFF",
  fontWeight: 500,
  fontSize: "14px",
  borderRadius: "8px",
  height: "50px",
  minWidth: "164px",
  "&:disabled": {
    bgcolor: "#9E132780",
    color: "#ffffffb7",
    cursor: "not-allowed",
  },
  "&:hover": {
    bgcolor: "#9E1327",
    border: "1px solid #BC172F",
  },
};
const ss = {
  //Secondary
  bgcolor: "#FFFFFF",
//   border: "1px solid #1F271B",
  color: "#BC172F",
  fontWeight: 500,
  fontSize: "16px",
  borderRadius: "8px",
  height: "50px",
  minWidth: "164px",
    "&:disabled": {
    bgcolor: "#B3B3B3",
    color: "#9E1327b7",
    cursor: "not-allowed",
  },
  "&:hover": {
    bgcolor: "#ffffffb7",
    border: "1px solid #BC172F",
  },
};
const vs = {
  // link
  bgcolor: "transparent",
  fontWeight: 500,
  fontSize: "16px",
  textDecoration: "underline",
  color: "#BC172F",
  ml: -1,
  width: "fit-content",
};
const fs = {
  //fade
  bgcolor: "#ECF0E9",
  color: "#33412D",
  fontWeight: 500,
  fontSize: "16px",
  borderRadius: "8px",
  minHeight: "50px",
  minWidth: "164px",
};
const os = {
  //outlined
  bgcolor: "transparent",
  border: "1px solid #051F10",
  fontWeight: 500,
  color: "#1F271B",
  fontSize: "16px",
  borderRadius: "8px",
  height: "50px",
  minWidth: "164px",
};
const cs = {
  //cart
  bgcolor: "transparent",
  border: "1px solid #051F10",
  fontWeight: 600,
  color: "#1F271B",
  fontSize: "13px",
  borderRadius: "50px",
  height: "32px",
  minWidth: "110px",
};
const RsButton = ({
  title,
  children,
  variant,
  sx,
  ...rest
}) => {
  const variant_style =
    variant === "primary"
      ? ps
      : variant === "secondary"
      ? ss
      : variant === "link"
      ? vs
      : variant === "fade"
      ? fs
      : variant === "cart"
      ? cs
      : os;
  return (
    <>
      <Button className="button" sx={{ ...variant_style, ...sx }} {...rest}>
        {children || title}
      </Button>
    </>
  );
};

export default RsButton;
