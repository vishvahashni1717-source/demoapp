import React from "react";

class Statewithbuttons extends React.Component {
    constructor() {
        super();
        this.state = {initialvalue: "Welcome", name: "React JS"};
    }

    changevalue = () => {
        this.setState({
            initialvalue: "Thanks for watching"
        });
    };

    render() {
        return (
            <div>
                <h1>
                    {this.state.initialvalue} {this.state.name}
                </h1>
                <button type="button" onClick={this.changevalue}>
                    Change
                </button>
            </div>
        );
    }
}

export default Statewithbuttons;
