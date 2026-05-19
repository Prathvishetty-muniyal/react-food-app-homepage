import brger from "../../assets/brger.jpeg";
import cart from "../../assets/cart.png";

function Header() {
  return (
    <header className="sticky top-0 z-50 bg-white/90 backdrop-blur-md shadow-lg px-6 md:px-14 py-4">

      <div className="max-w-7xl mx-auto flex justify-between items-center">

        {/* Logo */}
        <div>
          <img
            src={brger}
            alt="Burger Logo"
            className="w-36 md:w-17 hover:scale-105 transition duration-300"
          />
        </div>

        {/* Navbar */}
        <nav>

          <ul className="flex items-center gap-4 md:gap-8 text-gray-700 text-sm md:text-lg font-semibold">

            <li className="cursor-pointer hover:text-yellow-500 relative group transition duration-300">
              Home
              <span className="absolute left-0 -bottom-1 w-0 h-1 bg-yellow-400 transition-all duration-300 group-hover:w-full"></span>
            </li>

            <li className="cursor-pointer hover:text-yellow-500 relative group transition duration-300">
              About
              <span className="absolute left-0 -bottom-1 w-0 h-1 bg-yellow-400 transition-all duration-300 group-hover:w-full"></span>
            </li>

            <li className="cursor-pointer hover:text-yellow-500 relative group transition duration-300">
              Our Menu
              <span className="absolute left-0 -bottom-1 w-0 h-1 bg-yellow-400 transition-all duration-300 group-hover:w-full"></span>
            </li>

            <li className="cursor-pointer hover:text-yellow-500 relative group transition duration-300">
              Shop
              <span className="absolute left-0 -bottom-1 w-0 h-1 bg-yellow-400 transition-all duration-300 group-hover:w-full"></span>
            </li>

            <li className="cursor-pointer hover:text-yellow-500 relative group transition duration-300">
              Blog
              <span className="absolute left-0 -bottom-1 w-0 h-1 bg-yellow-400 transition-all duration-300 group-hover:w-full"></span>
            </li>

            <li className="cursor-pointer hover:text-yellow-500 relative group transition duration-300">
              Contact
              <span className="absolute left-0 -bottom-1 w-0 h-1 bg-yellow-400 transition-all duration-300 group-hover:w-full"></span>
            </li>

            {/* Cart */}
            <li className="cursor-pointer bg-yellow-400 p-3 rounded-full hover:bg-yellow-500 hover:scale-110 transition duration-300 shadow-md">
              <img
                src={cart}
                alt="Cart"
                className="w-5 h-5"
              />
            </li>

          </ul>

        </nav>

      </div>

    </header>
  );
}

export default Header;