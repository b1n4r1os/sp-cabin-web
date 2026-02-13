import Box from "@mui/material/Box";
import ClickText from "../components/splash/ClickText";
// UNIFICAR
import camaroteLogo from "../assets/imgs/logos/camarote_logo.png";
import carnavalLogo from "../assets/imgs/logos/carnaval_logo.png";
import staffPromoLogo from "../assets/imgs/logos/staff_promo_logo.png";
import {
  clickTextPt,
  clickToTextPt,
  clickToEnterTextPt,
} from "../utils/constants";
import { useNavigate } from "react-router-dom";

const SplashScreen = () => {
  const navigate = useNavigate();

  const navigateToHomePage = () => {
    navigate("/home");
  };

  return (
    <Box
      sx={{
        width: "100%",
        height: "100%",
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-evenly",
        alignItems: "center",
      }}
    >
      <Box sx={{ width: 150 }}>
        <img
          src={staffPromoLogo}
          alt="Staff Promo Logo"
          style={{ width: "100%", height: "100%" }}
        />
      </Box>
      <Box
        sx={{
          width: 320,
          display: "flex",
          flexDirection: "column",
        }}
      >
        <img
          src={camaroteLogo}
          alt="Camarote 2026 Logo"
          style={{ width: "100%", height: "100%" }}
        />
        <Box
          sx={{
            width: "100%",
            display: "flex",
            flexDirection: "row",
            justifyContent: "center",
            alignItems: "baseline",
            mt: 2,
            cursor: "pointer",
            backgroundColor: "transparent",
            border: 0,
          }}
          component={"button"}
          onClick={navigateToHomePage}
        >
          <ClickText text={clickTextPt} fontSize={18} />
          <ClickText text={clickToTextPt} fontSize={14} mx={2} />
          <ClickText text={clickToEnterTextPt} fontSize={18} />
        </Box>
      </Box>
      <Box sx={{ width: 160 }}>
        <img
          src={carnavalLogo}
          alt="Carnaval 2026 Logo"
          style={{ width: "100%", height: "100%" }}
        />
      </Box>
    </Box>
  );
};

export default SplashScreen;
