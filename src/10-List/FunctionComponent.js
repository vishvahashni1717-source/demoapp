import React from "react";
export default function Menubar() {
    const newlist = [1, 2, 3, 4, 5,"ho","bye"];
    const items = newlist.map((value, index) =>( <li key={index}>{value+' '+newlist}</li>));
    return <ul>{items}</ul>
}