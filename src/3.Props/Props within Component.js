//function Company(props) {
//const { sector1, name1 } = props;
//const name = `AIVA ${name1} ${sector1}`;
//return (
//<>
//<h1>{name}</h1>
//</>
//);
//}
//export default Company;

//Props using object
function Company(props) {
  const { obj } = props;  // Destructure `obj` from props
  const { sector, name } = obj;  // Destructure `sector` and `name` from `obj`

  const text = `AIVA ${name} ${sector}`;  // Construct text using the props
  return (
    <>
      <h1>{text}</h1>
    </>
  );
}

export default Company;
