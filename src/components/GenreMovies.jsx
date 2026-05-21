import { useEffect, useRef, useState } from "react";
import { ChevronLeft, ChevronRight, Play } from "lucide-react";

const GenreMovies = ({ title, genreId }) => {
  const [movies, setMovies] = useState([]);
  const sliderRef = useRef();

  // Fetch Movies By Genre
  const getGenreMovies = async () => {
    try {
      const res = await fetch(
        `https://api.themoviedb.org/3/discover/movie?api_key=3aec63790d50f3b9fc2efb4c15a8cf99&with_genres=${genreId}&language=en-US&page=1`
      );

      const data = await res.json();

      // Only 10 Movies
      setMovies(data.results.slice(0, 10));
    } catch (error) {
      console.log(error);
    }
  };

  useEffect(() => {
    getGenreMovies();
  }, [genreId]);

  // Scroll Right
  const scrollRight = () => {
    sliderRef.current.scrollBy({
      left: 900,
      behavior: "smooth",
    });
  };

  // Scroll Left
  const scrollLeft = () => {
    sliderRef.current.scrollBy({
      left: -900,
      behavior: "smooth",
    });
  };

  return (
    <section className="w-full py-10 px-4 md:px-6 lg:px-8 bg-black text-white">
      <div className="max-w-10xl mx-auto">
        {/* Heading */}
        <div className="flex items-center justify-between mb-7">
          <h2 className="text-2xl md:text-4xl font-bold">
            {title} Movies
          </h2>

          {/* Buttons */}
          <div className="hidden md:flex items-center gap-3">
            <button
              onClick={scrollLeft}
              className="w-11 h-11 rounded-full bg-white/10 hover:bg-white/20 border border-white/10 flex items-center justify-center transition-all duration-300"
            >
              <ChevronLeft />
            </button>

            <button
              onClick={scrollRight}
              className="w-11 h-11 rounded-full bg-white/10 hover:bg-white/20 border border-white/10 flex items-center justify-center transition-all duration-300"
            >
              <ChevronRight />
            </button>
          </div>
        </div>

        {/* Movies */}
        <div
          ref={sliderRef}
          className="flex gap-5 overflow-x-scroll scrollbar-hide scroll-smooth"
        >
          {movies.map((movie) => {
            const poster = `https://image.tmdb.org/t/p/w500${movie.poster_path}`;

            return (
              <div
                key={movie.id}
                className="min-w-[180px] md:min-w-[240px] h-[280px] md:h-[360px] rounded-3xl overflow-hidden relative group cursor-pointer flex-shrink-0"
              >
                {/* Poster */}
                <img
                  src={poster}
                  alt={movie.title}
                  className="w-full h-full object-cover group-hover:scale-110 transition-all duration-500"
                />

                {/* Overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-black via-black/40 to-transparent"></div>

                {/* Play Button */}
                <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all duration-300">
                  <button className="w-14 h-14 rounded-full bg-red-600 flex items-center justify-center hover:scale-110 transition-all duration-300">
                    <Play fill="white" />
                  </button>
                </div>

                {/* Content */}
                <div className="absolute bottom-0 left-0 p-4 w-full">
                  <h3 className="text-lg font-bold line-clamp-1">
                    {movie.title}
                  </h3>

                  <div className="flex items-center justify-between mt-2">
                    <span className="text-sm text-gray-300">
                      ⭐ {movie.vote_average.toFixed(1)}
                    </span>

                    <span className="text-xs bg-red-600 px-3 py-1 rounded-full">
                      HD
                    </span>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default GenreMovies;