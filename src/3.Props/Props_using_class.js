import React from "react";

class Cls extends React.Component {
  render() {
    const { obj } = this.props;
    const { name, sector } = obj;
    return (
      <h1>
        AIVA {name} {sector}
      </h1>
    );
  }
}
export default Cls;