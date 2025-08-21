import { BrowserRouter, Routes, Route } from "react-router-dom";
import { AuthProvider } from "../context/AuthContext";
import PrivateRoute from "./PrivateRoute";
import AdminRoute from "./AdminRoute";

import Home from "../pages/client/Home.jsx";
import Login from "../pages/client/Login.jsx";
import Register from "../pages/client/Register.jsx";
import SolicitudJuguete from "../pages/client/SolicitudJuguete.jsx";
import Checkout from "../pages/client/Checkout.jsx";
import Pedido from "../pages/client/Pedido.jsx";

import AdminLogin from "../pages/admin/AdminLogin.jsx";
import AdminDashboard from "../pages/admin/AdminDashboard.jsx";

import Navbar from "../components/Navbar.jsx";

export default function AppRouter(){
  return (
    <AuthProvider>
      <BrowserRouter>
        <Navbar />
        <Routes>
          {/* Cliente */}
          <Route path="/" element={<Home />} />
          <Route path="/login" element={<Login />}/>
          <Route path="/register" element={<Register />}/>
          <Route path="/solicitud" element={<PrivateRoute><SolicitudJuguete/></PrivateRoute>} />
          <Route path="/checkout" element={<PrivateRoute><Checkout/></PrivateRoute>} />
          <Route path="/pedido" element={<PrivateRoute><Pedido/></PrivateRoute>} />

          {/* Admin */}
          <Route path="/admin/login" element={<AdminLogin />}/>
          <Route path="/admin/dashboard" element={<AdminRoute><AdminDashboard/></AdminRoute>} />
        </Routes>
      </BrowserRouter>
    </AuthProvider>
  );
}
