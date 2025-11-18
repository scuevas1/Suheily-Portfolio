import React from "react";
import ReactDOM from "react-dom/client";
import { BrowserRouter, Routes, Route } from "react-router-dom";

import App from "./App.jsx";
import Home from "./pages/index.jsx";
import Resume from "./pages/resume.jsx";
import Travel from "./pages/travel.jsx";
import Contact from "./pages/contact.jsx";

ReactDOM.createRoot(document.getElementById("root")).render(
  <BrowserRouter>
    <App>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/resume" element={<Resume />} />
        <Route path="/travel" element={<Travel />} />
        <Route path="/contact" element={<Contact />} />
      </Routes>
    </App>
  </BrowserRouter>
);
