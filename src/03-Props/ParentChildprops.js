import React from "react";
class Propreceiver extends React.Component{
    render(){
        return(
            <h1>
                hello {this.props.var}
            </h1>
        );
    }
}
class Parentchildprop extends React.Component{
    render(){
        const v= 'All';
        return<Propreceiver var={v}/>;
    }
}
export default Parentchildprop;