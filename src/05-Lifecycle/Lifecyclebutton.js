import React from "react";
class Lifebutton extends React.Component{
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
    changevalue=() => {
        this.setState({value:'webapplication'});
    };
       render(){
        return(
            <div>
                <h1>
                    {this.state.value}  {this.state.name}
                </h1>
            <br/>

            <button type="button" onClick={this.changevalue}>change value</button>


            </div>
        );
    }
} 
export default Lifebutton;