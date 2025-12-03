import { InputLabel, TextField,  } from "@mui/material";



const RsInput = ({
  label,
  borderColor = "#DADADA",
  textColor = "#fff",
  placeholderColor = "#717171",
  labelColor = "#B7B7B7",
  ...rest
}) => {
  return (
    <div>
      {label && (
        <InputLabel
          sx={{
            fontSize: "14px",
            fontWeight: 400,
            mb: 1,
            color: labelColor, // ✅ custom label color
          }}
        >
          {label}
        </InputLabel>
      )}
      <TextField
        {...rest}
        sx={{
          "& .MuiOutlinedInput-root": {
            fontWeight: 500,
            color: textColor, // ✅ input text color
            fontSize: "14px",
            height: "56px",
            "& fieldset": {
              borderColor: borderColor, // ✅ border color
              borderRadius: "10px",
              borderWidth: "1px",
            },
            "&:hover fieldset": {
              borderColor: borderColor,
            },
            "&.Mui-focused fieldset": {
              borderColor: borderColor,
            },
          },
          "& .MuiInputBase-input::placeholder": {
            color: placeholderColor, // ✅ placeholder color
            opacity: 1, // so MUI doesn’t fade it
          },
        }}

      />
    </div>
  );
};

export default RsInput;
