import React from "react";
import Defaultprop from "./Defaultprops";
import Objectprop2 from "./Objectprops";
import Parentchildprop from "./ParentChildprops";
import Simpleprop from "./Simpleprop";
import Twoprop from "./Twoprop";
import BH from "./BH";
import WH from "./WH";
import PL from "./PL";
import Anim from "./Anim";
export default function App3() {
    return (
        <div>
            <section>
                <h2>EX:1 Simple prop</h2>
                <Simpleprop topic="World program" />
                <WH />
                <BH />
                <PL />
                <Anim />
            </section>

            <section>
                <h2>EX:2 Multi prop</h2>
                <Twoprop topic="World program" language="react" />
            </section>

            <section>
                <h2>EX:3 passing a prop from parent to child</h2>
                <Parentchildprop />
            </section>

            <section>
                <h2>EX:4 passing an object as a prop</h2>
                <Objectprop2 />
            </section>

            <section>
                <h2>EX:5 defaultprops</h2>
                <Defaultprop topic="componrnt vs state" />
            </section>
        </div>
    );
}