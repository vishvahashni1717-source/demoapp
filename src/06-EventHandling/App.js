import React from "react";
import Clickbasic from "./ClickBasic";
import ClickArgs from "./ClickWithArgs";
import Clickbind from "./ClickWithBind";
import CounterHooks from "./ClickWithHooks";
export default function App6(){
     return(
    <div>
        <section>
            <h2>EX:1 basic click hsndler</h2>
            <Clickbasic/>
        </section>

        <section>
            <h2>EX:2 click handler(redundant bind removed)</h2>
            <Clickbind/>
        </section>

        <section>
            <h2>EX:3 click handler with argument</h2>
            <ClickArgs/>
        </section>

        <section>
            <h2>EX:4 Hooks based counter</h2>
            <CounterHooks/>
        </section>

      
    </div>
    );
}