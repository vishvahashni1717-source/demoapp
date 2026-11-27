import React from "react";
import Weapplication from "./Webapplication";
import WebNav from "./WebsitewithNavbar";
import Webbasic from "./Webbasic";
import Q from "./Q";
import Anim from "./Anim";

import Greation from "./Greation";
export default function App2(){
    return(
        <div>
            <section>
            {/* <h1>EX:1 Basic class component</h1> */}
            {/* <Webbasic/> */}
            
            {/* <Anim/> */}
            <Greation/>
            </section>

            <section>
            {/* <h1>EX:2  class component with a list</h1> */}
            {/* <Weapplication/> */}
            </section>

             <section>
            {/* <Q/> */}
            </section>

             <section>
            {/* <h1>EX:3/4  class component with a Navbar</h1> */}
            {/* <WebNav/> */}
            
            </section>
            </div>
    );
}