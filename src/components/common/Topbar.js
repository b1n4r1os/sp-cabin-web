import AppBar from "@mui/material/AppBar";
import Box from "@mui/material/Box";
import IconButton from "@mui/material/IconButton";
import Toolbar from "@mui/material/Toolbar";
import Typography from "@mui/material/Typography";
import HomePageSlideTransition from "../home/HomePageSlideTransition";
import * as Icons from "../../assets/icons/icons";
import camaroteLogo from "../../assets/imgs/logos/camarote_logo.png";

const Topbar = () => {
  return (
    <Box sx={{ flexGrow: 1, width: "95%", mt: 2, borderRadius: 10 }}>
      <HomePageSlideTransition>
        <AppBar
          position="static"
          sx={{
            borderLeft: 1,
            borderTop: 1,
            borderBottom: 1,
            borderRadius: 10,
            backgroundColor: "black",
            mt: 1,
          }}
        >
          <Toolbar>
            <Box sx={{ width: 180, ml: 4 }}>
              <img
                src={camaroteLogo}
                alt="Staff Promo Logo"
                style={{ width: "100%", height: "100%" }}
              />
            </Box>
            <Box sx={{ flexGrow: 1 }}></Box>
            <Box display={"flex"} gap={2} px={2}>
              <Typography>Informação</Typography>
              <Typography>Registo</Typography>
            </Box>
            <Box sx={{ borderLeft: 2, borderColor: "white", pl: 1 }}>
              <IconButton>{Icons.AccountIcon}</IconButton>
            </Box>
          </Toolbar>
        </AppBar>
      </HomePageSlideTransition>
    </Box>
  );
};

export default Topbar;
