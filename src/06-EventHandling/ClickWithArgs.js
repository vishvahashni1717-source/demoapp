import React from "react";

class ClickArgs extends React.Component {
    constructor(props) {
        super(props);
        this.state = { message: "click the button" };
    }

    handleClick = (customMessage) => {
        this.setState({ message: `button clicked with message: ${customMessage}` });
    };

    render() {
        return (
            <div>
                <p>{this.state.message}</p>
                <button onClick={() => this.handleClick("welcome to react")}>
                    Click me
                </button>
            </div>
        );
    }
}

export default ClickArgs;
