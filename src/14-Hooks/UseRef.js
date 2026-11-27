import React,{useRef} from "react";
 export default function FocusInput(){
    const Inputref=useRef(null);
    const handlefocus=()=>{
        Inputref.current.focus();
    };
    return(
        <div>
            <input ref={Inputref} type="text" placeholder="click button to focus me"></input>
            <button onClick={handlefocus}>focus input</button>
        </div>
    );
}