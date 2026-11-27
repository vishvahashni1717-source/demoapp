import React from "react";
import { BrowserRouter as Router, Routes, Route, Link } from "react-router-dom";
import "./Vis.css"; // import CSS file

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

function QQ() {
  return (
    <Router>
      {/* Navbar */}
      <nav className="navbar">
        <Link to="/" className="nav-btn">Home</Link>
        <Link to="/about" className="nav-btn">About</Link>
        <Link to="/contact" className="nav-btn">Contact</Link>
      </nav>

      {/* Routes */}z
      <div className="content">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/contact" element={<Contact />} />
        </Routes>
      </div>
    </Router>
  );
}

export default QQ;
