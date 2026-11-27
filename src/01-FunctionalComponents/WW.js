import React from "react";
import { BrowserRouter as Router, Routes, Route, Link } from "react-router-dom";
import "./Vis.css";

function Home() {
  return (
    <div>
      <h1>🏠 Home Section</h1>
      <p>Welcome to the homepage!</p>
    </div>
  );
}

function About() {
  return (
    <div>
      <h1>ℹ️ About Section</h1>
      <p>This is the about section where you describe yourself.</p>
    </div>
  );
}

function Contact() {
  return (
    <div>
      <h1>📞 Contact Section</h1>
      <p>Here’s how people can reach you.</p>
    </div>
  );
}

function WW() {
  return (
    <Router>
      {/* Navbar */}
      <nav style={{ background: "#333", padding: "10px" }}>
        <Link to="/" style={{ margin: "5px", color: "white" }}>Home</Link>
        <Link to="/about" style={{ margin: "5px", color: "white" }}>About</Link>
        <Link to="/contact" style={{ margin: "5px", color: "white" }}>Contact</Link>
      </nav>

      {/* Routes */}
      <div style={{ padding: "20px" }}>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/contact" element={<Contact />} />
        </Routes>
      </div>
    </Router>
  );
}

export default WW;
