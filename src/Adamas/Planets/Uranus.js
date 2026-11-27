import { useEffect } from "react";
import "bootstrap/dist/css/bootstrap.min.css";
import "bootstrap/dist/js/bootstrap.bundle.min.js";
import "./Celestial.css"
export default function Uranus() {
  useEffect(() => {}, []);

  return (
    <>
      <div  className="gggg offcanvas offcanvas-end bg-white wider-canvas"  tabIndex="-1" mt-3 id="Uranusx">
        <div className="offcanvas-header"> 
          <h1 className="title7 offcanvas-title">Uranus</h1>

          <button
            type="button"
            className="btn-close"
            data-bs-dismiss="offcanvas"
            aria-label="Close"
          />
        </div>

        <div className="desbg offcanvas-body">
             <div className="e10011M">
              <p className="urdes">Seventh planet</p>
                <p className="urdes">2.87 billion km away from the sun</p>
                <p className="urdes">50,724 km in Diameter</p>
                <p className="urdes">Average temperature -195°C</p>
                <p className="urdes">29 Moon</p>
                <p className="urdes">Uranus is an ice giant with a blue-green appearance caused by methane in its atmosphere</p>
                <p className="urdes">FUN FACT:</p>
                <p className="urdes">Uranus rotates on its side</p>
      </div>

          
        </div>
      </div>

      <button className=" ourur btn  me-3" type="button" data-bs-toggle="offcanvas" data-bs-target="#Uranusx" aria-controls="Uranusx">
        Uranus
      </button>
    </>
  );
}

