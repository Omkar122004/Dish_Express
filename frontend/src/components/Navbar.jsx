import { Link } from "react-router-dom";

function Navbar() {
  return (
    <nav
      className="
        absolute
        top-0
        left-0
        w-full
        z-50
        bg-black/20
        backdrop-blur-md
        text-white
      "
    >
      <div className="w-full px-3 md:px-6 py-4 flex items-center justify-between">
        {/* Logo */}
        <Link to="/" className="flex items-center gap-3">
          <span className="text-4xl">🍔</span>

          <h1 className="text-2xl md:text-4xl font-bold">Dish Express</h1>
        </Link>

        {/* Menu */}
        <div className="flex items-center gap-4 md:gap-8">
          <Link to="/" className="hover:text-orange-400 transition font-medium">
            Home
          </Link>

          <Link
            to="/login"
            className="hover:text-orange-400 transition font-medium"
          >
            Login
          </Link>

          <button
            className="
              bg-orange-500
              hover:bg-orange-600
              transition
              px-6
              py-2
              rounded-full
              font-semibold
              shadow-lg
            "
          >
            Sign In
          </button>
        </div>
      </div>
    </nav>
  );
}

export default Navbar;
