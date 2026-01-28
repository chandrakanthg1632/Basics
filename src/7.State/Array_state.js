import { useState } from "react";

function ArrayState() {
  const [list, setList] = useState([]); //This useState is for listing the elements
  const [count, setCount] = useState(1); //This useState is for initialize count

  function addItem() {
    const itemName = "Item" + count;
    setList((list) => {
      return [...list, itemName];
    });
    // ...list contains all data, itemName will display count
    setCount((count) => {
      return count + 1;
    });
    // Here count parameter contains count
  }

  return (
    <>
      <h1>List</h1>
      <button onClick={addItem}>Add Item</button>
      {/* Here referencing the function addItem() */}
      <ul>
        {list.map((el, index) => (
          <li key={index}>{el}</li>
        ))}
      </ul>
    </>
  );
}
export default ArrayState;
