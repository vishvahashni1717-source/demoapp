import React from "react";
export default function Propertylist(props) {
    const values =props.myvalue;
    const items = values.map((value, index) =>( <li key={index}>{value}</li>));
    return <ul>{items}</ul>
}