import Slide from "@mui/material/Slide";

const SlideTransition = ({ children }) => {
  return (
    <Slide direction="up" in mountOnEnter unmountOnExit timeout={700}>
      <div>{children}</div>
    </Slide>
  );
};

export default SlideTransition;
