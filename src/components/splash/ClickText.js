import Typography from "@mui/material/Typography";

const ClickText = (props) => {
  return (
    <Typography
      className="goudsanl"
      color="#e3aa2a"
      fontSize={props.fontSize}
      sx={{ mx: props.mx }}
    >
      {props.text}
    </Typography>
  );
};

export default ClickText;
