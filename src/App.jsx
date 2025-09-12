import "./App.css";
import { Box, Button, Typography } from "@mui/material";
import Signup from "./pages/signup";
import Login from "./pages/login";
import { Route, Routes } from "react-router-dom";
import Dashboard from "./pages/dashboard";
import Activate from "./pages/activate";
import ProfilePage from "./pages/profilePage";
import BillingPage from "./pages/billingPage";
import ForgotPassword from "./pages/forgotPassword";
import ResetPassword from "./pages/resetPassword";
import ChangePassword from "./components/changePassword";

function App() {
  return (
    <>
      <Routes>
        <Route path="/signup" element={<Signup />}></Route>
        <Route path="/" element={<Login />}></Route>
        <Route path="/forgot-password" element={<ForgotPassword />}></Route>
        <Route path="/reset-password" element={<ResetPassword />}></Route>
        <Route path="/dashboard" element={<Dashboard />}></Route>
        <Route path="/activate" element={<Activate />}></Route>
        <Route path="/MyProfile" element={<ProfilePage />}></Route>
        <Route path="/billing" element={<BillingPage />}></Route>
        <Route path="/billing/:app_id" element={<BillingPage />}></Route>
        <Route path="/change-password" element={<ChangePassword />}></Route>
      </Routes>
    </>
  );
}
export default App;
