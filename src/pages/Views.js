import { useContext, useState, useEffect } from "react";
import { Routes, Route, Navigate } from "react-router-dom";
import HomePage from "./HomePage";
import LoginPage from "./Account/LoginPage";
import SignupPage from "./Account/SignupPage";
import PrivateRoutes from "./PrivateRoutes";
import SettingsPage from "./SettingsPage";
import { AccountContext } from "../components/AccountContext";
import LoadingScreen from "../components/LoadingScreen";

const Views = () => {
  const { user } = useContext(AccountContext);
  const [isLoading, setIsLoading] = useState(false);

  useEffect(() => {
    if (user.loggedIn !== null) {
      const timer = setTimeout(() => {
        setIsLoading(false);
      }, 3000); //3000
      return () => clearTimeout(timer);
    }
  }, [user.loggedIn]);

  return isLoading ? (
    <LoadingScreen />
  ) : (
    <Routes>
      <Route
        path="/"
        element={
          user.loggedIn ? <Navigate to="/home" replace={true} /> : <LoginPage />
        }
      ></Route>
      <Route path="/signup" element={<SignupPage />}></Route>
      <Route element={<PrivateRoutes />}>
        <Route path="/home" element={<HomePage />}></Route>
        <Route path="/settings" element={<SettingsPage />}></Route>
      </Route>
      <Route path="*" element={<LoginPage />}></Route>
    </Routes>
  );
};

export default Views;
