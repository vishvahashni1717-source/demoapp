import React from "react";
class Objectprop extends React.Component{
    render(){
        return(
            <div>
            <h1>
                hello {this.props.var.topic} in {this.props.var.concept}
            </h1>
            </div>
        );
    }
}
class Objectprop2 extends React.Component{
    render(){
        const v={ topic:'react js', language:'english',concept:'props'}
        return<Objectprop var={v}/>;
    }
}
export default Objectprop2;