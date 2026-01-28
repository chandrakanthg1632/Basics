// import { useState } from 'react'

// function Form() {
//     const [name, setName] = useState('')
//     console.log('Name', name)
//     function submit(e) {
//         e.preventDefault()// It will prevent from loading
//         console.log(name);
//     }
//     return <form onSubmit={ submit}>
//         <label>Enter the Name</label>
//         <input type='text' onChange={(e) => { setName(e.target.value) }}></input>
//         <input type='submit'></input>
//     </form>
// }
// export default Form

// import { useState } from 'react'
// function Form() {
//     const [input, setInput] = useState({})
//     function submit(e) {
//         e.preventDefault()
//         console.log(input);
//     }
//     return <form onSubmit={submit}>
//         <label>Enter the Name</label>
//         <input type='text' onChange={(e) => { setInput((data) => { return { ...data, Name: e.target.value } }) }}></input> <br />
//         <label>Enter the Age</label>
//         <input type='text' onChange={(e) => { setInput((data) => { return { ...data, Age: e.target.value } }) }} ></input> <br />
//         <label>Enter the Email</label>
//         <input type='text' onChange={(e) => { setInput((data) => { return { ...data, EMail: e.target.value } }) }}></input> <br />
//         <input type='submit'></input>
//     </form >
// }
// export default Form

// Here we optimizing the above code
import { useState } from "react";

function Form() {
  const [input, setInput] = useState({
    number: "+91",
    mail: "entermail@gmail.com",
    country: "India",
    comment: "No comment",
  }); //number and mail are refered by value
  function submit(e) {
    //This is for submitting
    e.preventDefault();
    console.log(input);
  }
  function handleChange(e) {
    //This is onChange
    const name = e.target.name;
    const value = e.target.value;
    setInput((data) => {
      return { ...data, [name]: value };
    });
  }
  return (
    <form onSubmit={submit}>
      {/* We can get data by name attribute */}
      <label>Enter the Name</label>
      <input type="text" onChange={handleChange} name="name"></input> <br />
      <br />
      <label>Enter the Age</label>
      <input type="text" onChange={handleChange} name="age"></input> <br />
      <br />
      <label>Enter the Email</label>
      <input
        type="text"
        onChange={handleChange}
        name="mail"
        value={input.mail}
      ></input>
      <br /> <br />
      <label>Enter the Phone Number</label>
      <input
        type="text"
        onChange={handleChange}
        name="number"
        value={input.number}
      ></input>
      <br /> <br />
      <label>Select Country </label>
      <select name="country" onChange={handleChange} value={input.country}>
        {/* value={input.country} is refering country to input useState */}
        <option value="">--Select--</option>
        <option value="India">India</option>
        <option value="America">America</option>
        <option value="Australia">Australia</option>
      </select>{" "}
      <br />
      <br />
      <label>Comments</label>
      <br />
      <textarea
        name="comment"
        onChange={handleChange}
        value={input.comment}
      />{" "}
      <br />
      <br />
      <input type="submit"></input>
    </form>
  );
}
export default Form;
