// src/App.jsx
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";

// Context de auth (debes tenerlo ya creado)
import { AuthProvider } from "./context/AuthContext";

// Guard para rutas de usuario logueado
import PrivateRoute from "./routes/PrivateRoute";

// (Si usas guard para admin con localStorage mock)
import AdminRoute from "./routes/AdminRoute";

// Layout
import Navbar from "./components/Navbar";

// Páginas CLIENTE (ajusta imports a tus rutas reales)
//import Home from "./pages/client/Home";                // o "./pages/Home"
import Login from "./pages/client/Login";              // tu Login (Firebase)
import Register from "./pages/client/Register";        // tu Register (Firebase)
import SolicitudJuguete from "./pages/client/SolicitudJuguete";
import Checkout from "./pages/client/Checkout";
import Pedido from "./pages/client/Pedido";

// Páginas ADMIN
import AdminLogin from "./pages/admin/AdminLogin";
import AdminDashboard from "./pages/admin/AdminDashboard";

export default function App() {
  //return <div style={{padding: 24}}> ESTA MONTADO </div>;
  
  return (
    <AuthProvider>
      <Router>
        <Navbar />

        <Routes>
          {/* Público */}
          <Route path="/" element={<Home />} />
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />

          {/* Cliente (protegidas con sesión Firebase) */}
          <Route path="/solicitud" element={
              <PrivateRoute>
                <SolicitudJuguete />
              </PrivateRoute>
            }/>
          <Route path="/checkout" element={
              <PrivateRoute>
                <Checkout />
              </PrivateRoute>
            }/>
          <Route path="/pedido" element={
              <PrivateRoute>
                <Pedido />
              </PrivateRoute>
            }/>

          {/* Admin (protegida por mock de admin) */}
          <Route path="/admin/login" element={<AdminLogin />} />
          <Route path="/admin/dashboard" element={
              <AdminRoute>
                <AdminDashboard />
              </AdminRoute>
            }/>

          {/* 404 opcional */}
          {/* <Route path="*" element={<div className="p-6">Página no encontrada</div>} /> */}
        </Routes>
      </Router>
    </AuthProvider>
  );
}
