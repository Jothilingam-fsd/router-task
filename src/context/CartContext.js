import React, { createContext, useReducer, useContext } from "react";

// Cart Context for global cart state
const CartContext = createContext(null);

/**
 * Cart reducer function to handle cart actions immutably.
 * Actions:
 * - ADD_ITEM: Add product or increase quantity if exists
 * - REMOVE_ITEM: Remove product from cart
 * - INCREASE_QUANTITY: Increase quantity of product
 * - DECREASE_QUANTITY: Decrease quantity but no less than 1
 */
const cartReducer = (state, action) => {
  switch (action.type) {
    case "ADD_ITEM": {
      const item = action.payload;
      const existingIndex = state.findIndex((i) => i.id === item.id);
      if (existingIndex !== -1) {
        // Increase quantity if already in cart
        const updatedState = state.map((i, idx) =>
          idx === existingIndex ? { ...i, quantity: i.quantity + 1 } : i
        );
        return updatedState;
      }
      // Add new item with quantity 1
      return [...state, { ...item, quantity: 1 }];
    }
    case "REMOVE_ITEM": {
      const id = action.payload;
      return state.filter((item) => item.id !== id);
    }
    case "INCREASE_QUANTITY": {
      const id = action.payload;
      return state.map((item) =>
        item.id === id ? { ...item, quantity: item.quantity + 1 } : item
      );
    }
    case "DECREASE_QUANTITY": {
      const id = action.payload;
      return state.map((item) => {
        if (item.id === id) {
          const newQuantity = item.quantity - 1;
          return { ...item, quantity: newQuantity < 1 ? 1 : newQuantity };
        }
        return item;
      });
    }
    default:
      return state;
  }
};

/**
 * CartProvider component to wrap app and provide cart state and dispatch.
 */
export const CartProvider = ({ children }) => {
  const [cart, dispatch] = useReducer(cartReducer, []);

  return (
    <CartContext.Provider value={{ cart, dispatch }}>
      {children}
    </CartContext.Provider>
  );
};

/**
 * Custom hook to consume CartContext easily.
 */
export const useCart = () => {
  const context = useContext(CartContext);
  if (!context) {
    throw new Error("useCart must be used within a CartProvider");
  }
  return context;
};
