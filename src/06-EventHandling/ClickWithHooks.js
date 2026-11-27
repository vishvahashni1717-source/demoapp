import React, { useState } from "react";
function CounterHooks() {
    const [steps,setSteps]=useState(0);

    const increment=()=>setSteps(steps+1);
    const decrement=()=>setSteps(steps-1);
    return(
        <>
        <div>
            {steps}
        </div>
        <button onClick={increment}>+</button>
        <button onClick={decrement}>-</button>
        </>
    );
}
export default CounterHooks;
 