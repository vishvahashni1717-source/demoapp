import React from "react";
class LifeFull extends React.Component{
    constructor(){
        super();
        this.state={value:'welcome',name:'guys',updateMessage:''};
    }

    componentDidMount(){
        alert('Learn React Js Application');
        setTimeout(() => {
            this.setState({value:'thank u'})
        },5000);
    }

    componentDidUpdate(prevProps,prevState){
        if(prevState.value!== this.state.value && this.state.updateMessage===''){
            this.setState({
                updateMessage:'new value updated successfully'+ this.state.value,
            });
        }
    }

    Changevalue=()=>{
        setTimeout(()=>{
            this.setState({ value:'Learn python also'});
        },5000);
    };

    deleteheader=()=>{
        this.setState({value:'',name:''});
    };


    componentWillUnmount(){
        alert('header deleted');
    }

    render(){
        return(
                <div>
                    <h1>
                        {this.state.value} {this.state.name}
                    </h1>

                    <br/>

                    <button type="button" onClick={this.Changevalue}>Change value </button>
                    <button type="button" onClick={this.deleteheader}>delete header </button>
                    <div id='mydiv'>{this.state.updateMessage}</div>
                </div>

        );
    }
}
export default LifeFull;

