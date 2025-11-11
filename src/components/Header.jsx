import { useState, useEffect } from "react";
import { Menu, X } from "lucide-react";
import { Link } from "react-router-dom";
import { useSelector, useDispatch } from "react-redux";
import API from "../api";
import useOnlineStatus from "./utils/useOnlineStatus";
import { openAuthForm, closeAuthForm, setLoginMode } from "./utils/authslice";

const Header = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [authMessage, setAuthMessage] = useState("");

  const showAuthForm = useSelector((store) => store.auth.showAuthForm);
  const isLoginMode = useSelector((store) => store.auth.isLoginMode);
  const dispatch = useDispatch();

  const onlineStatus = useOnlineStatus();
  const cartItems = useSelector((store) => store.cart.items || []);
  const cartCount = Array.isArray(cartItems)
    ? cartItems.length
    : Object.values(cartItems).reduce((acc, item) => acc + (item.quantity || 0), 0);

  const toggleMenu = () => setIsOpen(!isOpen);

  useEffect(() => {
    const storedUser = JSON.parse(localStorage.getItem("user"));
    if (storedUser) setIsLoggedIn(true);
  }, []);

  const handleAuth = async (e) => {
    e.preventDefault();
    if (!username || !password) return alert("Enter username and password.");

    try {
      let res;
      if (isLoginMode) {
        res = await API.post("/login", { username, password });
        setAuthMessage(`Welcome back, ${res.data.user.username}!`);
      } else {
        res = await API.post("/users", { username, password });
        if (res.data.message.includes("User exists")) {
          res = await API.post("/login", { username, password });
          setAuthMessage(`Welcome back, ${res.data.user.username}!`);
        } else {
          setAuthMessage(`Registration successful! Welcome, ${res.data.user.username}!`);
        }
      }

      localStorage.setItem("user", JSON.stringify(res.data.user));
      setIsLoggedIn(true);
      dispatch(closeAuthForm());
      setUsername("");
      setPassword("");
    } catch (err) {
      console.error(err);
      alert(err.response?.data?.message || "Action failed. Please try again.");
    }
  };

  const handleLogout = () => {
    localStorage.removeItem("user");
    setIsLoggedIn(false);
    setAuthMessage("");
    alert("Logged out successfully!");
  };

  return (
    <>
      {/* Header */}
      <header className="bg-white shadow-md sticky top-0 z-50">
        <div className="flex justify-between items-center px-8 py-4">
          <div className="flex items-center gap-2">
            <img
              src="https://i.pinimg.com/564x/79/59/ab/7959ab638a6d29a3120cc1508046ed9d.jpg"
              alt="logo"
              className="w-14 h-14 rounded-full object-cover"
            />
            <span className="text-2xl font-bold text-gray-800">TastyTrolly</span>
          </div>

          <nav className="hidden md:flex items-center space-x-6 font-medium text-gray-700">
            <li className="list-none">Online: {onlineStatus ? "✅" : "🔴"}</li>
            <li className="list-none"><Link to="/body">Home</Link></li>
            <li className="list-none"><Link to="/About">About</Link></li>
            <li className="list-none"><Link to="/cart">Cart - ({cartCount})</Link></li>
            <li className="list-none"><Link to="/Contact">Contact</Link></li>
            <li className="list-none">
              {!isLoggedIn ? (
                <button
                  className="bg-red-500 text-white px-4 py-1 rounded hover:bg-red-600 transition"
                  onClick={() => dispatch(openAuthForm({ isLoginMode: true }))}
                >
                  Login / Register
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
        </div>
      </header>

      {/* Login/Register Modal */}
      {showAuthForm && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex justify-center items-center z-50">
          <div className="bg-white p-6 rounded-lg shadow-lg w-80 relative">
            <button
              className="absolute top-2 right-3 text-xl text-gray-600 hover:text-black"
              onClick={() => dispatch(closeAuthForm())}
            >
              ✕
            </button>

            <h2 className="text-xl font-bold mb-2 text-center text-gray-800">
              {isLoginMode ? "Login" : "Register"}
            </h2>

            {authMessage && (
              <p className="text-green-600 text-center mb-2">{authMessage}</p>
            )}

            <form onSubmit={handleAuth} className="flex flex-col space-y-3">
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
                {isLoginMode ? "Login" : "Register"}
              </button>
            </form>

            <p className="mt-2 text-center text-gray-600 text-sm">
              {isLoginMode ? "Don't have an account?" : "Already have an account?"}{" "}
              <button
                className="text-blue-500 hover:underline"
                onClick={() => dispatch(setLoginMode(!isLoginMode))}
              >
                {isLoginMode ? "Register" : "Login"}
              </button>
            </p>
          </div>
        </div>
      )}
    </>
  );
};

export default Header;
