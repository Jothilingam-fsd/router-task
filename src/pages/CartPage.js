import React from "react";
import { useCart } from "../context/CartContext";

/**
 * CartPage component shows all cart items with quantity controls,
 * per-item total, subtotal, 10% discount, and final total price.
 */
const CartPage = () => {
  const { cart, dispatch } = useCart();

  /**
   * Calculate subtotal price of all items in cart.
   * @returns {number}
   */
  const subtotal = cart.reduce(
    (acc, item) => acc + item.price * item.quantity,
    0
  );

  const discount = subtotal * 0.1;
  const total = subtotal - discount;

  /**
   * Handle increasing item quantity.
   * @param {number} id Product ID
   */
  const increaseQuantity = (id) => {
    dispatch({ type: "INCREASE_QUANTITY", payload: id });
  };

  /**
   * Handle decreasing item quantity, not less than 1.
   * @param {number} id Product ID
   */
  const decreaseQuantity = (id) => {
    dispatch({ type: "DECREASE_QUANTITY", payload: id });
  };

  /**
   * Handle removing item from cart.
   * @param {number} id Product ID
   */
  const removeItem = (id) => {
    dispatch({ type: "REMOVE_ITEM", payload: id });
  };

  if (cart.length === 0) {
    return (
      <div
        className="text-center text-gray-600"
        role="status"
        aria-live="polite"
      >
        Your cart is empty.
      </div>
    );
  }

  return (
    <section aria-label="Shopping Cart">
      <h1 className="text-2xl font-semibold mb-6 text-center">Your Cart</h1>
      <div className="space-y-6">
        {cart.map((item) => (
          <article
            key={item.id}
            className="bg-white rounded-lg shadow-md p-4 flex flex-col sm:flex-row sm:items-center sm:justify-between"
          >
            <div className="flex items-center space-x-4 flex-grow">
              <img
                src={item.image}
                alt={item.title}
                className="w-20 h-20 object-contain"
                loading="lazy"
              />
              <div className="flex flex-col">
                <h2 className="font-semibold text-lg">{item.title}</h2>
                <p className="text-green-700 font-bold">
                  Unit Price: ${item.price.toFixed(2)}
                </p>
              </div>
            </div>
            <div className="mt-4 sm:mt-0 flex items-center space-x-4">
              <div className="flex items-center border rounded">
                <button
                  type="button"
                  onClick={() => decreaseQuantity(item.id)}
                  aria-label={`Decrease quantity of ${item.title}`}
                  className="px-3 py-1 text-lg font-bold text-gray-700 hover:bg-gray-200 disabled:opacity-50 disabled:cursor-not-allowed"
                  disabled={item.quantity <= 1}
                >
                  −
                </button>
                <span
                  className="px-4 py-1 border-x select-none"
                  aria-live="polite"
                  aria-atomic="true"
                >
                  {item.quantity}
                </span>
                <button
                  type="button"
                  onClick={() => increaseQuantity(item.id)}
                  aria-label={`Increase quantity of ${item.title}`}
                  className="px-3 py-1 text-lg font-bold text-gray-700 hover:bg-gray-200"
                >
                  +
                </button>
              </div>
              <p className="font-semibold text-lg w-28 text-right">
                ${ (item.price * item.quantity).toFixed(2) }
              </p>
              <button
                type="button"
                onClick={() => removeItem(item.id)}
                aria-label={`Remove ${item.title} from cart`}
                className="text-red-600 hover:text-red-800 font-semibold"
              >
                Remove
              </button>
            </div>
          </article>
        ))}
      </div>
      <hr className="my-6 border-gray-300" />
      <div className="max-w-md mx-auto space-y-2 text-right">
        <div className="flex justify-between text-lg font-semibold">
          <span>Subtotal:</span>
          <span>${subtotal.toFixed(2)}</span>
        </div>
        <div className="flex justify-between text-lg font-semibold text-green-700">
          <span>Discount (10%):</span>
          <span>−${discount.toFixed(2)}</span>
        </div>
        <div className="flex justify-between text-xl font-bold">
          <span>Total:</span>
          <span>${total.toFixed(2)}</span>
        </div>
      </div>
    </section>
  );
};

export default CartPage;
