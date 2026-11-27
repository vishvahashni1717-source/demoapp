import React from "react";
class Rowcreation extends React.Component{
    render(){
        return(
            <React.Fragment>
                <td>Hi</td>
                <td>yellow</td>
            </React.Fragment>
        );
    }
}

class Tablewithfrag extends React.Component{
    render(){
        return(
           <table border="2">
            <tbody>
                <tr><Rowcreation/></tr>
            </tbody>
           </table>
        );
    }
}
export default Tablewithfrag;