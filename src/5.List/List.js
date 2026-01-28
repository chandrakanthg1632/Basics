function List() {
  const WEB = [{ tech: "HTML" }, { tech: "CSS" }, { tech: "JS" }];
  const WEBTECH = ["HTML", "CSS", "JS"];
  return (
    <>
      <h1>Web Technologies</h1>
      <ul>
        {WEB.map((webtech) => (
          <li key={webtech.tech}>{webtech.tech}</li>
        ))}
        {/* We should provide key details to react, if not, it show error */}
      </ul>
      <ol>
        {WEBTECH.map((webtech, index) => (
          <li key={index}>{webtech}</li>
        ))}
      </ol>
    </>
  );
}
export default List;
