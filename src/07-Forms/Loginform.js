import React, { useState } from "react";
function LoginForm(){
    const [inputs,setInputs]=useState({});
    const handleChange=(event)=>{
        const {name,value}=event.target;
        setInputs((values)=>({...values,[name]:value}))
    };
    const handleSubmit=(event)=>{
        event.preventDefault();
        console.log(inputs);
        alert('login is successful');
    };
    return(
        <form onSubmit={handleSubmit}>

            <label>
                Enter your name:
                <input
                    type="text"
                    name="username"
                    value={inputs.username || ''}
                    onChange={handleChange}
                />
            </label>
            
            <label>
                Enter your name:
                <input
                    type="password"
                    name="password"
                    value={inputs.password || ''}
                    onChange={handleChange}
                />
            </label>
            <input type="submit" value="login"/>
        </form>
    );
}
export default LoginForm;