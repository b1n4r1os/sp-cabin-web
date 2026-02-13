import CssBaseline from "@mui/material/CssBaseline";
import Home from "./pages/Home";
import RootPage from "./fragments/RootPage";
import SplashScreen from "./pages/SplashScreen";
import { Route, Routes } from "react-router-dom";
import "./App.css";

function App() {
  return (
    <div className="App">
      <CssBaseline />
      <Routes>
        {/* ROOT */}
        {/* ROOT/SPLASHSCREEN */}
        {/* ROOT/HOME */}
        {/* ROOT/HOME/INFO */}
        {/* ROOT/HOME/SIGNUP */}
        <Route path="/" element={<RootPage />}>
          <Route path="/" element={<SplashScreen />}></Route>
          <Route path="/home" element={<Home />}></Route>
        </Route>
      </Routes>
    </div>
  );
}

export default App;
