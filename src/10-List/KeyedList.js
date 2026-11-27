import React from "react";
import './Style.css'
export default function Keyedlist(props) {
    const content =props.data.map((show)=>(
        <div key={show.id}>
            <h3>
                {show.id}:{show.title}:{show.content}
            </h3>
        </div>
    ));
    return <div>{content}</div>
  
}