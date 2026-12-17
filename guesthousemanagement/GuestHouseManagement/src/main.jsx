
import React from "react";
import ReactDOM from "react-dom/client";
import App from "./App";
import { GuestHouseProvider } from "./context/GuestHouseContext";
import "./styles/global.css";

ReactDOM.createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <GuestHouseProvider>
      <App />
    </GuestHouseProvider>
  </React.StrictMode>
);
