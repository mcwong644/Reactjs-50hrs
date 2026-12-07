//  https://youtu.be/M9O5AjEFzKw?si=JO__dqb3nFCMxYr0
// start 01:45:03

const App = () => {
  const moveHandler = (e) => {
    e.preventDefault();
    alert("MouseOver is not allowed");
  };
  const Move = () => {
    return (
      <p onMouseMove={moveHandler}>
        Lorem ipsum dolor sit amet, consectetur adipisicing elit. Placeat, totam
        amet officia illo voluptatum molestias nobis expedita nihil quaerat
        explicabo dolore enim praesentium. Cumque, inventore id natus aut
        molestiae incidunt.
      </p>
    );
  };
  return (
    <section>
      <Move />
    </section>
  );
};

export default App;
