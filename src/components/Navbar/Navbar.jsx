import { Link, NavLink } from "react-router-dom";
import { useState } from "react";
import { useCart } from "../../context/CartContext";
import "./Navbar.css";

function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  const { cart } = useCart();

  const totalItems = cart.reduce(
    (sum, item) => sum + item.quantity,
    0
  );

  return (
    <header className="navbar">
      <div className="container nav-container">
        <Link to="/" className="logo">
          ShopEase
        </Link>

        <button
          className="menu-btn"
          onClick={() => setMenuOpen(!menuOpen)}
        >
          ☰
        </button>

        <nav className={menuOpen ? "nav active" : "nav"}>
          <NavLink to="/">Home</NavLink>

          <NavLink to="/products">Products</NavLink>

          <NavLink to="/about">About</NavLink>

          <NavLink to="/cart">
            🛒 Cart ({totalItems})
          </NavLink>
        </nav>
      </div>
    </header>
  );
}

export default Navbar;