import React, {useState} from "react";
import LifeFull from "./LifecycleFull";
import LifeMount from "./LifecycleMount";
import Lifebasic from "./Lifebasic";
import Lifebutton from "./Lifecyclebutton";

function UnmountDemo(){
    const [show,setshow]=useState(true);
    return(
        <div>
            <button type='button' onClick={()=> setshow((s)=>!s)}>
                {show ? 'Unmount LifeFull':'Mount LifeFull'}
            </button>
            {show && <LifeFull/>}
        </div>
    );
}

export default function App5(){
    return(
            <div>
        <section>
            <h2>EX:1 Render only</h2>
            <Lifebasic/>
        </section>

        <section>
            <h2>EX:2 Mounting (componentDidMount)</h2>
            <LifeMount/>
        </section>

        <section>
            <h2>EX:3 Mount + manual update via button</h2>
            <Lifebutton/>
        </section>

        <section>
            <h2>EX:4 Full mount/update/Unmount cycle</h2>
            <UnmountDemo/>
        </section>

      
    </div>
    );
}