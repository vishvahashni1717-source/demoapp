import { useState,useEffect } from "react";
function UseEffectBasic(){
    const [count,setCount]=useState(0);
    useEffect(()=>{
        document.title= `you clicked ${count} times`;
    },[count])

    return(
        <div>
            <p>Count:{count} (check the browser tab title)</p>
            <button Variant="primary" ClassName="mr-2" onClick={()=> setCount(count+1)}>click me</button>
        </div>
    );
}
export default  UseEffectBasic;