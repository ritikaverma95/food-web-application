import { useSelector, useDispatch } from "react-redux";
import { removeItem } from "./utils/cartSlice";

const Cart = () => {
  const cartItems = useSelector((store) => Object.values(store.cart.items)); // convert object to array
  const dispatch = useDispatch();

  const handleRemoveItem = (itemId) => {
    dispatch(removeItem(itemId));
  };

  return (
    <div className="p-5">
      <h1 className="text-2xl font-bold mb-4">CART</h1>
      {cartItems.length === 0 ? (
        <p>Your cart is empty</p>
      ) : (
        <div className="space-y-4">
          <ItemList items={cartItems} handleRemoveItem={handleRemoveItem} />
        </div>
      )}
    </div>
  );
};

const ItemList = ({ items, handleRemoveItem }) => {
  const IMG_CDN_URL =
    "https://media-assets.swiggy.com/swiggy/image/upload/fl_lossy,f_auto,q_auto,w_300,h_200,c_fit/";
  const PLACEHOLDER_IMG =
    "https://via.placeholder.com/100x80?text=No+Image";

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
              ₹{(item.price || item.defaultPrice) / 100} x {item.quantity}
            </p>
          </div>
          <div className="flex items-center gap-2">
            <button
              className="bg-red-500 text-white px-3 py-1 rounded"
              onClick={() => handleRemoveItem(item.id)}
            >
              Remove
            </button>
            <img
              src={item.imageId ? IMG_CDN_URL + item.imageId : PLACEHOLDER_IMG}
              alt={item.name}
              className="w-20 h-16 rounded object-cover"
            />
          </div>
        </div>
      ))}
    </>
  );
};

export default Cart;
