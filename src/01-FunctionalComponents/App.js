

import React from "react";
import Header from "./Header";
import Navbar from "./Navbar";
import WW from "./WW";
import Mywebsite from "./Mywebsite";
import Vis from "./Vis";
import QQ from "./QQ";

export default function Apps(){
    return(
        <div>
        <section>
            <h2>EX1 Header only</h2>
            <Header/>
            <img src="https://deltarune.wiki/images/Spamton_NEO_battle_idle.gif?cb=34fbu0&h=thumb.php&f=Spamton_NEO_battle_idle.gif"></img>
        </section>

        <section>
            <h2>EX1 Header + navbar</h2>
            <Mywebsite/>
        </section>
         <section>
            <h2>EX1 Header + navbar</h2>
            <Navbar/>
            
            
            <Vis/>
            <pop/>
            <pop/>
        </section>
        <div>
            {/* <WW/> */}
            <QQ/>
        </div>
        </div>
    );
}
