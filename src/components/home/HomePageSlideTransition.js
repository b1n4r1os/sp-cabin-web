import Fade from "@mui/material/Fade";

const HomePageSlideTransition = ({ children }) => {
  return (
    <Fade in timeout={700}>
      <div>{children}</div>
    </Fade>
  );
};

export default HomePageSlideTransition;
