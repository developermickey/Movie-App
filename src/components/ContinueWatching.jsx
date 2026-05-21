import { useEffect, useRef, useState } from "react";
import { ChevronLeft, ChevronRight, Play } from "lucide-react";

const ContinueWatching = () => {
  const [movies, setMovies] = useState([]);
  const sliderRef = useRef();

  // Fetch Movies
  const getMovies = async () => {
    try {
      const res = await fetch(
        `https://api.themoviedb.org/3/trending/movie/day?api_key=3aec63790d50f3b9fc2efb4c15a8cf99&language=en-US&page=1`
      );

      const data = await res.json();

      // Only 10 Movies
      setMovies(data.results.slice(0, 15));
    } catch (error) {
      console.log(error);
    }
  };

  useEffect(() => {
    getMovies();
  }, []);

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
    <section className="w-full py-12 px-4 md:px-6 lg:px-8 bg-black text-white">
      <div className="max-w-10xl mx-auto">
        {/* Heading */}
        <div className="flex items-center justify-between mb-8">
          <div>
            <h2 className="text-2xl md:text-4xl font-bold">
              Continue Watching
            </h2>

            <p className="text-gray-400 mt-2">
              Resume your favorite trending movies
            </p>
          </div>

          {/* Buttons */}
          <div className="hidden md:flex items-center gap-3">
            <button
              onClick={scrollLeft}
              className="w-12 h-12 rounded-full bg-white/10 hover:bg-white/20 border border-white/10 flex items-center justify-center transition-all duration-300"
            >
              <ChevronLeft />
            </button>

            <button
              onClick={scrollRight}
              className="w-12 h-12 rounded-full bg-white/10 hover:bg-white/20 border border-white/10 flex items-center justify-center transition-all duration-300"
            >
              <ChevronRight />
            </button>
          </div>
        </div>

        {/* Movie Slider */}
        <div
          ref={sliderRef}
          className="flex items-center gap-5 overflow-x-scroll scrollbar-hide scroll-smooth"
        >
          {movies.map((movie) => {
            const poster = `https://image.tmdb.org/t/p/w500${movie.poster_path}`;

            return (
              <div
                key={movie.id}
                className="min-w-[220px] md:min-w-[260px] h-[320px] md:h-[380px] rounded-3xl overflow-hidden relative group cursor-pointer flex-shrink-0"
              >
                {/* Image */}
                <img
                  src={poster}
                  alt={movie.title}
                  className="w-full h-full object-cover group-hover:scale-110 transition-all duration-500"
                />

                {/* Overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-black via-black/40 to-transparent"></div>

                {/* Play Button */}
                <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all duration-300">
                  <button className="w-16 h-16 rounded-full bg-red-600 flex items-center justify-center shadow-2xl hover:scale-110 transition-all duration-300">
                    <Play fill="white" />
                  </button>
                </div>

                {/* Movie Info */}
                <div className="absolute bottom-0 left-0 p-4 w-full">
                  <h3 className="text-lg font-bold line-clamp-1">
                    {movie.title}
                  </h3>

                  <div className="flex items-center justify-between mt-2">
                    <span className="text-sm text-gray-300">
                      ⭐ {movie.vote_average.toFixed(1)}
                    </span>

                    <span className="text-xs bg-red-600 px-3 py-1 rounded-full">
                      Trending
                    </span>
                  </div>

                  {/* Fake Progress */}
                  <div className="w-full h-1 bg-white/20 rounded-full mt-4 overflow-hidden">
                    <div className="w-2/3 h-full bg-red-600 rounded-full"></div>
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

export default ContinueWatching;