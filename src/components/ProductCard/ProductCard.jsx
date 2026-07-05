import { Link } from "react-router-dom";
import { useCart } from "../../context/CartContext";
import "./ProductCard.css";


function ProductCard({ product }) {
  const { addToCart } = useCart();

  return (
    <div className="product-card">
      <img src={product.image} alt={product.name} />

      <div className="product-info">
        <h3>{product.name}</h3>

        <p>{product.category}</p>

        <h4>₹ {product.price}</h4>

        <p>⭐ {product.rating}</p>

        <button
          className="cart-btn"
          onClick={() => addToCart(product)}
        >
          Add to Cart
        </button>

        <Link
          className="details-btn"
          to={`/products/${product.id}`}
        >
          View Details
        </Link>
      </div>
    </div>
  );
}

export default ProductCard;