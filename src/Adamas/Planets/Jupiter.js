import { useEffect } from "react";
import "bootstrap/dist/css/bootstrap.min.css";
import "bootstrap/dist/js/bootstrap.bundle.min.js";
import "./Celestial.css"
export default function Jupiter() {
  useEffect(() => {}, []);

  return (
    <>
      <div  className=" gggg offcanvas offcanvas-end bg-white wider-canvas"  tabIndex="-1" mt-3 id="jupiterx">
        <div className="offcanvas-header"> 
          <h1 className=" title5 offcanvas-title">Jupiter</h1>

          <button
            type="button"
            className="btn-close"
            data-bs-dismiss="offcanvas"
            aria-label="Close"
          />
        </div>

        <div className=" desbg offcanvas-body">
             <div className="e10011M">
                <p className="jupdes">Fifth planet</p>
                <p className="jupdes">778.5 million km away from the sun</p>
                <p className="jupdes">139,820 km in Diameter</p>
                <p className="jupdes">Average temperature -110°C</p>
                <p className="jupdes">101 Moon</p>
                <p className="jupdes">Jupiter is the largest planet in the solar system</p>
                <p className="jupdes"> It is a gas giant with powerful storms and enormous atmospheric bands</p>
                 <p className="FF">NOT SO FUN FACT:</p>

                <p className="jupdes">One the most dangerous planets in the galaxy</p>
                <p className="jupdes">Contains extreme radiation levels, atmospheric pressure and violent storms ALL THE TIME</p>
      </div>

        </div>
      </div>

      <button className=" ourjup btn  me-3" type="button" data-bs-toggle="offcanvas" data-bs-target="#jupiterx" aria-controls="jupiterx">
        Jupiter
      </button>
    </>
  );
}

