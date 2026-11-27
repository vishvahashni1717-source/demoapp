import React from "react";
import "./Celestial.css"
import Mercury from "./Mercury";
import Venus from "./Venus";
import Mars from "./Mars";
import Earth from "./Earth";
import Jupiter from "./Jupiter";
import Saturn from "./Saturn";
import Uranus from "./Uranus";
import Neptune from "./Neptune";
export default function Allplanets(){
    return(
        <div className="alpha">
                <Mercury/>
                <Venus/>
                <Earth/>
                <Mars/>
                <Jupiter/>
                <Saturn/>
                <Uranus/>
                <Neptune/>
      </div>
    );
}