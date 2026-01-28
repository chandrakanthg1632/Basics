import { useState } from "react";

function CreateState() {
  const [name, setName] = useState("AIVA"); //We can give string, number, boolean, object in useState
  return (
    <>
      <h1>{name}</h1>
      <button
        onClick={() => {
          setName("Aiva");
        }}
      >
        Change Name
      </button>
    </>
  );
}
export default CreateState;
