import React from "react";
import UseStaticBasic from "./UseStaticBasic";
import UseContextBasic from "./UseContextBasic";
import UseEffectBasic from "./UseEffectBasic";
import UseEffectCleanup from "./UseEffectCleanup";
import UseReduceBasic from "./UseReducerBasic";
import FocusInput from "./UseRef";
import App from "./UseMemo";
export default function App14(){
    return(
        <div> 
            <section>
                <h2> useState-basic counter</h2>
                <UseStaticBasic/>
            </section>
            <hr/>
           <section>
                <h2> useEffect-side effect after render</h2>
                <UseEffectBasic/>
            </section>
            <hr/>
            <section>
                <h2> useEffect cleanup(timer)</h2>
                <UseEffectCleanup/>
            </section>
             <hr/>
            <section>
                <h2> useContext avoid prop drilling</h2>
                <UseContextBasic/>
            </section>
             <hr/>
            <section>
                <h2> useReducer counter with actions</h2>
                <UseReduceBasic/>
            </section>
            <section>
                <h2> useRef direct dom access</h2>
                <FocusInput/>
            </section>
             <section>
                <h2> useMemo catching an expensive calculation</h2>
                <App/>
            </section>
            
            </div>
    )
}