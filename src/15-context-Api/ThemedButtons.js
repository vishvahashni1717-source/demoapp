import React, {useContext} from "react";
import { ThemeContext } from "./ThemeContext";
export default function ThemedButtons(){
    const {theme,toggleTheme}=useContext(ThemeContext);
    const style=
    theme==='dark'
    ?{background:'#222',color:'#fff',border:'1px solid #555'}
    :{background:'#f0f0f0',color:'#000',border:'1px solid #ccc'}

    return(
        <button style={{...style,padding:'8px 16px'}} onClick={toggleTheme}>
            current theme{theme}(click to toggle)
    </button>
    );

}