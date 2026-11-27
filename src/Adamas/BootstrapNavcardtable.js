import React from "react";
import { BrowserRouter as Router, Routes, Route, Link } from "react-router-dom";
import "./TVA.css";
import Allplanets from "./Planets/Allplanets.js";
import Mycr from "./Planets/Mycr.js";
import SS2 from "./Solar System/SS2.js";
import Xeno from "./Aliensy/Xeno.js";
import Tyson from "./Developement/Tyson.js";
function Creation() {
  return (
    <div className="Homea">
        <Mycr/>
     </div>
    );
}
function Aliens() {
  return (
     <div>
        <Xeno/>
    </div>
  );
}
function Tech() {
  return (
    <div>
      <Tyson/>
    </div>
  );
}
function Oursolarsystem() {
  return (
      <div>
            <SS2/>
            <Allplanets/>
      </div>
        )
}
// function Dangers() {
//   return (
//     <div><p>hgvjhvjhgv</p></div>)
// }
// function Udeath() {
//   return (
//     <div><p>Ye not bruv</p></div>)
// }
// function Celestialbodies() {
//   return (
//     <div><p>Ye not</p></div>
//   )
// }
// function Halloffame() {
//   return (
//     <div><p>Yuno ball</p></div>
//   )
// }
function BootstrapNavcardtable() {
  return (
    <Router>
      <nav className="navbar">
        <div className="Homecsss">
          <Link to="/" className="nav-btn " >Creation</Link>
        </div>
        <div className="inccsss">
          <Link to="/oursolarsystem" className="nav-btn " >Our Solar System</Link>
        </div>
        <div className="Aboutcss">
          <Link to="/aliens" className="nav-btn">Aliens</Link>
        </div>
        <Link to="/tech" className="nav-btn">Technology</Link>
      </nav>
      {/* <nav className="navbar2">
        <div className="izqcsss">
          <Link to="/dangers" className="nav-btn " >Dangers</Link>
        </div>
        <div className="izqcsss">
          <Link to="/udeath" className="nav-btn " >Universe Death</Link>
        </div>
        <div className="izqcsss">
          <Link to="/celestialbodies" className="nav-btn " >Celestial Bodies</Link>
        </div>
        <div className="izqcsss">
          <Link to="/halloffame" className="nav-btn " >Hall Of Fame</Link> 
        </div>

      </nav>*/}


      <div className="content">
        <Routes>
          <Route path="/" element={<Creation />} />
          <Route path="oursolarsystem" element={<Oursolarsystem />} />
          <Route path="/aliens" element={<Aliens />} />
          <Route path="/tech" element={<Tech />} />
          {/* <Route path="/dangers" element={<Dangers />} />
          <Route path="/udeath" element={<Udeath />} />
          <Route path="/celestialbodies" element={<Celestialbodies />} />
          <Route path="/halloffame" element={<Halloffame />} /> */}

        </Routes>
      </div>
    </Router>
  );
}
export default BootstrapNavcardtable;