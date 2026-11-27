import React from "react";
import Loginform from "./Loginform";
import 'bootstrap/dist/css/bootstrap.min.css';
import TVA from "./TVA";
import BootstrapNavcardtable from "./BootstrapNavcardtable";
import Multi from "./Multi";
import Sec2 from "./Sec2";
export default function Adamas() {
    return (
        <div>
            <section >
                <div className="">
                    <TVA />
                    <Multi />
                    <BootstrapNavcardtable />
                    {/* <Sec2/> */}
                </div>
            </section>
            <section>
                {/* <h2>
                    buttons
                </h2> */}
            </section>
            <section>
                {/* <h2>Login form</h2> */}
                {/* <Loginform /> */}

            </section>
        </div>
    );
}