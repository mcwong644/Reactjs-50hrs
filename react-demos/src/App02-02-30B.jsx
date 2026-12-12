//  https://youtu.be/M9O5AjEFzKw?si=JO__dqb3nFCMxYr0
// start 02:00:00 State & Hook in React
import { useState } from "react";
// use array of objects to store movie data

const App = () => {
  const movieList = [
    {
      title: "The Matrix",
      year: 1999,
      director: "The Wachowskis",
      genre: "Science Fiction",
      rating: 8.7,
    },
    {
      title: "Superman XXX",
      year: 2026,
      director: "Shaw Brothers",
      genre: "Science Fiction",
      rating: 3.0,
    },
  ];

  const [movie, setMovie] = useState(movieList[1]);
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
      <button onClick={handleClick}>Change Rating to 8.0</button>
    </section>
  );
};

export default App;
