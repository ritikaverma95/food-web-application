// utils/cartSlice.js
import { createSlice } from "@reduxjs/toolkit";

const cartSlice = createSlice({
  name: "cart",
  initialState: {
    items: {}, // Store items as { [id]: { ...itemInfo, quantity } }
  },
  reducers: {
    addItem: (state, action) => {
      const item = action.payload;
      if (state.items[item.id]) {
        state.items[item.id].quantity += 1; // Increase quantity
      } else {
        state.items[item.id] = { ...item, quantity: 1 }; // Add new item
      }
    },
    removeItem: (state, action) => {
      const id = action.payload;
      if (state.items[id]) {
        if (state.items[id].quantity > 1) {
          state.items[id].quantity -= 1; // Decrease quantity
        } else {
          delete state.items[id]; // Remove completely if quantity is 1
        }
      }
    },
    clearCart: (state) => {
      state.items = {}; // Optional: Clear entire cart
    },
  },
});

export const { addItem, removeItem, clearCart } = cartSlice.actions;
export default cartSlice.reducer;
