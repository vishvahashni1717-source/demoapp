import React, { useState } from "react";
import { BrowserRouter as Router, Routes, Route, Link } from "react-router-dom";
import "./Vis.css";

function Vis() {
  const [show, setShow] = useState(false);
  const [section, setSection] = useState("home");

  return (
    <div>
      <button className="button">Hover me</button>
      <div className="bounce">Bouncy text!</div>
      <span className="wave">👋</span>
      <div className="orbit">🪐</div>
      <div className="toto">
        <p className="wordChange"></p>
        <p className="wordChange1"></p>
        <p className="wordChange2"></p>
      </div>
      <p>
        Normal text <span className="biLetter">A</span> normal again
      </p>
      <img src="https://th.bing.com/th/id/OIP._LU3udPD84qeBiNDr2wSTAHaJ4?w=130&h=150&c=6&r=0&o=7&pid=1.7&rm=3" alt="hgvjhg"></img>

      <div>

        <p style={{ fontFamily: "Courier New", fontSize: "50px" }}>
          This one uses Courier New
        </p>
        <p>yoooooooooooooo</p>
        <p style={{ fontFamily: "cursive", fontSize: "50px" }}>
          This text cursive font
        </p>
        <p style={{ fontFamily: "emoji", fontSize: "50px" }}>
          This text uses emoji font
        </p>
        
        <p style={{ fontFamily: "monospace", fontSize: "50px" }}>
          This text uses Fantasy font
        </p>
        <p style={{ fontFamily: "unset", fontSize: "50px" }}>
          This text uses Revert font
        </p>
        <div className="BB52">
          <p >
            This text uses oxanium font
          </p>
        </div>
        <div className="BB55">
          <p >
            This text uses Pirata font
          </p>
        </div>
        <div className="BB56">
          <p >
            This text uses Michroma font
          </p>
        </div>
        <div className="BB57">
          <p >
            This text uses Unifragturmaguntia font
          </p>
        </div>
        <div className="BB58">
          <p >
            This text uses Nosifier font
          </p>
        </div>
        <div className="BB59">
          <p >
            This text uses Butcherman font
          </p>
        </div>
        <div className="BB60">
          <p >
            This text uses New Rocker font
          </p>
        </div>
        <div className="BB61">
          <p >
            This text uses Eater font
          </p>

        </div>
           <div className="BB62">
          <p >
            This text uses Grenze font
          </p>

        </div>
        <div className="BB63">
          <p >
            This text uses Isometra font
          </p>

        </div>
        <div className="BB64">
          <p >
            This text uses Eater font
          </p>

        </div>
        <div className="BB65">
          <p >
            This text uses Pinyon font
          </p>

        </div>
        <div className="q" >
            <p >
            This text uses courier new font
            </p>
        </div>
         <div className="w" >
            <p >
            This text uses Times new font
            </p>
        </div>
        <div className="e" >
            <p >
            This text uses cambria new font
            </p>
        </div>
        
        <div>
      {/* Navbar */}
      <nav style={{ background: "#333", padding: "10px" }}>
        <button onClick={() => setSection("home")} style={{ margin: "5px" }}>
          Home
        </button>
        <button onClick={() => setSection("about")} style={{ margin: "5px" }}>
          About
        </button>
        <button onClick={() => setSection("contact")} style={{ margin: "5px" }}>
          Contact
        </button>
      </nav>

      {/* Sections */}
      <div style={{ padding: "20px" }}>
        {section === "home" && (
          <div>
            <h1>🏠 Home Section</h1>
            <p>Welcome to the homepage!</p>
          </div>
        )}
        {section === "about" && (
          <div>
            <h1>ℹ️ About Section</h1>
            <p>This is the about section where you describe yourself.</p>
          </div>
        )}
        {section === "contact" && (
          <div>
            <h1>📞 Contact Section</h1>
            <p>Here’s how peple can reach you.</p>
          </div>
        )}
      </div>
    </div>
        
      </div>


    </div>

  );
  
}


export default Vis;
