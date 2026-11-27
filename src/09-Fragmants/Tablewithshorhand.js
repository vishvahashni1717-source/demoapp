import React from "react";
class Rowshorthand extends React.Component{
    render(){
        return(
            <>
                <td>Hi</td>
                <td>yellow</td>
            </>
        );
    }
}

class Tablewithshorthand extends React.Component{
    render(){
        return(
           <table border="2">
            <tbody>
                <tr><Rowshorthand/></tr>
            </tbody>
           </table>
        );
    }
}
export default Tablewithshorthand;