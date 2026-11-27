import React from "react";
import 'bootstrap/dist/css/bootstrap.min.css';
import BootstrapButttons from "./BootstrapButtons";
import Navboi from "./BootstrapNavcardtable";
import Loginform from "./BootstrapLoginform";
export default function App12(){
    return(
    <div>
        <section>
            <h2>Navbar+cards+Table</h2>
            <Navboi/>
        </section>
        <section>
            <h2>
                buttons
            </h2>
            <BootstrapButttons/>
        </section>
        <section>
            <h2>Login form</h2>
            <Loginform/>
        </section>
    </div>
    );
}