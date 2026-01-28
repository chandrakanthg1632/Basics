//  import Company from './Props_within_component'
//  function Companyname() {
//         const sector = 'llp';
//      return (
//          <>
//              <Company sector1={sector} name1="Ventures" />
//              {/* We can give value to props directly name1="Ventures" or name1={"Ventures"} */}
//          </>
//      );
//  }
// export default Companyname;

//Props using object
import Company from "./Props_within_component";
import Cls from "./Props_using_class";
function Companyname() {
  const obj = { name: "Ventures", sector: "LLP" };
  return (
    <>
      <Company obj={obj} />
      <Cls obj={obj} />
    </>
  );
}
  export default Companyname;
