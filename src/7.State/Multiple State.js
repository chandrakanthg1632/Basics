import { useState } from "react";

function MultipleState() {
  const [name, setName] = useState("AIVA Ventures");
  const [type, setType] = useState("LLP");

  return (
    <>
      <p>{name}</p>
      <p>{type}</p>
      <button
        onClick={() => {
          setName("aiva Ventures");
        }}
      >
        Change name
      </button>{" "}
      <br></br>
      <button
        onClick={() => {
          setType("llp");
        }}
      >
        Change type
      </button>
    </>
  );
}
export default MultipleState;
