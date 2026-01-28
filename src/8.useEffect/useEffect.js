import { useEffect, useState } from "react";

function Useeffect() {
  const [count, setCount] = useState(1);

  useEffect(() => {
    console.log("Use Effect", count);
    checkCount();
  }, [count]);

  function checkCount() {
    if (count > 10) {
      setCount(1);
    }
  }

  function update() {
    setCount((count) => {
      return count + 1;
    });
  }
  return (
    <>
      <h1>{count}</h1>
      <button onClick={update}>Increase count</button>
    </>
  );
}
export default Useeffect;

//Another Way
// import { useEffect, useState } from "react";

// function Useeffect() {
//     const [count, setCount] = useState(0)

//     useEffect(() => {
//         // console.log('Use Effect', count);
//         // setCount(1)//We Initialized  count=0, here we set count=1, while refresh the page useEffect will be called and count become 1
//         console.log(count);

//         setTimeout(() => {
//             setCount((count1) => { return count1 + 1 })
//         }, 1000)
//     })
//     //It will increase count by 1 seconds

//     function update() {
//         setCount((count) => { return count + 1 })
//     }
//     return <>
//         <h1>{count}</h1>
//         <button onClick={update}>Increase count</button>
//     </>
// }
// export default Useeffect
