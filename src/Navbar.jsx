import { Link } from "react-router-dom";
import { ShoppingCart, Store } from "lucide-react";

function Navbar({ cartCount }) {

  return (
    <nav className="navbar">

      <Link to="/" className="logo">
        <Store size={25} />
        ShopMe
      </Link>

      <div className="nav-links">
        <Link to="/">Home</Link>

        <Link to="/cart" className="cart-link">
          <ShoppingCart size={21} />
          Cart
          <span className="cart-count">
            {cartCount}
          </span>
        </Link>
      </div>

    </nav>
  );
}

export default Navbar;