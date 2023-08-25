import { BrowserRouter, Routes, Route } from "react-router-dom"
import HomePage from "./pages/HomePage";
import ChatPage from "./pages/ChatPage";
import socketIO from "socket.io-client";
// import "rsuite/dist/rsuite.min.css";
import "rsuite/styles/index.less";

const socket = socketIO.connect("http://localhost:4000")

function App() {
  return (
    <BrowserRouter>
      <div>
        <Routes>
          <Route path="/" exact element={<HomePage socket={socket} />}></Route>
          <Route path="/chat" element={<ChatPage socket={socket} />}></Route>
        </Routes>
      </div>
    </BrowserRouter>
  );
}

export default App;