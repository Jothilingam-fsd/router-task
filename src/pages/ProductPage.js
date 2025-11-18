import React, { useEffect, useState } from "react";
import { useCart } from "../context/CartContext";

/**
 * Fetches products from Fake Store API and displays them in a responsive grid.
 * Allows adding/removing products to/from cart with buttons.
 */
const ProductPage = () => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const { cart, dispatch } = useCart();

  // Fetch products on mount
  useEffect(() => {
    let isMounted = true;
    const fetchProducts = async () => {
      setLoading(true);
      setError(null);
      try {
        const res = await fetch("https://fakestoreapi.com/products");
        if (!res.ok) {
          throw new Error(`Failed to fetch products: ${res.status}`);
        }
        const data = await res.json();
        if (isMounted) {
          setProducts(data);
        }
      } catch (err) {
        if (isMounted) setError(err.message);
      } finally {
        if (isMounted) setLoading(false);
      }
    };
    fetchProducts();
    return () => {
      isMounted = false;
    };
  }, []);

  /**
   * Check if a product is in the cart.
   * @param {number} id Product ID
   * @returns {boolean}
   */
  const isInCart = (id) => cart.some((item) => item.id === id);

  /**
   * Handle add or remove product from cart depending on presence.
   * @param {object} product Product object
   */
  const toggleCart = (product) => {
    if (isInCart(product.id)) {
      dispatch({ type: "REMOVE_ITEM", payload: product.id });
    } else {
      dispatch({ type: "ADD_ITEM", payload: product });
    }
  };

  /**
   * Truncate text to specified length and append ellipsis if longer.
   * @param {string} text Text to truncate
   * @param {number} maxLength Maximum length allowed
   * @returns {string}
   */
  const truncate = (text, maxLength) => {
    if (!text) return "";
    return text.length > maxLength
      ? text.slice(0, maxLength).trim() + "..."
      : text;
  };

  if (loading) {
    return (
      <div className="text-center text-gray-600" role="status" aria-live="polite">
        Loading products...
      </div>
    );
  }

  if (error) {
    return (
      <div
        className="text-center text-red-600"
        role="alert"
        aria-live="assertive"
      >
        Error loading products: {error}
      </div>
    );
  }

  return (
    <section aria-label="Product List">
      <h1 className="text-2xl font-semibold mb-6 text-center">Products</h1>
      {products.length === 0 ? (
        <p className="text-center text-gray-500">No products available.</p>
      ) : (
        <div className="grid gap-6 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
          {products.map((product) => {
            const inCart = isInCart(product.id);
            return (
              <article
                key={product.id}
                className="bg-white rounded-lg shadow-md flex flex-col"
              >
                <img
                  src={product.image}
                  alt={product.title}
                  loading="lazy"
                  className="object-contain h-48 w-full p-4"
                />
                <div className="px-4 pb-4 flex-grow flex flex-col">
                  <h2
                    className="font-semibold text-lg mb-1 truncate"
                    title={product.title}
                  >
                    {truncate(product.title, 50)}
                  </h2>
                  <p className="text-green-700 font-bold mb-2">
                    ${product.price.toFixed(2)}
                  </p>
                  <p className="text-gray-600 text-sm mb-4 flex-grow">
                    {truncate(product.description, 100)}
                  </p>
                  <button
                    type="button"
                    onClick={() => toggleCart(product)}
                    className={`mt-auto px-4 py-2 rounded font-semibold transition-colors focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 ${
                      inCart
                        ? "bg-red-600 hover:bg-red-700 text-white"
                        : "bg-indigo-600 hover:bg-indigo-700 text-white"
                    }`}
                    aria-pressed={inCart}
                    aria-label={
                      inCart
                        ? `Remove ${product.title} from cart`
                        : `Add ${product.title} to cart`
                    }
                  >
                    {inCart ? "Remove from Cart" : "Add to Cart"}
                  </button>
                </div>
              </article>
            );
          })}
        </div>
      )}
    </section>
  );
};

export default ProductPage;
