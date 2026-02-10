import Box from "@mui/material/Box";
import Typography from "@mui/material/Typography";
import { yellowTextColorCode } from "../../utils/constants";

const MainInfo = (props) => {
  return (
    <Box
      sx={{
        flexGrow: 1,
        display: "flex",
        flexDirection: "column",
        justifyContent: "center",
        justifyItems: "center",
      }}
    >
      <Box
        display={"flex"}
        justifyContent={"center"}
        alignItems={"center"}
        gap={1}
      >
        <img src={props.img} alt={props.alt} width={24} height={24} />
        <Typography
          fontSize={24}
          color={yellowTextColorCode}
          textAlign={"center"}
          sx={{ textTransform: "uppercase" }}
        >
          {props.text1}
        </Typography>
      </Box>
      <Box sx={{ flexGrow: 1, justifyItems: "center" }}>
        <Typography
          fontSize={18}
          textAlign={"center"}
          sx={{ color: "white", textTransform: "uppercase" }}
        >
          {props.text2}
        </Typography>
      </Box>
    </Box>
  );
};

export default MainInfo;
