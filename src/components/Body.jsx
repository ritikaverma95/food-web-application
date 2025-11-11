import Restro from "./Restro";
import { useEffect, useState } from "react";
import Shimmer from "./Shimmer";
import { Link } from "react-router-dom";
import useOnlineStatus from "./utils/useOnlineStatus";
import { mockRestaurants } from "./utils/mockrestaurant";

const quickSearch = [
  { name: "Pizza", image: "https://res.cloudinary.com/dmg9clz9w/image/upload/01908cad-d5a0-7769-aaf4-88a2d30e92b2_ttp11c.jpg" },
  { name: "Burger", image: "https://res.cloudinary.com/dmg9clz9w/image/upload/crispy-comte-cheesburgers-FT-RECIPE0921-6166c6552b7148e8a8561f7765ddf20b_pmh5od.jpg" },
  { name: "Indian", image: "https://res.cloudinary.com/dmg9clz9w/image/upload/instant-pot-rajma-masala-featured_qyvpi0.jpg" },
  { name: "Biryani", image: "https://res.cloudinary.com/dmg9clz9w/image/upload/Vegetable-Dum-Biryani-recipe_ueqcjf.jpg" },
  { name: "Chinese", image: "https://res.cloudinary.com/dmg9clz9w/image/upload/a1ccb6d0-30e6-43eb-a599-d8e6e7d840d1_mn6nle.jpg" },
  { name: "Dessert", image: "https://res.cloudinary.com/dmg9clz9w/image/upload/mocha-cheesecake-featured_i419br.jpg" },
];

