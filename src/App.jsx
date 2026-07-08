import "./index.css";
import "./App.css";

import { useState } from "react";

import Header from "./components/Header/Header";
import SocialCard from "./components/SocialCard/SocialCard";
import OverView from "./components/OverView/OverView";

function App() {

  const [lightTheme, setLightTheme] = useState(false);

  const toggleTheme = () => {
    setLightTheme((prevTheme) => !prevTheme);
  };

  return (
    <div
      className={lightTheme ? "light" : "dark"}
      style={{
        minHeight: "150vh",
        overflowX: "hidden",
      }}
    >
      <Header toggleTheme={toggleTheme} />

      <SocialCard />

      <OverView />
    </div>
  );
}

export default App;