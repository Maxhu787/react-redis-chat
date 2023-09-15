// import { useEffect } from 'react'
import { BrowserRouter, Routes, Route } from "react-router-dom"
import HomePage from "./pages/HomePage";
import ChatPage from "./pages/ChatPage";
import LoginPage from "./pages/Login/LoginPage";
import SignupPage from "./pages/Login/SignupPage";
import socketIO from "socket.io-client";
// import "rsuite/dist/rsuite.min.css";
import "rsuite/styles/index.less";
import { ColorModeScript } from "@chakra-ui/color-mode"
import { ChakraProvider } from "@chakra-ui/react"
import theme from "./theme"
const socket = socketIO.connect("http://localhost:4000")

function App() {
  return (
    <ChakraProvider theme={theme}>
      <ColorModeScript initialColorMode={theme.config.initialColorMode}/>
      <BrowserRouter>
          <Routes>
            <Route path="/" exact element={<HomePage socket={socket} />}></Route>
            <Route path="/chat" exact element={<ChatPage socket={socket} />}></Route>
            <Route path="/login" exact element={<LoginPage socket={socket} />}></Route>
            <Route path="/signup" exact element={<SignupPage socket={socket} />}></Route>
          </Routes>
      </BrowserRouter>
    </ChakraProvider>
  );
}

export default App;