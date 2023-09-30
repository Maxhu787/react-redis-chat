import { useContext } from "react";
import { Routes, Route } from "react-router-dom"
import HomePage from "./HomePage";
import ChatPage from "./ChatPage";
import LoginPage from "./Login/LoginPage";
import SignupPage from "./Login/SignupPage";
import PrivateRoutes from "./PrivateRoutes";
import { io } from "socket.io-client";
import { Text } from "@chakra-ui/layout";
import { AccountContext } from "../components/AccountContext" 

const socket = io("http://localhost:4000", {
  withCredentials: true,
})

const Views = () => {
  const { user } = useContext(AccountContext);
  return user.loggedIn === null ? (
    <Text>Loading...</Text>
  ) : (
    <Routes>
      <Route path="/" exact element={<LoginPage socket={socket} />}></Route>
      <Route path="/chat" exact element={<ChatPage socket={socket} />}></Route>
      <Route path="/signup" exact element={<SignupPage socket={socket} />}></Route>
      <Route element={<PrivateRoutes />}>
        <Route path="/home" exact element={<HomePage socket={socket} />}></Route>
      </Route>
      <Route path="*" exact element={<LoginPage socket={socket} />}></Route>
    </Routes>
  );
};

export default Views;