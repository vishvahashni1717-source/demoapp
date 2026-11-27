import React,{createContext} from "react";
export const ThemeContext=createContext('light');
export function Themeprovider({childrem}){
    const[theme,setTheme]=React.useState('light');
    const toggleTheme=()=>{
        setTheme((t)=>(t==='light'?'dark':'light'));
    };
    return(
        <ThemeContext.Provider value={{theme,toggleTheme}}>
            {childrem}
        </ThemeContext.Provider>
    )
}