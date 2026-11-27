import React from "react";

class Statebasic extends React.Component{
    constructor(){
        super();
        this.state={initialvalue:'welcome'};
    }
    render() {
        return<h1>{this.state.initialvalue}</h1>;
    }
}
export default Statebasic;