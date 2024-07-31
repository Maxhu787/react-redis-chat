import { useContext, useState, useEffect } from "react";
import { Routes, Route } from "react-router-dom"
import HomePage from "./HomePage";
// import ChatPage from "./ChatPage";
import LoginPage from "./Login/LoginPage";
import SignupPage from "./Login/SignupPage";
import PrivateRoutes from "./PrivateRoutes";
import { AccountContext } from "../components/AccountContext" 
import LoadingScreen from "../components/LoadingScreen";

// import Test from "../pages/Test";

const Views = () => {
  const { user } = useContext(AccountContext);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    if (user.loggedIn !== null) {
      const timer = setTimeout(() => {
        setIsLoading(false);
      }, 3000);
      return () => clearTimeout(timer); // Cleanup timer on unmount
    }
  }, [user.loggedIn]);

  return isLoading ? (
    <LoadingScreen />
  ) : (
    <Routes>
      <Route path="/" exact element={<LoginPage />}></Route>
      {/* <Route path="/chat" exact element={<ChatPage />}></Route> */}
      <Route path="/signup" exact element={<SignupPage />}></Route>
      <Route element={<PrivateRoutes />}>
        <Route path="/home" exact element={<HomePage />}></Route>
      </Route>
      <Route path="*" exact element={<LoginPage />}></Route>
    </Routes>
  );
};

export default Views;