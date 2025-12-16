import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Header from "./components/Header.jsx";
import AboutUs from "./pages/AboutUs";
import OurServices from "./pages/OurServices";
import WorkwithUs from "./pages/WorkwithUs";
import Blog from "./pages/Blog";

function App() {
  return (
    <Router>
      <Header />
      <div className="mt-[100px] p-5">
        <Routes>
          <Route path="/" element={<AboutUs />} />
          <Route path="/about" element={<AboutUs />} />
          <Route path="/services" element={<OurServices />} />
          <Route path="/work" element={<WorkwithUs />} />
          <Route path="/blog" element={<Blog />} />
        </Routes>
      </div>
    </Router>
  );
}

export default App;
