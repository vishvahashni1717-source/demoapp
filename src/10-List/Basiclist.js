import React from "react";
 export default function Basiclist(){
    const newlist=[1,2,3,4,5];
    const items=newlist.map((value,index)=><li key={index}>{value}</li>);
    return<ul>{items}</ul>
 }