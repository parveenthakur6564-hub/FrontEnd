import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";

import Login from "./pages/Login.jsx";
import Signup from "./pages/Signup.jsx";
import Header from "./Component/Header.jsx";
import Footer from "./Component/Footer.jsx";
import Homepage from "./pages/Homepage.jsx";  

import { BrowserRouter, Routes, Route } from "react-router-dom";

createRoot(document.getElementById("root")).render(
  <>
    <BrowserRouter>

      {/* <Header /> */}

      <Routes>
        <Route path="/" element={<Homepage />} />
        <Route path="/login" element={<Login />} />
        <Route path="/signup" element={<Signup />} />
      </Routes>

      {/* <Footer /> */}

    </BrowserRouter>
  </>
);
