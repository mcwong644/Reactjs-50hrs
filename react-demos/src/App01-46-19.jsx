//  https://youtu.be/M9O5AjEFzKw?si=JO__dqb3nFCMxYr0
// start 01:45:03

const App = () => {
  const copyHandler = (e) => {
    e.preventDefault();
    alert("Copying is not allowed");
  };
  const Copy = () => {
    return (
      <p onCopy={copyHandler}>
        Lorem ipsum dolor sit amet, consectetur adipisicing elit. Placeat, totam
        amet officia illo voluptatum molestias nobis expedita nihil quaerat
        explicabo dolore enim praesentium. Cumque, inventore id natus aut
        molestiae incidunt.
      </p>
    );
  };
  return (
    <section>
      <Copy />
    </section>
  );
};

export default App;
