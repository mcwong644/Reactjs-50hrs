//  https://youtu.be/M9O5AjEFzKw?si=JO__dqb3nFCMxYr0
// start 02:00:00 State & Hook in React
import { useState } from "react";

const App = () => {
  const [movies, setMovies] = useState([
    {
      id: 1,
      title: "The Matrix",
      year: 1999,
      rating: 8.7,
    },
    {
      id: 2,
      title: "Superman XXX",
      year: 2026,
      rating: 9.6,
    },
    {
      id: 3,
      title: "Captain America",
      year: 2011,
      rating: 3.3,
    },
  ]);
  const handleClick = () => {
    setMovies(
      movies.map((m) =>
        m.id == 1 ? { ...movies, title: "The Matrix Reload", rating: 10 } : m,
      ),
    );

    // setMovies(copyMovie);
  };

  return (
    <section>
      {movies.map((m) => (
        <li key={Math.random()}>
          {m.id}:&emsp;<span>Title:{m.title}</span>&emsp; Rating: {m.rating}
          &emsp;{m.year}
        </li>
      ))}
      <br />
      <button onClick={handleClick}>Change Name for id:1</button>
    </section>
  );
};

export default App;
