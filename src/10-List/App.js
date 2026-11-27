import React from "react";
import Basiclist from "./Basiclist";
import Concatlist from "./Concatlist";
import Menubar from "./FunctionComponent";
import Keyedlist from "./KeyedList";
import ListkeyFixed from "./Listkeyfixed";
import Propertylist from "./Propertylist";

const  propertyValues=[10,20,30,40,50];
const showData=[
    {id:1,title:'First',content:'welcome to program'},
    {id:2,title:'Second',content:'React program'},
];

const keyDemodata=[200,500,1000,300];

export default function App10(){
     return(
    <div>
        <section>
            <h2>EX:1 Basic list rendering</h2>
            <Basiclist/>
        </section>

        <section>
            <h2>EX:2 List items with whole array shown</h2>
            <Concatlist/>
        </section>

        <section>
            <h2>EX:3 list rendering inside a function component</h2>
            <Menubar/>
        </section>

        <section>
            <h2>EX:4 List data passsed in as a prop</h2>
            <Propertylist myvalue={propertyValues}/>
        </section>

        <section>
            <h2>EX:5 key derived from real data id's</h2>
            <Keyedlist data={showData}/>
        </section>

       <section>
            <h2>EX:6 fixed: groups .key is reserved ,use as a normal prop instrad</h2>
            <ListkeyFixed myvalue={keyDemodata}/>
        </section>

      
    </div>
    );
}
