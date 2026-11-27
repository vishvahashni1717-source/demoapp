import { useEffect } from "react";
import "bootstrap/dist/css/bootstrap.min.css";
import "bootstrap/dist/js/bootstrap.bundle.min.js";
import "./Celestial.css"
export default function Earth() {
  useEffect(() => {}, []);

  return (
    <>
      <div  className=" gggg offcanvas offcanvas-end bg-white wider-canvas"  tabIndex="-1" mt-3 id="e1011">
        <div className="offcanvas-header"> 
          <h1 className=" title3 offcanvas-title">EARTH</h1>

          <button
            type="button"
            className="btn-close"
            data-bs-dismiss="offcanvas"
            aria-label="Close"
          />
        </div>

        <div className=" desbg offcanvas-body">
             <div className="e10011M">
                <p className="eardes">Third planet</p>
                <p className="eardes">149.6 million km away from the sun</p>
                <p className="eardes">12,742 km in Diameter</p>
                <p className="eardes">Average temperature 15°C</p>
                <p className="eardes">1 Moon</p>
                <p className="eardes">Earth is our home planet</p>
                <p className="eardes"> It has liquid water, a protective atmosphere and the right conditions for life</p>
                <p className="FF">FUN FACT:</p>
                <p className="eardes">About 71% of Earth's surface is covered by water</p>

            </div>

          {/* <button className="btn btn-info" type="button">
            travel
          </button> */}
        </div>
      </div>

      <button className=" ourear btn  me-3" type="button" data-bs-toggle="offcanvas" data-bs-target="#e1011" aria-controls="e1011">
        Earth
      </button>
    </>
  );
}

