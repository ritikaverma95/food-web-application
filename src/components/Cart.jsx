import { useSelector, useDispatch } from "react-redux";
import { useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { removeItem } from "./utils/cartSlice";
import { openAuthForm } from "./utils/authslice";

const Cart = () => {
  const cartItems = useSelector((store) => Object.values(store.cart.items)); // convert object to array
  const dispatch = useDispatch();
  const navigate = useNavigate();

  // ✅ Check if user is logged in
  const user = JSON.parse(localStorage.getItem("user"));

  useEffect(() => {
    if (!user) {
      // If user not logged in → open login modal + redirect to home
      dispatch(openAuthForm({ isLoginMode: true }));
      navigate("/body"); // redirect to homepage (or use navigate(-1) to go back)
    }
  }, [user, dispatch, navigate]);

  const handleRemoveItem = (itemId) => {
    dispatch(removeItem(itemId));
  };

  return (
    <div className="p-5">
      <h1 className="text-2xl font-bold mb-4">CART</h1>
      {cartItems.length === 0 ? (
        <p>Your cart is empty</p>
      ) : (
        <>
          <div className="space-y-4">
            <ItemList items={cartItems} handleRemoveItem={handleRemoveItem} />
          </div>

          {/* ✅ Checkout Button */}
          <div className="mt-6 flex justify-center">
            <button
              className="bg-blue-500 hover:bg-blue-600 text-white px-6 py-2 rounded font-semibold"
              onClick={() => navigate("/checkout")}
            >
              Proceed to Checkout
            </button>
          </div>
        </>
      )}
    </div>
  );
};
const ItemList = ({ items, handleRemoveItem }) => {
  const PLACEHOLDER_IMG =
    "https://res.cloudinary.com/dmg9clz9w/image/upload/v1730000000/default-food.jpg"; // upload one in your Cloudinary

  return (
    <>
      {items.map((item) => (
        <div
          key={item.id}
          className="flex justify-between items-center border-b pb-2"
        >
          <div>
            <h4 className="font-semibold">{item.name}</h4>
            <p className="text-gray-600">
              ₹{(item.price || item.defaultPrice) / 100} × {item.quantity}
            </p>
          </div>

          <div className="flex items-center gap-2">
            <button
              className="bg-red-500 text-white px-3 py-1 rounded"
              onClick={() => handleRemoveItem(item.id)}
            >
              Remove
            </button>

            {item.imageId ? (
              <img
                src={item.imageId}
                alt={item.name}
                className="w-20 h-16 rounded object-cover"
                onError={(e) => (e.target.src = PLACEHOLDER_IMG)}
              />
            ) : (
              <img
                src={PLACEHOLDER_IMG}
                alt="No Image"
                className="w-20 h-16 rounded object-cover opacity-80"
              />
            )}
          </div>
        </div>
      ))}
    </>
  );
};
export default Cart;
