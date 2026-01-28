function Conditional(props) {
  const { obj } = props; // Destructure `obj` from props
  const { sector, name } = obj; // Destructure `sector` and `name` from `obj`

  const text = `AIVA ${name} ${sector}`; // Construct text using the props
  return (
    <>
      <h1>{text}</h1>
    </>
  );
}
export default Conditional;
