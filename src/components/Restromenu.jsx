import { useState, useEffect } from "react";
import { useParams } from "react-router-dom";
import Shimmer from "./shimmer";
import { useDispatch, useSelector } from "react-redux";
import { addItem } from "./utils/cartSlice";

const Restromenu = () => {
  const [resInfo, setResInfo] = useState(null);
  const { resID } = useParams(); // restaurantId from URL
  const dispatch = useDispatch();
  const cartItems = useSelector((store) => store.cart.items); // object of items

  useEffect(() => {
    fetchMenu();
  }, [resID]);

  const fetchMenu = async () => {
    try {
      const response = await fetch(
        `https://www.swiggy.com/dapi/menu/pl?page-type=REGULAR_MENU&complete-menu=true&lat=28.6139&lng=77.2090&restaurantId=${resID}&catalog_qa=undefined&submitAction=ENTER`
      );
      const json = await response.json();
      setResInfo(json.data);
    } catch (error) {
      console.error("Fetch error:", error);
    }
  };

  // Dispatch item to Redux store
  const handleAddItem = (item) => {
    dispatch(addItem(item));
  };

  if (!resInfo) return <Shimmer />;

  const restaurantCard = resInfo.cards?.find((card) => card.card?.card?.info);

  if (!restaurantCard) return <p>Restaurant Info Not Found</p>;

  const { name, cuisines = [], cloudinaryImageId, costForTwoMessage, avgRating, totalRatingsString } =
    restaurantCard.card.card.info;

  const regularCards =
    resInfo.cards?.find((card) => card.groupedCard)?.groupedCard?.cardGroupMap?.REGULAR?.cards || [];

  const categories = regularCards.filter((c) => c.card?.card?.title && c.card?.card?.itemCards);

  const IMG_CDN_URL =
    "https://media-assets.swiggy.com/swiggy/image/upload/fl_lossy,f_auto,q_auto,w_300,h_200,c_fit/";
  const PLACEHOLDER_IMG = "https://via.placeholder.com/300x200?text=No+Image";

  return (
    <div className="menu p-5">
      {/* Restaurant Info */}
      <h1 className="text-2xl font-bold">{name}</h1>
      <p className="text-gray-600">{cuisines.join(", ")}</p>
      {cloudinaryImageId && (
        <img src={IMG_CDN_URL + cloudinaryImageId} alt={name} className="w-60 h-40 rounded-md my-3" />
      )}
      <p>{costForTwoMessage}</p>
      <p>⭐ {avgRating}</p>
      <p>{totalRatingsString}</p>

      {/* Menu with Accordion */}
      <h2 className="text-xl font-semibold mt-5">Menu</h2>

      {categories.map((cat, idx) => (
        <Accordion
          key={idx}
          title={cat.card.card.title}
          items={cat.card.card.itemCards}
          IMG_CDN_URL={IMG_CDN_URL}
          PLACEHOLDER_IMG={PLACEHOLDER_IMG}
          handleAddItem={handleAddItem}
          cartItems={cartItems}
        />
      ))}
    </div>
  );
};

// Accordion Component
const Accordion = ({ title, items, IMG_CDN_URL, PLACEHOLDER_IMG, handleAddItem, cartItems }) => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="border rounded-md mb-4 shadow-sm">
      <div className="flex justify-between items-center bg-gray-100 px-4 py-2 cursor-pointer" onClick={() => setIsOpen(!isOpen)}>
        <h3 className="font-semibold">
          {title} ({items.length})
        </h3>
        <span>{isOpen ? "▲" : "▼"}</span>
      </div>

      {isOpen && (
        <div className="p-4 space-y-4">
          {items.map((item) => {
            const info = item.card.info;
            const imgSrc = info.imageId ? IMG_CDN_URL + info.imageId : PLACEHOLDER_IMG;
            const quantity = cartItems[info.id]?.quantity || 0; // get quantity from Redux

            return (
              <div key={info.id} className="flex justify-between items-center border-b pb-3">
                <div>
                  <h4 className="font-semibold">{info.name}</h4>
                  <p className="text-gray-600">₹{(info.price || info.defaultPrice) / 100}</p>
                </div>
                <button
                  className="bg-blue-500 text-white px-3 py-1 rounded"
                  onClick={() => handleAddItem(info)}
                >
                  {quantity > 0 ? `Add (${quantity})` : "Add to Cart"}
                </button>
                <img src={imgSrc} alt={info.name} className="w-20 h-16 rounded object-cover" />
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
};

export default Restromenu;