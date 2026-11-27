import React from "react";
class Twoprop extends React.Component{
    render(){
        return(
            <h1>
                Learn React{this.props.topic} in {this.props.language}
            </h1>
        );
    }
}
export default Twoprop;