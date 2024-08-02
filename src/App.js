import "rsuite/styles/index.less";
import UserContext from "../src/components/AccountContext";
import ColorContext from "./components/ThemeContext";
import ToggleColorMode from "./components/ToggleColorMode";
import Views from "./pages/Views";

function App() {
  return (
    <UserContext>
      <ColorContext>
        <Views />
        <ToggleColorMode />
      </ColorContext>
    </UserContext>
  );
}

export default App;
