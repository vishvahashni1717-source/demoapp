import React, { useState } from "react";
function SelectForm(){
    const [myCar,setMycar]=useState('volvo');
    const handleChange=(event)=> setMycar(event.target.value);
    return(
        <form>
            <select value={myCar} onChange={handleChange}> 
                <option value="Ford">Ford</option>   
                <option value="Volvo">Volvo</option>   
                <option value="Fiat">Fiat</option>   
            </select>
        </form>
    );
}
export default SelectForm;