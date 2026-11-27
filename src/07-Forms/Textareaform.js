import React, { useState } from "react";
function Textareaform(){
    const[textarea,setTextarea]=useState('the content of the textarea goes in the value attribute');
    const handleChange=(event)=> setTextarea(event.target.value);
    return(
        <form>
            <textarea value={textarea} onChange={handleChange}/>
        </form>
    );
}
export default Textareaform;