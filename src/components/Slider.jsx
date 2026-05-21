import { useEffect, useState } from "react";
import { ChevronLeft, ChevronRight, Play } from "lucide-react";

const Slider = () => {
  const [movies, setMovies] = useState([]);
  const [currentSlide, setCurrentSlide] = useState(0);

  const pageNo = 1;

  // Fetch Movies
  const getTrendingMovies = async () => {
    try {
      const res = await fetch(
        `https://api.themoviedb.org/3/trending/movie/day?api_key=3aec63790d50f3b9fc2efb4c15a8cf99&language=en-US&page=${pageNo}`
      );

      const data = await res.json();

      setMovies(data.results.slice(0,10));
    } catch (error) {
      console.log(error);
    }
  };

  useEffect(() => {
    getTrendingMovies();
  }, []);

  // Auto Slide
  useEffect(() => {
    if (movies.length === 0) return;

    const interval = setInterval(() => {
      setCurrentSlide((prev) =>
        prev === movies.length - 1 ? 0 : prev + 1
      );
    }, 5000);

    return () => clearInterval(interval);
  }, [movies]);

  // Next Slide
  const nextSlide = () => {
    setCurrentSlide((prev) =>
      prev === movies.length - 1 ? 0 : prev + 1
    );
  };

  // Prev Slide
  const prevSlide = () => {
    setCurrentSlide((prev) =>
      prev === 0 ? movies.length - 1 : prev - 1
    );
  };

  return (
    <section className="w-full max-w-10xl min-h-screen bg-black overflow-hidden relative">
      {movies.map((movie, index) => {
        const image = `https://image.tmdb.org/t/p/original${movie.backdrop_path}`;

        return (
          <div
            key={movie.id}
            className={`absolute inset-0 transition-all duration-700 ease-in-out ${
              index === currentSlide
                ? "opacity-100 scale-100 z-10"
                : "opacity-0 scale-110 z-0"
            }`}
          >
            {/* Background Image */}
            <img
              src={image}
              alt={movie.title}
              className="w-full h-full object-cover"
            />

            {/* Dark Overlay */}
            <div className="absolute inset-0 bg-gradient-to-r from-black via-black/60 to-black/20"></div>

            {/* Content */}
            <div className="absolute bottom-16 md:bottom-24 left-5 md:left-16 max-w-2xl z-20 text-white">
              <span className="bg-red-600 text-sm px-4 py-1 rounded-full font-semibold">
                Trending Movie
              </span>

              <h1 className="text-4xl md:text-7xl font-black mt-4 leading-tight">
                {movie.title}
              </h1>

              <p className="mt-4 text-gray-300 line-clamp-3 text-sm md:text-lg">
                {movie.overview}
              </p>

              <div className="flex items-center gap-4 mt-8">
                <button className="flex items-center gap-2 bg-red-600 hover:bg-red-700 px-6 py-3 rounded-xl font-semibold transition-all duration-300">
                  <Play size={18} />
                  Watch Now
                </button>

                <button className="bg-white/10 border border-white/20 backdrop-blur-md hover:bg-white/20 px-6 py-3 rounded-xl transition-all duration-300">
                  More Info
                </button>
              </div>
            </div>
          </div>
        );
      })}

      {/* Left Arrow */}
      <button
        onClick={prevSlide}
        className="absolute left-4 top-1/2 -translate-y-1/2 z-30 bg-black/40 hover:bg-black/70 text-white p-3 rounded-full backdrop-blur-md transition-all"
      >
        <ChevronLeft size={28} />
      </button>

      {/* Right Arrow */}
      <button
        onClick={nextSlide}
        className="absolute right-4 top-1/2 -translate-y-1/2 z-30 bg-black/40 hover:bg-black/70 text-white p-3 rounded-full backdrop-blur-md transition-all"
      >
        <ChevronRight size={28} />
      </button>

      {/* Dots */}
      <div className="absolute bottom-6 left-1/2 -translate-x-1/2 z-30 flex gap-3">
        {movies.map((_, index) => (
          <button
            key={index}
            onClick={() => setCurrentSlide(index)}
            className={`h-3 rounded-full transition-all duration-300 ${
              currentSlide === index
                ? "w-10 bg-red-600"
                : "w-3 bg-white/50"
            }`}
          ></button>
        ))}
      </div>
    </section>
  );
};

export default Slider;