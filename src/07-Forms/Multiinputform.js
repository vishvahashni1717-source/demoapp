import React, { useState } from "react";
function Multiinputform(){
    const [inputs,setInputs]=useState({});
    const handleChange=(event)=>{
        const {name,value}=event.target;
        setInputs((values)=>({...values,[name]:value}));
    };

    const handleSubmit=(event)=>{
        event.preventDefault();
        console.log(inputs);
        alert('info added successfully');

    };
    return(
        <form onSubmit={handleSubmit}>
            <label>
                enter your name:
                <input
                type="text"
                name="username"
                value={inputs.username || ''}
                onChange={handleChange}
                />
            </label>
            <label>
                enter your age:
                <input
                type="number"
                name="age"
                value={inputs.age || ''}
                onChange={handleChange}
                />
            </label>
            <input type="submit"/>
        </form>
    );
}
export default Multiinputform;