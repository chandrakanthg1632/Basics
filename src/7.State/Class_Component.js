import React from "react";

class ClsState extends React.Component {
  constructor() {
    super(); //To getting details of State from React.Component
    this.state = { name: "Aiva" };
  }
  render() {
    return (
      <>
        <h1>{this.state.name} Ventures LLP</h1>
        <button
          onClick={() => {
            this.setState({ name: "AIVA" });
          }}
        >
          Change name
        </button>
      </>
    );
  }
}
export default ClsState;
