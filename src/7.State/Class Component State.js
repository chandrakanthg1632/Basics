import React from "react";

class ClsObjState extends React.Component {
  constructor() {
    super(); //To getting details of State from React.Component
    this.state = { brand: "aiva", middlename: "Ventures", type: "LLP" };
  }
  render() {
    return (
      <>
        {/* <h1>{this.state.brand} {this.state.middlename} {this.state.type}</h1>
                <button onClick={() => { this.setState({ brand: 'AIVA' }) }}>Change name</button> */}
        {/* It is working, but below code right one */}
        {/* ----------------------------------------------------------------- */}
        <h1>
          {this.state.brand} {this.state.middlename} {this.state.type}
        </h1>
        <button
          onClick={() => {
            this.setState((allData) => {
              return { ...allData, brand: "Aiva" };
            });
          }}
        >
          Change name
        </button>
      </>
    );
  }
}
export default ClsObjState;
