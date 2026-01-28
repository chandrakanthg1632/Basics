// import {useState} from 'react'

// function ObjectState(){
//     const [name,setName]=useState({brand:'AIVA Ventures',type:'LLP'})

//     return (
//         <h1>{name.brand} {name.type}</h1>
//     )
// }

// export default ObjectState

//Update Object in state
import { useState } from "react";

function ObjectState() {
  const [name, setName] = useState({ brand: "AIVA Ventures", type: "LLP" });

  // function update() {
  //     setName({ brand: 'aiva' })
  // }
  // This will change only the brand name, then type will not displayed

  function update() {
    setName((allData) => {
      return { ...allData, brand: "aiva ventures" };
    });
  }
  //In this, we using call back function by giving parameter. In that, all data in object were stored, ... this is spread operator all data are transferred to ...allData then display it and after that changing brand will be effected

  return (
    <>
      <h1>
        {name.brand} {name.type}
      </h1>
      <button onClick={update}>update</button>
    </>
  );
}

export default ObjectState;
