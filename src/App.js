import React from "react";
import { BrowserRouter, Routes, Route, Link } from "react-router-dom";
import Home from "./pages/Home";
import Collection from "./pages/Collection";
import "./App.css";

function App() {
  return (
    <BrowserRouter>
      {}
      <nav className="navbar">
        <Link to="/" className="nav-link">Home</Link>
        <Link to="/collection" className="nav-link">Collection</Link>
      </nav>

      {}
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/collection" element={<Collection />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
