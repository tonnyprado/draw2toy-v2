// src/main.jsx  (Vite)
import React from "react";
import ReactDOM from "react-dom/client";
import App from "./App";
import "./index.css"; // donde tienes @tailwind base; components; utilities

ReactDOM.createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);
