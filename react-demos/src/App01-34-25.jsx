// import Person from "./components/Person";
// import Product from "./components/Product";
// import Card from "./components/Card";
// import "./index.css";

//  https://youtu.be/M9O5AjEFzKw?si=JO__dqb3nFCMxYr0

const App = () => {
  const styles = {
    color: "white",
    backgroundColor: "teal",
    padding: "2rem",
    fontSize: "40px",
    textAlign: "center",
  };
  return (
    <section>
      <h1
        style={{
          color: "blue",
          backgroundColor: "crimson",
          padding: "4rem",
          fontSize: "40px",
          textAlign: "center",
        }}
      >
        Inline Style
      </h1>
      <br />
      <hr />
      {/* Using const styles = { ... } and passing it to the style attribute */}

      <h1 style={styles}>Inline Style2</h1>
    </section>
  );
};

export default App;
