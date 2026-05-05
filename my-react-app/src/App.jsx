import { useState } from "react";
import Moviecard from "./components/cards/Moviecard";

export default function App() {
  const [search, setSearch] = useState("");
  const [movies, setMovies] = useState([]);
  const [loding, setLoding] = useState(false);

  const searchMovie = async () => {
    setLoding(true);
    const res = await fetch(
      `https://www.omdbapi.com/?s=${search}&apikey=YOURKEY`,
    );
    const data = await res.json();
    setMovies(data.Search);
    setLoding(false);
  };

  return (
    <div className="min-h-screen bg-gray-100 flex flex-col items-center justify-start p-8">
      <h1 className="text-4xl font-bold text-gray-800 mb-8">Movie Search</h1>
      <div className="flex gap-4 mb-8">
        <input
          type="text"
          placeholder="ค้นหาหนัง..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
        />
        <button
          onClick={searchMovie}
          className="px-6 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600 transition-colors"
        >
          ค้นหา
        </button>
      </div>
      {loding === true ? (
        <p className="text-gray-600 text-lg">กำลังโหลด...</p>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 w-full max-w-6xl">
          {movies.map((e) => (
            <Moviecard key={e.imdbID} movie={e} />
          ))}
        </div>
      )}
      {/* {movies.map((e) => (
        <div key={e.imdbID}>
          <img src={e.Poster} />
          <p>{e.Title}</p>
          <p>{e.Year}</p>
        </div>
      ))} */}
    </div>
  );
}
