import React from "react";
function Listkey(props) {
    return(
        <li>
            {props.itemIndex}-th INDEX VALUE{props.item}
        </li>
    );
}
function ListkeyFixed(props){
    const items=props.myvalue.map((value,index)=>(
        <Listkey key={index} itemIndex={index} item={value}/>
    ));
return(
    <div>
        <h2>
            correct key usge example
        </h2>
        <ul>{items}</ul>
    </div>
)    ;
}
export default ListkeyFixed;