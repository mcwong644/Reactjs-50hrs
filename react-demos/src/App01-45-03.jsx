//  https://youtu.be/M9O5AjEFzKw?si=JO__dqb3nFCMxYr0
// start 01:43:12

// const Button = () => {
//   return (
//     <button
//       onClick={() => {
//         console.log("you clicked me??");
//         alert("you clicked me??");
//       }}
//     >
//       Click Me
//     </button>
//   );
// };

const Button = () => {
  const handleClick = () => {
    console.log(Math.round(Math.random() * 100));
    const randomNumber = Math.round(Math.random() * 100);
    // alert("Random Number: " + randomNumber);
    console.log(`Random Number: ${randomNumber}`);
    alert(`Random Number: ${randomNumber}`);
  };
  return <button onClick={handleClick}>Click Me</button>;
};

const App = () => {
  return (
    <section>
      {/* <button>Click Me</button> */}
      <Button />
    </section>
  );
};

export default App;
