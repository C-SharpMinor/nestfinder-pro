import { Routes, Route, useLocation } from "react-router";
import "./App.css";


// Admin imports
import AdminLayout from "./layouts/AdminLayout";
import AdminDashboard from "./admin/AdminDashboard";
import AddProperty from "./admin/AddProperty";

// Authentication imports
import Login from "./pages/Login";
import SignUp from "./pages/SignUp";
import ResetPassword from "./pages/ResetPassword";
import ForgotPassword from "./pages/ForgotPassword";

// Public page imports
import Properties from "./pages/Properties";
import PropertyDetails from "./pages/PropertyDetails";
import Home from "./pages/Home";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import { useEffect } from "react";

function App() {
  const location = useLocation();
  const {pathname}= useLocation()

useEffect(()=>{
window.scrollTo({top: 0, left: 0, behavior: "instant"})
}, [pathname])

  const hideLayout =
    [
      "/login",
      "/sign-up",
      "/forgot-password",
      "/reset-password",
    ].includes(location.pathname) ||
    location.pathname === "/admin" ||
    location.pathname.startsWith("/admin/");

  return (
    <>
      {!hideLayout && <Navbar />}

      <Routes>
        {/* Public routes */}
        <Route path="/" element={<Home />} />
        <Route path="/properties" element={<Properties />} />
        <Route path="/properties/:id" element={<PropertyDetails />} />

        {/* Authentication routes */}
        <Route path="/login" element={<Login />} />
        <Route path="/sign-up" element={<SignUp />} />
        <Route path="/reset-password" element={<ResetPassword />} />
        <Route path="/forgot-password" element={<ForgotPassword />} />

        {/* Admin routes */}
        <Route path="/admin" element={<AdminLayout />}>
          <Route index element={<AdminDashboard />} />
          <Route path="add-property" element={<AddProperty />} />
        </Route>
      </Routes>

      {!hideLayout && <Footer />}
    </>
  );
}

export default App;


