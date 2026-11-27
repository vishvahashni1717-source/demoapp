import React from "react";
class LifeMount extends React.Component{
    constructor(){
    super();
    this.state={value:'welcome',name:'Guys'}
    }
    componentDidMount(){
        alert('Learn React Js Application');
        setTimeout(() => {
            this.setState({value:'thank u'})
        },5000);
    }
    render(){
        return(
            <div>
            <h1>
                {this.state.value}  {this.state.name}
            </h1>
            </div>
        );
    }
} 
export default LifeMount;