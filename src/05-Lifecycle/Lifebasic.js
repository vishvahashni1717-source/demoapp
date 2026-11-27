import React from "react";
class Lifebasic extends React.Component{
    constructor(){
    super();
    this.state={value:'welcome',name:'Guys'}
    }
    render(){
        return(
            <h1>
                {this.state.value}  {this.state.name}
            </h1>
        );
    }
} 
export default Lifebasic;