import React, {useState, useEffect} from "react";
export   default function UseEffectCleanup(){
        const[seconds,setSeconds]=useState(0);
        useEffect(()=>{
            const id=setInterval(()=>{
                setSeconds((s)=>s+1);
            },1000);
            return()=>clearInterval(id);
        },[])
        return <p>Timer running for:{seconds}s</p>

}