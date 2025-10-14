import Restro from "./Restro";
import { useEffect, useState } from "react";
import Shimmer from "./shimmer";
import { Link } from "react-router-dom";
import useOnlineStatus from "./utils/useOnlineStatus";

const Body = () => {
  const [restaurantList, setRestaurantList] = useState([]);
  const [filteredList, setFilteredList] = useState([]);
  const [searchText, setSearchText] = useState("");
  const onlineStatus = useOnlineStatus();

  useEffect(() => {
    const fetchData = async () => {
      try {
        const response = await fetch("/api"); // Vite proxy
        const json = await response.json();

        const cards = json?.data?.cards || [];
        let allRestaurants = [];

        cards.forEach((card) => {
          const restaurants =
            card?.card?.card?.gridElements?.infoWithStyle?.restaurants;
          if (Array.isArray(restaurants)) {
            allRestaurants = [...allRestaurants, ...restaurants];
          }
        });

        // Remove duplicates by restaurant ID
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
    return <h1>Looks like you're offline. Please check your internet connection.</h1>;
  }

  if (restaurantList.length === 0) {
    return <Shimmer />;
  }

  const handleSearch = () => {
    const filtered = restaurantList.filter((restaurant) =>
      restaurant.info?.name?.toLowerCase().includes(searchText.toLowerCase())
    );
    setFilteredList(filtered);
  };

  const handleTopRated = () => {
    const topRated = restaurantList.filter(
      (restaurant) => parseFloat(restaurant.info?.avgRating) > 4
    );
    setFilteredList(topRated);
  };

  return (
    <div className="body">
      {/* Search & Filters */}
      <div className="bg-gray-100 p-2 space-x-2">
        <input
          type="text"
          placeholder="Search restaurant"
          value={searchText}
          onChange={(e) => setSearchText(e.target.value)}
        />
        <button onClick={handleSearch}>Search</button>
        <button
          className="cursor-pointer bg-blur-100 text-black px-3 py-1 rounded hover:bg-blue-200 transition"
          onClick={handleTopRated}
        >
          Top Rated Restaurants
        </button>
      </div>

      {/* Restaurant Cards */}
      <div className="flex flex-wrap justify-center gap-5 p-5">
        {filteredList.map((restaurant) => {
          const id = restaurant?.info?.id;
          if (!id) return null; // skip invalid data
          return (
            <Link key={id} to={`/restaurants/${id}`}>
              <Restro restData={restaurant} />
            </Link>
          );
        })}
      </div>

      {/* Footer */}
      <footer className="bg-gray-900 text-white text-center py-6 mt-10">
        <h2 className="text-xl font-bold">🍴 TastyTrolly – Food Web</h2>
        <p className="mt-2 text-gray-300">
          Discover the best food around you, explore restaurant menus, and enjoy tasty bites anytime.
        </p>
        <p className="mt-2 text-sm text-gray-400">
          © {new Date().getFullYear()} TastyTrolly. All rights reserved.
        </p>
      </footer>
    </div>
  );
};

export default Body;
