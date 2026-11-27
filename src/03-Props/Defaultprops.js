import React from "react";
class Defaultprop extends React.Component{
    render(){
        return(
            <h1>
                Learn React {this.props.concept} in {this.props.language}
            </h1>
        );
    }
}
Defaultprop.defaultProps={concept:'props',language:'tamil'};
export default Defaultprop;