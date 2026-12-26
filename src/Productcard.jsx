import { Link } from "react-router-dom";
import { ShoppingCart } from "lucide-react";

function ProductCard({ product, addToCart }) {

  return (

    <div className="product-card">

      <Link
        to={`/product/${product.id}`}
        className="product-image"
      >
        <img
          src={product.image}
          alt={product.title}
        />
      </Link>

      <div className="product-info">

        <p className="category">
          {product.category}
        </p>

        <h3>{product.title}</h3>

        <div className="product-bottom">

          <h4>${product.price}</h4>

          <button
            type="button"
            onClick={() => addToCart(product)}
            className="add-btn"
            aria-label={`Add ${product.title} to cart`}
          >
            <ShoppingCart size={17} />
            Add
          </button>

        </div>

      </div>

    </div>

  );
}

export default ProductCard;