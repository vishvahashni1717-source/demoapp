import React,{useState, useMemo} from "react";
export default function UseMemoBasic(){
    const [number,setNumber]=useState(2);
    const Squared=useMemo(()=>{
        return number*number;

    },[number]);
    return(
        <div>
            <h2>{number} squared is {Squared}</h2>
            <button onClick={()=>setNumber(number + 1)}>increment</button>
        </div>
    )
}