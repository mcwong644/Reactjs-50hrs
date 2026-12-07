//  https://youtu.be/M9O5AjEFzKw?si=JO__dqb3nFCMxYr0
// start 01:47:41 State & Hook in React
import { useState } from "react";

const App = () => {
  const [count, setCount] = useState(0);
  // function to increase count by 1
  const increment = () => {
    setCount(count + 1);
  };
  return (
    <section>
      <h1>Count: {count}</h1>;
      {/* call funcion "increment" to increase count by 1 */}
      <button onClick={increment}>+</button>
      {/* inline function to decrease count by 1 and reset to zero */}
      <button onClick={() => setCount(count - 1)}>-</button>
      {/* This won't wotk 
      <button onClick={() => setCount(count=0)}>Reset</button> 
      refer to page addendum*/}
      <button onClick={() => setCount(0)}>Reset</button>
    </section>
  );
};

export default App;
