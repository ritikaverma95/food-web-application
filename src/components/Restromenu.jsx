import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { addItem, removeItem } from "./utils/cartSlice";
import { openAuthForm } from "./utils/authslice";
import Shimmer from "./Shimmer";

const RestroMenu = () => {
  const { resID } = useParams();
  const navigate = useNavigate();
  const dispatch = useDispatch();

  const [menu, setMenu] = useState([]);
  const [loading, setLoading] = useState(true);
  const [errorMsg, setErrorMsg] = useState("");
  const [showMobileCart, setShowMobileCart] = useState(false);

  const cartItems = useSelector((store) => store.cart.items);
  const user = JSON.parse(localStorage.getItem("user"));

  useEffect(() => {
    if (!resID) return;

    let isMounted = true;
    const maxAttempts = 5;
    const retryDelay = 2000;

    const fetchMenu = async () => {
      let attempts = 0;

      while (attempts < maxAttempts && isMounted) {
        attempts++;
        setLoading(true);
        setErrorMsg("");

        try {
          const res = await fetch(`/api/v1/swiggy/menu/${resID}`);
          const data = await res.json();

          if (res.status === 403) {
            setErrorMsg("Request blocked by Swiggy. Try later.");
            setLoading(false);
            return;
          }

          if (data.status === 202) {
            setErrorMsg("Menu not ready. Retrying...");
            await new Promise((r) => setTimeout(r, retryDelay));
            continue;
          }

          const cards = data.cards || [];
          if (!cards.length) {
            setErrorMsg("Menu is empty.");
            setLoading(false);
            return;
          }

          const items = [];
          cards.forEach((group) => {
            const card = group?.card?.card;
            const category = card?.title || "Others";
            const itemCards = card?.itemCards || [];
            itemCards.forEach((ic) => {
              const info = ic?.card?.info;
              if (info) items.push({ ...info, category });
            });
          });

          setMenu(items);
          setLoading(false);
          return;
        } catch (err) {
          console.error("Menu fetch error:", err);
          setErrorMsg("Failed to fetch menu.");
          setLoading(false);
          return;
        }
      }

      if (isMounted) {
        setErrorMsg("Menu not ready. Please try again later.");
        setLoading(false);
      }
    };

    fetchMenu();
    return () => { isMounted = false; };
  }, [resID]);

  const groupedMenu = menu.reduce((acc, item) => {
    const category = item.category || "Others";
    if (!acc[category]) acc[category] = [];
    acc[category].push(item);
    return acc;
  }, {});

  const totalItems = Object.values(cartItems).reduce(
    (sum, item) => sum + item.quantity, 0
  );
  const totalPrice = Object.values(cartItems).reduce(
    (sum, item) => sum + item.price * item.quantity, 0
  );

  const handleCheckout = () => {
    if (!user) {
      dispatch(openAuthForm({ isLoginMode: true })); // <-- open Header modal
    } else {
      navigate("/cart");
    }
  };

  if (loading) return <Shimmer />;
  if (errorMsg) return <p className="text-center mt-4 text-red-500">{errorMsg}</p>;

  return (
    <div className="menu-container p-4 relative">
      {Object.entries(groupedMenu).map(([category, items]) => (
        <div key={category} className="mb-8">
          <h2 className="text-2xl font-semibold mb-4">{category}</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {items.map((item) => {
              const quantity = cartItems[item.id]?.quantity || 0;
              return (
                <div key={item.id} className="flex border rounded-lg p-4 gap-4 hover:shadow-md transition">
                  {item.imageId && (
  <img
    src={item.imageId}
    alt={item.name}
    className="w-24 h-24 object-cover rounded"
    onError={(e) => (e.target.style.display = "none")} // hide if broken
  />
)}

                  <div className="flex-1">
                    <h3 className="font-medium text-lg">{item.name}</h3>
                    {item.description && <p className="text-gray-500 text-sm">{item.description}</p>}
                    {item.price !== undefined && <p className="mt-2 font-semibold">₹{item.price / 100}</p>}
                    <div className="mt-2 flex items-center gap-2">
                      <button onClick={() => dispatch(removeItem(item.id))} disabled={quantity===0} className="px-2 py-1 bg-red-500 text-white rounded hover:bg-red-600">-</button>
                      <span>{quantity}</span>
                      <button onClick={() => dispatch(addItem(item))} className="px-2 py-1 bg-green-500 text-white rounded hover:bg-green-600">+</button>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      ))}

      {/* Mobile Cart Button */}
      {totalItems > 0 && (
        <>
          <button
            className="fixed bottom-4 left-1/2 transform -translate-x-1/2 md:hidden bg-blue-500 text-white py-2 px-6 rounded-full shadow-lg z-50"
            onClick={() => setShowMobileCart(!showMobileCart)}
          >
            Cart ({totalItems})
          </button>

          <div className={`fixed bottom-0 left-0 w-full md:hidden bg-white border-t shadow-lg transition-transform duration-300 z-40 ${showMobileCart ? "translate-y-0" : "translate-y-full"}`}>
            <div className="p-4 flex flex-col items-center">
              <h3 className="font-semibold text-lg">Cart Summary</h3>
              <p>Total Items: {totalItems}</p>
              <p>Total Price: ₹{(totalPrice/100).toFixed(2)}</p>
              <button className="mt-2 w-full bg-blue-500 text-white py-2 rounded hover:bg-blue-600" onClick={handleCheckout}>Go to Checkout</button>
            </div>
          </div>
        </>
      )}

      {/* Desktop Cart Summary */}
      {totalItems > 0 && (
        <div className="hidden md:flex fixed bottom-4 right-4 bg-white border shadow-lg p-4 rounded-lg flex-col items-center z-50 w-64">
          <h3 className="font-semibold text-lg">Cart Summary</h3>
          <p>Total Items: {totalItems}</p>
          <p>Total Price: ₹{(totalPrice/100).toFixed(2)}</p>
          <button className="mt-2 w-full bg-blue-500 text-white py-2 rounded hover:bg-blue-600" onClick={handleCheckout}>Go to Checkout</button>
        </div>
      )}
    </div>
  );
};

export default RestroMenu;
