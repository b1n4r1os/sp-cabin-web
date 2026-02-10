import Box from "@mui/material/Box";
import Typography from "@mui/material/Typography";
// import { clickToEnterPT } from "../utils/constants";
import background1 from "../assets/imgs/backgrounds/fundo1_web.jpg";
import camaroteLogo from "../assets/imgs/logos/camarote_logo.png";
import carnavalLogo from "../assets/imgs/logos/carnaval_logo.png";
import staffPromoLogo from "../assets/imgs/logos/staff_promo_logo.png";

const SplashScreen = () => {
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
      <Box sx={{ width: 200 }}>
        <img
          src={staffPromoLogo}
          alt="Staff Promo Logo"
          style={{ width: "100%", height: "100%" }}
        />
      </Box>
      <Box
        sx={{
          width: 400,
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
          }}
        >
          <Typography color="#e3aa2a" fontSize={18}>
            CLICK
          </Typography>
          <Typography color="#e3aa2a" fontSize={14} sx={{ px: 1 }}>
            TO
          </Typography>
          <Typography color="#e3aa2a" fontSize={18}>
            ENTER
          </Typography>
        </Box>
      </Box>
      <Box sx={{ width: 200 }}>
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
