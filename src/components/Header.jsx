import { useState } from "react";
import { Menu, X } from "lucide-react";
import { Link } from "react-router-dom";
import useOnlineStatus from "./utils/useOnlineStatus";
import { useSelector } from "react-redux";

const Header = () => {
  const [isOpen, setIsOpen] = useState(false); // mobile menu toggle
  const [isLoggedIn, setIsLoggedIn] = useState(false); // login state
  const [showLoginForm, setShowLoginForm] = useState(false); // login modal visibility
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const onlineStatus = useOnlineStatus();

  const cartItems = useSelector((store) => store.cart.items || []);
  const cartCount = Array.isArray(cartItems)
    ? cartItems.length
    : Object.values(cartItems).reduce(
        (acc, item) => acc + (item.quantity || 0),
        0
      );

  const toggleMenu = () => setIsOpen(!isOpen);

  const handleLogin = (e) => {
    e.preventDefault();
    if (username && password) {
      setIsLoggedIn(true);
      setShowLoginForm(false);
      alert(`Welcome, ${username}!`);
      setUsername("");
      setPassword("");
    } else {
      alert("Please enter both username and password.");
    }
  };

  const handleLogout = () => {
    setIsLoggedIn(false);
    alert("Logged out successfully!");
  };

  return (
    <>
      {/* Header */}
      <header className="bg-white shadow-md sticky top-0 z-50">
        <div className="flex justify-between items-center px-8 py-4">
          {/* Logo */}
          <div className="flex items-center gap-2">
            <img
              src="https://i.pinimg.com/564x/79/59/ab/7959ab638a6d29a3120cc1508046ed9d.jpg"
              alt="logo"
              className="w-14 h-14 rounded-full object-cover"
            />
            <span className="text-2xl font-bold text-gray-800">TastyTrolly</span>
          </div>

          {/* Desktop Nav */}
          <nav className="hidden md:flex items-center space-x-6 font-medium text-gray-700">
            <li className="list-none">Online: {onlineStatus ? "✅" : "🔴"}</li>
            <li className="list-none">
              <Link to="/">Home</Link>
            </li>
            <li className="list-none">
              <Link to="/About">About</Link>
            </li>
            <li className="list-none">
              <Link to="/Cart">Cart - ({cartCount})</Link>
            </li>
            <li className="list-none">
              <Link to="/Grocery">Grocery</Link>
            </li>
            <li className="list-none">
              <Link to="/Contact">Contact</Link>
            </li>
            <li className="list-none">
              {!isLoggedIn ? (
                <button
                  className="bg-red-500 text-white px-4 py-1 rounded hover:bg-red-600 transition"
                  onClick={() => setShowLoginForm(true)}
                >
                  Login
                </button>
              ) : (
                <button
                  className="bg-gray-700 text-white px-4 py-1 rounded hover:bg-gray-800 transition"
                  onClick={handleLogout}
                >
                  Logout
                </button>
              )}
            </li>
          </nav>

          {/* Mobile Menu Toggle */}
          <div className="md:hidden flex items-center">
            <button onClick={toggleMenu}>
              {isOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        {isOpen && (
          <nav className="md:hidden px-8 pb-4 space-y-4 font-medium text-gray-700">
            <ul className="space-y-2">
              <li>
                <Link to="/" onClick={toggleMenu}>
                  Home
                </Link>
              </li>
              <li>
                <Link to="/About" onClick={toggleMenu}>
                  About
                </Link>
              </li>
              <li>
                <Link to="/Cart" onClick={toggleMenu}>
                  Cart - ({cartCount})
                </Link>
              </li>
              <li>
                <Link to="/Grocery" onClick={toggleMenu}>
                  Grocery
                </Link>
              </li>
              <li>
                <Link to="/Contact" onClick={toggleMenu}>
                  Contact
                </Link>
              </li>
            </ul>
            {!isLoggedIn ? (
              <button
                className="mt-2 bg-red-500 text-white px-4 py-1 rounded hover:bg-red-600 transition"
                onClick={() => {
                  setShowLoginForm(true);
                  toggleMenu();
                }}
              >
                Login
              </button>
            ) : (
              <button
                className="mt-2 bg-gray-700 text-white px-4 py-1 rounded hover:bg-gray-800 transition"
                onClick={() => {
                  handleLogout();
                  toggleMenu();
                }}
              >
                Logout
              </button>
            )}
          </nav>
        )}
      </header>

      {/* Login Modal */}
      {showLoginForm && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex justify-center items-center z-50">
          <div className="bg-white p-6 rounded-lg shadow-lg w-80 relative">
            <button
              className="absolute top-2 right-3 text-xl text-gray-600 hover:text-black"
              onClick={() => setShowLoginForm(false)}
            >
              ✕
            </button>
            <h2 className="text-xl font-bold mb-4 text-center text-gray-800">
              Login
            </h2>
            <form onSubmit={handleLogin} className="flex flex-col space-y-3">
              <input
                type="text"
                placeholder="Username"
                className="border border-gray-300 px-3 py-2 rounded focus:outline-none focus:ring-2 focus:ring-blue-500"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                required
              />
              <input
                type="password"
                placeholder="Password"
                className="border border-gray-300 px-3 py-2 rounded focus:outline-none focus:ring-2 focus:ring-blue-500"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
              />
              <button
                type="submit"
                className="bg-blue-500 text-white py-2 rounded hover:bg-blue-600 transition"
              >
                Login
              </button>
            </form>
          </div>
        </div>
      )}
    </>
  );
};

export default Header;
