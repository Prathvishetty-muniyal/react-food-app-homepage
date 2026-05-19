import Burger from "../../assets/burger.jpg";
import { Link } from "react-router-dom";

function Section1() {
  return (
    <section className="bg-gradient-to-r from-gray-900 via-black to-gray-900 min-h-screen flex items-center px-6 md:px-16 py-14 overflow-hidden">

      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-16 items-center w-full">

        {/* Left Image */}
        <div className="relative flex justify-center">

          <img
            src={Burger}
            alt="Hero Burger"
            className="w-full max-w-xl drop-shadow-[0_20px_40px_rgba(255,193,7,0.4)] hover:scale-105 transition duration-500"
          />

          {/* Price Badge */}
          <div className="absolute top-6 left-6 bg-yellow-400 w-32 h-32 rounded-full flex flex-col items-center justify-center shadow-2xl border-4 border-white animate-bounce">

            <h4 className="text-sm font-bold text-black uppercase tracking-wide">
              Only
            </h4>

            <h2 className="text-4xl font-extrabold text-black">
              $6.99
            </h2>

          </div>

        </div>

        {/* Right Content */}
        <div className="text-center lg:text-left">

          <p className="text-yellow-400 uppercase tracking-[6px] font-semibold mb-4">
            Crispy & Delicious
          </p>

          <h1 className="text-white text-8xl md:text-7xl font-extrabold leading-tight">
            New Burger
          </h1>

          <h2 className="text-yellow-400 text-4xl md:text-6xl font-bold mt-3">
            With Onion
          </h2>

          <p className="text-gray-300 pt-6 pb-10 text-lg leading-9 max-w-xl">
            Feugiat primis ligula risus auctor laoreet augue egestas mauris
            viverra tortor in iaculis pretium at magna mauris ipsum primis
            rhoncus feugiat.
          </p>

          <div className="flex flex-col sm:flex-row gap-5 justify-center lg:justify-start">

            <Link
              to="/"
              className="bg-yellow-400 text-black px-10 py-4 rounded-full font-bold text-lg hover:bg-yellow-300 hover:scale-105 transition duration-300 shadow-xl"
            >
              Order Now
            </Link>

           

          </div>

        </div>

      </div>

    </section>
  );
}

export default Section1;