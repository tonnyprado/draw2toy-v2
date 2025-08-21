import { Link, useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";

import { signOut } from "firebase/auth";
import { auth } from "../services/firebase";

export default function Navbar() {
  const navigate = useNavigate();
  const [isAuthenticated, setIsAuthenticated] = useState(false);

  useEffect(() => {
    // Revisamos si hay usuario logueado
    const token = localStorage.getItem("token") || localStorage.getItem("adminUser");
    setIsAuthenticated(!!token);
  }, []);

  const handleLogout = async () => {
    await signOut(auth);
    alert("Sesión cerrada!");
    navigate("/login");
};

  return (
    <nav className="bg-purple-600 text-white p-4 flex justify-between items-center shadow-md">
      <Link to="/" className="text-xl font-bold">
        Draw2Toy
      </Link>

      <div className="space-x-4">
        <Link to="/" className="hover:text-gray-200">
          Home
        </Link>

        {!isAuthenticated ? (
          <>
            <Link to="/login" className="hover:text-gray-200">
              Login
            </Link>
            <Link to="/register" className="hover:text-gray-200">
              Register
            </Link>
          </>
        ) : (
          <button
            onClick={handleLogout}
            className="bg-red-500 hover:bg-red-600 px-3 py-1 rounded"
          >
            Logout
          </button>
        )}
      </div>
    </nav>
  );
}