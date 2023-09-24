// import "rsuite/dist/rsuite.min.css";
import "rsuite/styles/index.less";
import UserContext from "../src/components/AccountContext";
import Views from "./pages/Views";

function App() {
  return (
    <UserContext>
      <Views /> 
    </UserContext>
  );
}

export default App;