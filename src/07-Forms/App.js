import React from "react";
import LoginForm from "./Loginform";
import Multiinputform from "./Multiinputform";
import Nameform from "./Nameform";
import SelectForm from "./Selectform";
import Textareaform from "./Textareaform";
export default function App7(){
     return(
    <div>
        <section>
            <h2>EX:1 single controlled input</h2>
            <Nameform/>
        </section>

        <section>
            <h2>EX:2 Multiple inputs on one state object</h2>
            <Multiinputform/>
        </section>

        <section>
            <h2>EX:3 controlled textarea</h2>
            <Textareaform/>
        </section>

        <section>
            <h2>EX:4 controlled select</h2>
            <SelectForm/>
        </section>

        <section>
            <h2>EX:5 login form</h2>
            <LoginForm/>
        </section>

      
    </div>
    );
}
