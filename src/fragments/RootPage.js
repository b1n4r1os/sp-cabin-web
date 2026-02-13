import Box from "@mui/material/Box";
import { Outlet } from "react-router-dom";
import background1 from "../assets/imgs/backgrounds/fundo1_web.jpg";

const RootPage = (props) => {
  return (
    <Box
      sx={{
        width: "100%",
        height: "100vh",
        backgroundImage: `url(${background1})`,
        backgroundRepeat: "no-repeat",
        backgroundSize: "cover",
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-evenly",
        alignItems: "center",
      }}
    >
      {<Outlet />}
    </Box>
  );
};

export default RootPage;
