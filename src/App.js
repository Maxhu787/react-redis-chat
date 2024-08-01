// import "rsuite/dist/rsuite.min.css";
import "rsuite/styles/index.less";
import UserContext from "../src/components/AccountContext";
import ToggleColorMode from "./components/ToggleColorMode";
import Views from "./pages/Views";
// import socket from "./socket";

function App() {
  // socket.connect();
  return (
    <UserContext>
      <Views />
      <ToggleColorMode />
    </UserContext>
  );
}

export default App;
