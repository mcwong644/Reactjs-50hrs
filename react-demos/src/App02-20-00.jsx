//  https://youtu.be/M9O5AjEFzKw?si=JO__dqb3nFCMxYr0
// start 01:55:21 State & Hook in React
import { useState } from "react";

const App = () => {
  const [friends, setFriends] = useState(["Alex", "Bob", "Charlie"]);
  const addOneFriend = () => {
    setFriends([...friends, "New Friend"]);
  };
  const removeOneFried = () => {
    setFriends(friends.slice(0, -1));
  };
  const removeAlex = () => {
    setFriends(friends.filter((f) => f !== "Alex"));
  };
  const updateOneFriend = () => {
    setFriends(friends.map((f) => (f === "Alex" ? "Alex Updated" : f)));
  };
  return (
    <section>
      <h3>List</h3>
      {friends.map((f) => (
        <li key={Math.random()}>{f}</li>
      ))}
      <button onClick={addOneFriend}>Add New Friend Add New Friend</button>
      <button onClick={removeOneFried}>Remove One Friend</button>
      <button onClick={removeAlex}>Remove Alex</button>
      <button onClick={updateOneFriend}>UpdateAlex</button>
    </section>
  );
};

export default App;
