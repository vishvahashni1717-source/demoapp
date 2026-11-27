import React from "react";
import Fragbasic from "./Fragmantbasic";
import Tablebasic from "./Tablebasic";
import Tablewithfrag from "./Tablewithfragmant";
import Tablewithshorthand from "./Tablewithshorhand";
export default function App9(){
     return(
    <div>
        <section>
            <h2>EX:1 plain warpping di</h2>
            <Tablebasic/>
        </section>

        <section>
            <h2>EX:2 React fragment no extra wrapper element</h2>
            <Fragbasic/>
        </section>

        <section>
            <h2>EX:3 fragment fixing an invalid table row</h2>
            <Tablewithfrag/>
        </section>

        <section>
            <h2>EX:4 same fix using{'<>'} shorthabd</h2>
            <Tablewithshorthand/>
        </section>

       

      
    </div>
    );
}
