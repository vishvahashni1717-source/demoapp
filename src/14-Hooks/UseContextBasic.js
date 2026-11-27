import React , {createContext , useContext} from "react";
const ThemeContext=createContext('light');
function ThemedBox(){
    const theme=useContext(ThemeContext);
    const style=
    theme==='dark'
    ?{background:'#222',color:'#fff',padding:12}
    :{background:'#f0f0f0',color:'#000',padding:12};
    return<div style={style}>current theme:{theme}</div>;
}
 export default function UseContextBasic(){
    return(
        <ThemeContext.Provider value="dark">
            <ThemedBox/>
        </ThemeContext.Provider>
    );
}