const Body = () => {
  const [restaurantList, setRestaurantList] = useState([]);
  const [filteredList, setFilteredList] = useState([]);
  const [searchText, setSearchText] = useState("");
  const [suggestions, setSuggestions] = useState([]);
  const [activeSuggestion, setActiveSuggestion] = useState(0);
  const onlineStatus = useOnlineStatus();

  useEffect(() => {
    const fetchData = async () => {
      try {
        const useMock = true;
        if (useMock) {
          setRestaurantList(mockRestaurants);
          setFilteredList(mockRestaurants);
          return;
        }
        const response = await fetch("/api/restaurants?lat=29.69230&lng=76.98600");
        if (!response.ok) throw new Error(`HTTP error ${response.status}`);
        const json = await response.json();

        const cards = json?.data?.cards || [];
        let allRestaurants = [];
        cards.forEach((card) => {
          const restaurants = card?.card?.card?.gridElements?.infoWithStyle?.restaurants;
          if (Array.isArray(restaurants)) allRestaurants = [...allRestaurants, ...restaurants];
        });

        const uniqueRestaurants = [];
        const seenIds = new Set();
        allRestaurants.forEach((restaurant) => {
          const id = restaurant?.info?.id;
          if (id && !seenIds.has(id)) {
            seenIds.add(id);
            uniqueRestaurants.push(restaurant);
          }
        });

        setRestaurantList(uniqueRestaurants);
        setFilteredList(uniqueRestaurants);
      } catch (err) {
        console.error("Fetch error:", err);
      }
    };

    fetchData();
  }, []);

  if (onlineStatus === false) {
    return (
      <div className="text-center py-20 text-xl font-semibold text-red-600">
        ⚠️ Looks like you're offline. Please check your internet connection.
      </div>
    );
  }

  if (restaurantList.length === 0) return <Shimmer />;

  const handleSearch = (text) => {
    const input = text || searchText;

    if (!input) {
      setFilteredList(restaurantList);
      setSuggestions([]);
      return;
    }

    const matches = restaurantList.filter((restaurant) => {
      const nameMatch = restaurant.info?.name
        ?.toLowerCase()
        .includes(input.toLowerCase());
      const cuisineMatch = restaurant.info?.cuisines?.some((c) =>
        c.toLowerCase().includes(input.toLowerCase())
      );
      return nameMatch || cuisineMatch;
    });

    setFilteredList(matches.length ? matches : restaurantList.slice(0, 8));

    // Update suggestions for dropdown
    const suggestionNames = [
      ...new Set(
        restaurantList
          .map((r) => r.info?.name)
          .filter((n) => n?.toLowerCase().includes(input.toLowerCase()))
      ),
    ].slice(0, 5); // show max 5 suggestions
    setSuggestions(suggestionNames);
    setActiveSuggestion(0);
  };

  const handleTopRated = () => {
    const topRated = restaurantList.filter(
      (restaurant) => parseFloat(restaurant.info?.avgRating) > 4
    );
    setFilteredList(topRated);
    setSuggestions([]);
  };

  return (
    <div className="body min-h-screen flex flex-col bg-gradient-to-b from-orange-50 to-white relative">
      {/* Search & Filter Bar */}
      <div className="sticky top-0 z-10 bg-white/90 backdrop-blur-sm shadow-sm py-3 px-4 flex flex-wrap justify-center gap-2 sm:gap-3 items-center border-b border-gray-200">
        <div className="relative w-44 sm:w-56 lg:w-72">
          <input
            type="text"
            placeholder="Search restaurant..."
            value={searchText}
            onChange={(e) => {
              setSearchText(e.target.value);
              handleSearch(e.target.value);
            }}
            onKeyDown={(e) => {
              if (!suggestions.length) return;
              if (e.key === "ArrowDown") {
                e.preventDefault();
                setActiveSuggestion((prev) => (prev + 1) % suggestions.length);
              } else if (e.key === "ArrowUp") {
                e.preventDefault();
                setActiveSuggestion((prev) => (prev - 1 + suggestions.length) % suggestions.length);
              } else if (e.key === "Enter") {
                e.preventDefault();
                const selected = suggestions[activeSuggestion];
                setSearchText(selected);
                handleSearch(selected);
                setSuggestions([]);
              } else if (e.key === "Escape") {
                setSuggestions([]);
              }
            }}
            className="w-full p-2 border rounded-md shadow-sm focus:ring-2 focus:ring-orange-400 outline-none transition"
          />

          {/* Suggestions Dropdown */}
          {suggestions.length > 0 && (
            <ul className="absolute top-full left-0 w-full bg-white border border-gray-200 shadow-md rounded-md mt-1 z-20">
              {suggestions.map((name, idx) => {
                const startIndex = name.toLowerCase().indexOf(searchText.toLowerCase());
                const endIndex = startIndex + searchText.length;

                return (
                  <li
                    key={idx}
                    onClick={() => {
                      setSearchText(name);
                      handleSearch(name);
                      setSuggestions([]);
                    }}
                    className={`px-3 py-2 cursor-pointer ${
                      idx === activeSuggestion ? "bg-orange-100" : "hover:bg-orange-50"
                    }`}
                  >
                    {startIndex >= 0 ? (
                      <>
                        {name.slice(0, startIndex)}
                        <span className="font-semibold">{name.slice(startIndex, endIndex)}</span>
                        {name.slice(endIndex)}
                      </>
                    ) : (
                      name
                    )}
                  </li>
                );
              })}
            </ul>
          )}
        </div>

        <button
          onClick={() => handleSearch()}
          className="px-3 py-1.5 bg-orange-500 text-white rounded-md font-semibold hover:bg-orange-600 active:scale-95 transition"
        >
          🔍 Search
        </button>
        <button
          onClick={handleTopRated}
          className="px-3 py-1.5 bg-gray-200 text-gray-700 rounded-md font-semibold hover:bg-gray-300 active:scale-95 transition"
        >
          ⭐ Top Rated
        </button>
      </div>

      {/* Quick Search */}
      <div className="my-4">
        <h3 className="text-lg font-semibold mb-2 text-center">💡 What's on your mind?</h3>
        <div className="flex flex-wrap justify-center gap-3">
          {quickSearch.map((item) => (
            <div
              key={item.name}
              onClick={() => {
                setSearchText(item.name);
                handleSearch(item.name);
              }}
              className="cursor-pointer flex flex-col items-center w-20 sm:w-24 p-2 bg-white rounded-lg shadow hover:scale-105 transition"
            >
              <img
                src={item.image}
                alt={item.name}
                className="h-16 w-16 object-cover rounded-full mb-1"
              />
              <span className="text-xs text-center">{item.name}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Restaurant Grid */}
   {/* Restaurant Grid */}
<div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-8 px-6 py-8 bg-gradient-to-b from-orange-50 to-orange-100">
  {filteredList.map((restaurant) => {
    const id = restaurant?.info?.id;
    if (!id) return null;
    return (
      <Link
        key={id}
        to={`/restaurants/${id}`}
        className="transform transition duration-300 hover:scale-105"
      >
        <div className="bg-white rounded-2xl shadow-md hover:shadow-xl overflow-hidden border border-gray-100 transition-all">
          <img
            src={restaurant?.info?.cloudinaryImageId}
            alt={restaurant?.info?.name}
            className="h-44 w-full object-cover rounded-t-2xl"
          />
          <div className="p-4">
            <h3 className="font-semibold text-lg text-gray-900 truncate">{restaurant?.info?.name}</h3>
            <p className="text-sm text-gray-600 mt-1 truncate">
              {restaurant?.info?.cuisines?.join(", ")}
            </p>

            <div className="flex items-center justify-between mt-3 text-sm text-gray-700">
              <span className="flex items-center gap-1 text-yellow-500 font-medium">
                ⭐ {restaurant?.info?.avgRating}
              </span>
              <span className="font-medium text-gray-800">
                {restaurant?.info?.costForTwo}
              </span>
            </div>

            <p className="mt-1 text-xs text-gray-500">{restaurant?.info?.sla?.deliveryTime}</p>
          </div>
        </div>
      </Link>
    );
  })}
</div>

      {/* Empty State */}
      {filteredList.length === 0 && (
        <div className="text-center py-20 text-lg text-gray-600">
          😔 No restaurants found. Try searching something else.
        </div>
      )}

      {/* Footer */}
      {/* Footer */}
<footer className="bg-gray-900 text-white text-center py-8 mt-auto border-t border-gray-700">
  <h2 className="text-2xl font-bold tracking-wide">🍴 TastyTrolly</h2>
  <p className="text-gray-300 mt-2 max-w-md mx-auto px-4">
    Discover and enjoy your favorite food anytime, anywhere. Explore top restaurants,
    cuisines, and dishes from the comfort of your home.
  </p>

  <div className="mt-4 flex justify-center gap-5 text-gray-400 text-sm sm:text-base">
    <a href="/about" className="hover:text-orange-400 transition">About</a>
    <a href="/contact" className="hover:text-orange-400 transition">Contact</a>
    <a href="/privacy" className="hover:text-orange-400 transition">Privacy</a>
    <a href="/terms" className="hover:text-orange-400 transition">Terms</a>
    <a href="/faq" className="hover:text-orange-400 transition">FAQ</a>
  </div>

  <div className="mt-6 flex justify-center gap-5">
    <a href="https://www.facebook.com" target="_blank" rel="noreferrer">
      <i className="fab fa-facebook-f text-gray-400 hover:text-orange-400 text-xl"></i>
    </a>
    <a href="https://www.instagram.com" target="_blank" rel="noreferrer">
      <i className="fab fa-instagram text-gray-400 hover:text-orange-400 text-xl"></i>
    </a>
    <a href="https://www.twitter.com" target="_blank" rel="noreferrer">
      <i className="fab fa-twitter text-gray-400 hover:text-orange-400 text-xl"></i>
    </a>
    <a href="https://www.youtube.com" target="_blank" rel="noreferrer">
      <i className="fab fa-youtube text-gray-400 hover:text-orange-400 text-xl"></i>
    </a>
  </div>

  <p className="text-gray-500 mt-6 text-sm">
    © {new Date().getFullYear()} <span className="text-orange-400 font-semibold">TastyTrolly</span>.  
    Made with ❤️ by <span className="font-semibold">Rahul & Ritika</span>.
  </p>

  <p className="text-gray-600 text-xs mt-2">
    Crafted using ReactJS, Tailwind CSS, and Laravel — bringing food and technology together 🍽️
  </p>
</footer>

    </div>
  );
};

export default Body;
