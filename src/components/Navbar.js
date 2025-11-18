import React from "react";
import { NavLink } from "react-router-dom";

/**
 * Navbar component with navigation links to Products and Cart pages.
 * Uses NavLink to apply active styles to the current route.
 */
const Navbar = () => {
  const baseLinkClasses =
    "text-gray-300 hover:text-white px-3 py-2 rounded-md text-sm font-medium";

  const activeLinkClasses = "bg-gray-900 text-white";

  return (
    <nav className="bg-gray-800">
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between h-14">
          <div className="flex space-x-4">
            <NavLink
              to="/"
              className={({ isActive }) =>
                isActive
                  ? `${baseLinkClasses} ${activeLinkClasses}`
                  : baseLinkClasses
              }
              end
              aria-label="Products"
            >
              Products
            </NavLink>
            <NavLink
              to="/cart"
              className={({ isActive }) =>
                isActive
                  ? `${baseLinkClasses} ${activeLinkClasses}`
                  : baseLinkClasses
              }
              aria-label="Cart"
            >
              Cart
            </NavLink>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
