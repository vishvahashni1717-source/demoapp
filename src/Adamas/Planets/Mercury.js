import { useEffect } from "react";
import "bootstrap/dist/css/bootstrap.min.css";
import "bootstrap/dist/js/bootstrap.bundle.min.js";
import "./Celestial.css"
import Anim from "../Animation/Anim";
export default function Mercury() {
  useEffect(() => {}, []);

  return (
    <>
      <div  className=" gggg  offcanvas offcanvas-end   wider-canvas"  tabIndex="-1"  id="demo">
        <div className="offcanvas-header"> 

              <h1 className=" title1 offcanvas-title primary">Mercury</h1> 

          <button
          
            type="button"
            className=" close btn-close"
            data-bs-dismiss="offcanvas"
            aria-label="Close"
          />
        </div>

        <div className=" desbg offcanvas-body">
          <div>
            <p className="mercdes">Closest Planet to the Sun</p>
            <p className="mercdes">57.9 million km away from the sun</p>
            <p className="mercdes">4,879 km in Diameter</p>
            <p className="mercdes">Average temperature  167°C</p>
            <p className="mercdes">0 Moons</p>
            <p className="mercdes">Mercury is the smallest planet in our solar system and the closest to the Sun</p>
            <p className="mercdes"> It has an extremely thin atmosphere and a heavily cratered surface</p>
            <p className="FF">FUN FACT:</p>
            <p className="mercdes">A year on Mercury lasts just 88 Earth days</p>

      </div>
          
         
        </div>
      </div>

      <button className="ourmerc btn  me-3" type="button" data-bs-toggle="offcanvas" data-bs-target="#demo" aria-controls="demo">
        Mercury
      </button>
    </>
  );
}
