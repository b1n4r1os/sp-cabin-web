import Box from "@mui/material/Box";
import MainInfo from "../components/common/MainInfo";
import Topbar from "../components/common/Topbar";
import {
  firstDayText,
  firstDayScheduleText,
  secondDayText,
  secondDayScheduleText,
  streetInfoText,
  locationInfoText,
} from "../utils/constants";
import background1 from "../assets/imgs/backgrounds/fundo1_web.jpg";
import schedule from "../assets/imgs/customIcons/date_time_icon.png";
import location from "../assets/imgs/customIcons/location_icon.png";

// Paralax Effect to show all info
// Topbar FIXED
// GRID for components
const Home = () => {
  const mainInfoData = [
    {
      id: 1,
      img: schedule,
      alt: "",
      text1: firstDayText,
      text2: firstDayScheduleText,
    },
    {
      id: 2,
      img: schedule,
      alt: "",
      text1: secondDayText,
      text2: secondDayScheduleText,
    },
    {
      id: 3,
      img: location,
      alt: "",
      text1: streetInfoText,
      text2: locationInfoText,
    },
  ];

  return (
    <Box
      flexGrow={1}
      sx={{
        width: "100%",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        // backgroundColor: "rgba(255,255,255,0.4)",
      }}
    >
      <Topbar />
      {mainInfoData.map((item) => (
        <MainInfo
          key={item.id}
          img={item.img}
          alt={item.alt}
          text1={item.text1}
          text2={item.text2}
        />
      ))}
    </Box>
  );
};

export default Home;
