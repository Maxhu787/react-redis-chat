import { useContext } from "react";
import { Routes, Route } from "react-router-dom"
import HomePage from "./HomePage";
import At from "./At";
import ChatPage from "./ChatPage";
import LoginPage from "./Login/LoginPage";
import SignupPage from "./Login/SignupPage";
import PrivateRoutes from "./PrivateRoutes";
import { AccountContext } from "../components/AccountContext" 
import LoadingScreen from "../components/LoadingScreen";

const Views = () => {
  const { user } = useContext(AccountContext);
  
  return user.loggedIn === null ? (
    <LoadingScreen />
  ) : (
    <Routes>
      <Route path="/" exact element={<LoginPage />}></Route>
      <Route path="/at" exact element={<At />}></Route>
      <Route path="/chat" exact element={<ChatPage />}></Route>
      <Route path="/signup" exact element={<SignupPage />}></Route>
      <Route element={<PrivateRoutes />}>
        <Route path="/home" exact element={<HomePage />}></Route>
      </Route>
      <Route path="*" exact element={<LoginPage />}></Route>
    </Routes>
  );
};

export default Views;