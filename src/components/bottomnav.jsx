import { NavLink } from "react-router-dom";
import { useCart } from "../context/cartcontext";

const tabs = [
  { to: "/", label: "Home", icon: "fa-solid fa-house", end: true },
  { to: "/products", label: "Shop", icon: "fa-solid fa-bag-shopping" },
  { to: "/favourites", label: "Saved", icon: "fa-regular fa-heart" },
  { to: "/cart", label: "Cart", icon: "fa-solid fa-cart-shopping", cart: true },
];

function BottomNav() {
  const { totalCount } = useCart();

  return (
    <nav className="tabbar" aria-label="Quick navigation">
      {tabs.map((tab) => (
        <NavLink
          key={tab.to}
          to={tab.to}
          end={tab.end}
          className={({ isActive }) => (isActive ? "tab active" : "tab")}
        >
          <span className="tab-icon">
            <i className={tab.icon}></i>
            {tab.cart && totalCount > 0 && (
              <span key={totalCount} className="cart-badge">
                {totalCount}
              </span>
            )}
          </span>
          <span className="tab-label">{tab.label}</span>
        </NavLink>
      ))}
    </nav>
  );
}

export default BottomNav;