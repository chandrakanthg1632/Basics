import Conditional from "./First";
function ConditionalRendering() {
  const obj = { name: "Ventures", sector: "LLP" };
  // const obj = {}
  // We created empty object
  const condition = obj.name !== undefined && obj.name !== undefined;
  return (
    <>
      {obj.name !== undefined && obj.name !== undefined ? (
        <Conditional obj={obj} />
      ) : null}
      {/* We used ternary operator to check the conditions */}

      {condition ? <Conditional obj={obj} /> : null}
      {/* We can use this, if we need to check true and false  */}

      {condition && <Conditional obj={obj} />}
      {/* We can use this, when the condition is only true or only false  */}
    </>
  );
}
export default ConditionalRendering;
// ------------------------------------------------------------------------------------------------------------------------------------------------------------------------
// import Conditional from './First'
// function ConditionalRendering() {
//     const condition = false
//     return (
//         <>
//             {condition ? <h1>AIVA</h1> : <h1>Sandfits</h1>}
//         </>
//     );
// }
// export default ConditionalRendering;
