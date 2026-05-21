import { Link } from "react-router-dom";
import Logo from "../assets/movie.png";

const Footer = () => {
  return (
    <footer className="w-full bg-black text-white py-10 border-t border-white/10">
      <div className="max-w-10xl mx-auto px-4">
        
        {/* Top */}
        <div className="flex flex-col md:flex-row items-center justify-between gap-6 border-b border-white/10 pb-6">
          
          {/* Logo */}
          <Link to="/" className="flex items-center gap-3">
                    <img
                      src={Logo}
                      alt="Logo"
                      className="w-32"
                    />
          
                  </Link>

          {/* Links */}
          <div className="flex items-center gap-6 text-gray-300 flex-wrap justify-center">
            <Link to="/" className="hover:text-red-500 transition-all">
              Home
            </Link>

            <Link
              to="/movies"
              className="hover:text-red-500 transition-all"
            >
              Movies
            </Link>

            <Link
              to="/tvshows"
              className="hover:text-red-500 transition-all"
            >
              TV Shows
            </Link>

            <Link
              to="/mylist"
              className="hover:text-red-500 transition-all"
            >
              My List
            </Link>
          </div>

          {/* Social Text */}
          <div className="flex items-center gap-4 text-gray-300">
            <a
              href="https://instagram.com"
              target="_blank"
              rel="noreferrer"
              className="hover:text-red-500 transition-all"
            >
              Instagram
            </a>

            <a
              href="https://twitter.com"
              target="_blank"
              rel="noreferrer"
              className="hover:text-red-500 transition-all"
            >
              Twitter
            </a>

            <a
              href="https://youtube.com"
              target="_blank"
              rel="noreferrer"
              className="hover:text-red-500 transition-all"
            >
              YouTube
            </a>
          </div>
        </div>

        {/* Bottom */}
        <div className="text-center text-gray-500 mt-6 text-sm">
          © 2026 MovieFlix. All Rights Reserved.
        </div>
      </div>
    </footer>
  );
};

export default Footer;