import React from "react";
import Statebasic from "./Statebasic";
import Statewithbuttons from "./Statewithbuttons";
import Statetwo from "./StatewithTwo";
export default function App4(){
    return(
       <div>
        <section>
            <h2>EX:1 Basic state</h2>
            <Statebasic/>
        </section>

        <section>
            <h2>EX:2 State with two values</h2>
            <Statetwo/>
        </section>

        <section>
            <h2>EX:3 updatind state with setstate</h2>
            <Statewithbuttons/>
        </section>

    </div>
    );
}