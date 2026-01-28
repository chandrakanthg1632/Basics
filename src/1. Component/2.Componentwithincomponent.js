import Component from './1.Component'

function Compwithcomp() {
  return (
    <>
      {/* empty tag is parent element, we can use div, p, h1 tags also */}
      <h1>
        {/* h1 tag is child element*/}
        {/* Every child  element should be within parent elenemt*/}
        Divinnova IT Solutions
      </h1>
      <Component />
      {/* We can use component in another component*/}
    </>
  );
}
export default Compwithcomp