// App.js
import { useEffect } from "react";
import "bootstrap/dist/css/bootstrap.min.css";
import "bootstrap/dist/js/bootstrap.bundle.min.js";
import "./Celestial.css"

export default function Venus() {
  useEffect(() => {}, []);

  return (
    <>
      <div  className=" gggg offcanvas offcanvas-end bg-white wider-canvas"  tabIndex="-1" mt-3 id="anvas1">
        <div className="offcanvas-header"> 
          <h1 className=" title2 offcanvas-title">Venus</h1>

          <button
            type="button"
            className="btn-close"
            data-bs-dismiss="offcanvas"
            aria-label="Close"
          />
        </div>

       <div className=" desbg offcanvas-body">
          <div>
        <p className="vencdes">Second planet</p>
        <p className="vencdes">108.2 million km away from the sun</p>
        <p className="vencdes">12,104 km in Diameter</p>
        <p className="vencdes">Temperature exceeds 464°C</p>
        <p className="vencdes">0 Moons</p>
        <p className="vencdes">Venus is covered by thick clouds of sulfuric acid</p>
        <p className="vencdes"> Its runaway greenhouse effect makes it the hottest planet in our solar system</p>
        <p className="FF">FUN FACT:</p>
        <p className="vencdes">Venus rotates in the opposite direction (clockwise) to most planets</p>

      </div>
          
        </div>
      </div>

      <button className=" ourven btn  me-3" type="button" data-bs-toggle="offcanvas" data-bs-target="#anvas1" aria-controls="anvas1">
         Venus
      </button>
    </>
  );
}

