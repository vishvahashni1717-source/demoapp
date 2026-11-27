import React from "react";
import { BrowserRouter as Router, Routes, Route, Link } from "react-router-dom";
import "./TVA.css"; 

import Mercury from "./Planets/Mercury.js";
import Venus from "./Planets/Venus.js";
import Earth from "./Planets/Earth.js";
import Mars from "./Planets/Mars.js";
import Jupiter from "./Planets/Jupiter.js";
import Saturn from "./Planets/Saturn.js";
import Uranus from "./Planets/Uranus.js";
import Neptune from "./Planets/Neptune.js";
import Loginform from "./Loginform";
import Anim from "./Animation/Anim";
function Home() {
  return (
    <div className="Homea">

      <hr></hr>
      <Mercury />
      <Venus/>
      <Earth />
      <Mars/>
      <Jupiter/>
      <Saturn/>
      <Uranus/>
      <Neptune/>
      {/* <Anim/> */}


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
function Incursions() {
return(

  <div><Loginform /></div>)
}




export default function Sec2() {
  return (
    <Router>
      {/* Navbar */}
      <nav className="navbar">
        <div className="Homecsss">
          <Link to="/" className="nav-btn " >Home</Link>
        </div>
        <div className="inccsss">
          <Link to="/incursions" className="nav-btn " >Incursions</Link>
        </div>
        <div className="Aboutcss">
          <Link to="/about" className="nav-btn">About</Link>
        </div>
        <Link to="/contact" className="nav-btn">Contact</Link>
        
      </nav>

      {/* Routes */}
      <div className="content">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="incursions" element={<Incursions />} />
          <Route path="/about" element={<About />} />
          <Route path="/contact" element={<Contact />} />
        </Routes>
      </div>
    </Router>
  );
}









