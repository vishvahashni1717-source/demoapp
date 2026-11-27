import { useEffect } from "react";
import "bootstrap/dist/css/bootstrap.min.css";
import "bootstrap/dist/js/bootstrap.bundle.min.js";
import "./Celestial.css"
export default function Mars() {
  useEffect(() => {}, []);

  return (
    <>
      <div  className=" gggg offcanvas offcanvas-end bg-white wider-canvas"  tabIndex="-1" mt-3 id="marsx">
        <div className="offcanvas-header"> 
          <h1 className=" title4 offcanvas-title">Mars</h1>

          <button
            type="button"
            className="btn-close"
            data-bs-dismiss="offcanvas"
            aria-label="Close"
          />
        </div>

        <div className=" desbg offcanvas-body">
             <div className="e10011M">
              <p className="mercdes">Fourth planet</p>
                <p className="mardes">227.9 million km away from the sun</p>
                <p className="mardes">6,779 km in Diameter</p>
                <p className="mardes">Average temperature -65°C</p>
                <p className="mardes">2 Moons</p>
                <p className="mardes">Mars is known as the Red Planet because of iron oxide on its surface</p>
                <p className="mardes"> Scientists are investigating whether microbial life could once have existed there</p>
                <p className="FF">FUN FACT:</p>
                <p className="mardes">Mars has the largest volcano in the solar system: Olympus Mons</p>
      </div>

         
        </div>
      </div>

      <button className=" ourmar btn  me-3" type="button" data-bs-toggle="offcanvas" data-bs-target="#marsx" aria-controls="marsx">
        Mars
      </button>
    </>
  );
}

