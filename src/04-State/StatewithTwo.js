import React from "react";

class Statetwo extends React.Component{
    constructor(){
        super();
        this.state={initialvalue:'welcome' ,name:'React js'};
    }
    render() {
        return(<h1>{this.state.initialvalue} {this.state.name}</h1>);
    }
}
export default Statetwo;