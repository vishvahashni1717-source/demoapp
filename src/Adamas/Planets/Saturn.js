import { useEffect } from "react";
import "bootstrap/dist/css/bootstrap.min.css";
import "bootstrap/dist/js/bootstrap.bundle.min.js";
import "./Celestial.css"
export default function Saturn() {
  useEffect(() => {}, []);

  return (
    <>
      <div  className=" gggg offcanvas offcanvas-end bg-white wider-canvas"  tabIndex="-1" mt-3 id="saturnx">
        <div className="offcanvas-header"> 
          <h1 className=" title6 offcanvas-title">Saturn</h1>

          <button
            type="button"
            className="btn-close"
            data-bs-dismiss="offcanvas"
            aria-label="Close"
          />
        </div>

        <div className=" desbg offcanvas-body">
             <div className="e10011M">
                <p className="satdes">Sixth planet</p>
                <p className="satdes">1.43 billion km away from the sun</p>
                <p className="satdes">116,460 km in Diameter</p>
                <p className="satdes">Average temperature -140°C</p>
                <p className="satdes">285 Moon</p>
                <p className="satdes">Saturn is a gas giant famous for its beautiful rings, which are made mostly of ice and rocky particles</p>
                 <p className="FF">FUN FACT:</p>

                <p className="satdes">Saturn is less dense than water</p>
      </div>

          
        </div>
      </div>

      <button className= " oursat btn  me-3" type="button" data-bs-toggle="offcanvas" data-bs-target="#saturnx" aria-controls="saturnx">
        Saturn
      </button>
    </>
  );
}

