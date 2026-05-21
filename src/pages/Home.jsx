import ContinueWatching from "../components/ContinueWatching";
import GenreMovies from "../components/GenreMovies";
import Slider from "../components/Slider";

const HomePage = () => {
  return (
    <>
      <Slider />
      <ContinueWatching />
      <GenreMovies title="Action" genreId={28} />

      <GenreMovies title="Adventure" genreId={12} />

      <GenreMovies title="Comedy" genreId={35} />

      <GenreMovies title="Horror" genreId={27} />
    </>
  );
};

export default HomePage;
