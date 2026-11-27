import React from "react";

class Clickbasic extends React.Component {
  constructor(props) {
    super(props);
    this.state = { message: "click the button" };
  }

  handleClick = () => {
    this.setState({ message: "button clicked boi" });
  };

  render() {
    return (
      <div>
        <p>{this.state.message}</p>
        <button onClick={this.handleClick}>Click me</button>
      </div>
    );
  }
}

export default Clickbasic;
