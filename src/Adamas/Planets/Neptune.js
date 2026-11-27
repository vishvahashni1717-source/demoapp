import { useEffect } from "react";
import "bootstrap/dist/css/bootstrap.min.css";
import "bootstrap/dist/js/bootstrap.bundle.min.js";
import "./Celestial.css"
export default function Neptune() {
  useEffect(() => {}, []);

  return (
    <>
      <div  className="gggg offcanvas offcanvas-end bg-white wider-canvas"  tabIndex="-1" mt-3 id="neptunex">
        <div className="offcanvas-header"> 
          <h1 className="title8 offcanvas-title">Neptune</h1>

          <button
            type="button"
            className="btn-close"
            data-bs-dismiss="offcanvas"
            aria-label="Close"
          />
        </div>

        <div className="desbg offcanvas-body">
             <div className="e10011M">
                 <p className="nepdes">Eigth planet</p>
                <p className="nepdes">4.5 Billion km away from the sun</p>
                <p className="nepdes">49,224 km in Diameter</p>
                <p className="nepdes">Average temperature -200°C</p>
                <p className="nepdes">16 Moon</p>
                <p className="nepdes">Neptune is the farthest recognized planet from the Sun</p>
                <p className="nepdes"> It is a cold, dark ice giant with incredibly powerful winds</p>
                <p className="FF">FUN FACT:</p>
                <p className="nepdes">Neptune has winds that can exceed 2,000 km/h</p>
      </div>

          
        </div>
      </div>

      <button className="ournep btn  me-3" type="button" data-bs-toggle="offcanvas" data-bs-target="#neptunex" aria-controls="neptunex">
        Neptune
      </button>
    </>
  );
}

