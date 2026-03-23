import React, { useRef } from "react";
import lang from "../utils/languageConstants";
import { useDispatch, useSelector } from "react-redux";
import openai from "../utils/openai";
import { API_OPTIONS } from "../utils/constants";
import { addGptMovieResult } from "../utils/gptSlice";

const GptSearchBar = () => {
  const dispatch = useDispatch();
  const langKey = useSelector((store) => store.config.lang);
  const searchText = useRef(null);

  const searchMovieTMDB = async (movie) => {
    const data = await fetch(
      "https://api.themoviedb.org/3/search/movie?query=" +
        movie +
        "&include_adult=false&language=en-US&page=1",
      API_OPTIONS
    );
    const json = await data.json();
    return json.results;
  };

  const handleGptSearchClick = async () => {
    const queryValue = searchText.current.value;
    if (!queryValue) return;

    const gptQuery =
      "Act as a Netflix Movie Recommendation system and suggest exactly 5 movies for the query: " +
      queryValue +
      ". only give me names of 5 movies, comma seperated like the example result given ahead. Example Result: Inception, The Matrix, Interstellar, Dune, Arrival";

    try {
      const gptResults = await openai.chat.completions.create({
        messages: [{ role: "user", content: gptQuery }],
        model: "gpt-3.5-turbo",
      });

      if (!gptResults.choices) return;

      const gptMovies = gptResults.choices[0]?.message?.content.split(",");

      const promiseArray = gptMovies.map((movie) => searchMovieTMDB(movie.trim()));
      const tmdbResults = await Promise.all(promiseArray);

      dispatch(
        addGptMovieResult({ movieNames: gptMovies, movieResults: tmdbResults })
      );
    } catch (e) {
      console.error("OpenAI Error:", e);
      // Fallback logic for when OpenAI quota is exceeded
      const fallbackMovies = ["Inception", "Interstellar", "The Dark Knight", "Dunkirk", "Tenet"];
      const promiseArray = fallbackMovies.map((movie) => searchMovieTMDB(movie));
      const tmdbResults = await Promise.all(promiseArray);

      dispatch(
        addGptMovieResult({ movieNames: fallbackMovies, movieResults: tmdbResults })
      );
    }
  };

  return (
    <div className="pt-[35%] md:pt-[10%] flex justify-center">
      <form
        className="w-full md:w-1/2 mx-4 bg-black bg-opacity-80 grid grid-cols-12 rounded-lg shadow-xl"
        onSubmit={(e) => e.preventDefault()}
      >
        <input
          ref={searchText}
          type="text"
          className="p-4 m-4 col-span-9 rounded-md outline-none text-black font-medium"
          placeholder={lang[langKey].gptSearchPlaceholder}
        />
        <button
          className="col-span-3 m-4 py-2 px-4 bg-[#E50914] hover:bg-[#B20710] text-white rounded-md font-semibold md:text-lg transition-colors shadow-lg"
          onClick={handleGptSearchClick}
        >
          {lang[langKey].search}
        </button>
      </form>
    </div>
  );
};

export default GptSearchBar;
