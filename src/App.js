import "rsuite/styles/index.less";
import UserContext from "../src/components/AccountContext";
import ColorContext from "./components/ThemeContext";
import ToggleColorMode from "./components/ToggleColorMode";
import Views from "./pages/Views";
import { useState } from "react";

function App() {
  const localTheme = localStorage.getItem("localTheme") || "default";
  const [currentTheme, setCurrentTheme] = useState(localTheme);

  return (
    <UserContext>
      <ColorContext
        currentTheme={currentTheme}
        setCurrentTheme={setCurrentTheme}
      >
        <Views />
        <ToggleColorMode />
      </ColorContext>
    </UserContext>
  );
}

export default App;
