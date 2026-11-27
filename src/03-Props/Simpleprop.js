import React from "react";
class Simpleprop extends React.Component{
    render(){
        return(
            <div>
                <h1>
                    hello {this.props.topic}
                </h1>
            </div>
        );
    }
}
export default Simpleprop;