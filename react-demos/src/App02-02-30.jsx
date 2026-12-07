//  https://youtu.be/M9O5AjEFzKw?si=JO__dqb3nFCMxYr0
// start 02:00:00 State & Hook in React
import { useState } from "react";

const App = () => {
  const [movie, setMovie] = useState({
    title: "The Matrix",
    year: 1999,
    director: "The Wachowskis",
    genre: "Science Fiction",
    rating: 8.7,
  });
  const handleClick = () => {
    // const copyMovie = {
    //   ...movie,
    //   rating: 9.0,
    // };
    //
    // refactor to use functional update form of setState
    // setMovie((prevMovie) => ({
    //   ...prevMovie,
    //   rating: 3.0,
    // }));
    //
    // refactor again
    setMovie({ ...movie, rating: 8.0 });

    setMovie(copyMovie);
  };

  return (
    <section>
      <h1>Title:{movie.title}</h1>
      <p>Year: {movie.year}</p>
      <p>Director: {movie.director}</p>
      <p>Genre: {movie.genre}</p>
      <p>Rating: {movie.rating}</p>
      <button onClick={handleClick}>Change Rating</button>
    </section>
  );
};

export default App;
