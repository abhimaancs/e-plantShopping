import { configureStore } from "@reduxjs/toolkit";
import cartReducer from "./CartSlice";

export const store = configureStore({
    reducer: {
        cart: cartReducer,
    },
});

// Persist the cart to localStorage whenever its state changes.
store.subscribe(() => {
    const { items } = store.getState().cart;
    localStorage.setItem("cart", JSON.stringify(items));
});
