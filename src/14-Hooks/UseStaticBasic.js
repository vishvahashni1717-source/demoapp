    import React , {useState} from 'react';
    export default function UseStaticBasic(){
        const [count,setCount]= useState(0);
        return(
            <div>
                <p>
                    count:{count}
                </p>
                <button onClick={()=>setCount(count+1)}>+</button>
                <button onClick={()=>setCount(count-1)}>-</button>
                <button onClick={()=>setCount(0)}>Reset</button>
            </div>
        )
    }