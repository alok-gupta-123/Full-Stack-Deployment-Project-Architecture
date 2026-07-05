import { Link, useParams } from "react-router-dom";
import { useCart } from "../context/CartContext";
import products from "../data/products";
import "./ProductDetails.css";

function ProductDetails() {
  const { id } = useParams();
  const { addToCart } = useCart();

  const product = products.find(
    (item) => item.id === Number(id)
  );

  if (!product) {
    return (
      <div className="container">
        <h2>Product Not Found</h2>
      </div>
    );
  }

  return (
    <section className="product-details">
      <div className="container">

        <Link
          to="/products"
          style={{
            display: "inline-block",
            marginBottom: "25px",
            fontWeight: "bold",
          }}
        >
          ← Back to Products
        </Link>

        <div className="product-container">

          <div className="product-image">
            <img
              src={product.image}
              alt={product.name}
            />
          </div>

          <div className="product-info">

            <h1>{product.name}</h1>

            <p className="category">
              {product.category}
            </p>

            <p className="description">
              {product.description}
            </p>

            <h2 className="price">
              ₹ {product.price}
            </h2>

            <p className="rating">
              ⭐ {product.rating}
            </p>

            <button
              className="detail-btn"
              onClick={() => addToCart(product)}
            >
              Add To Cart
            </button>

          </div>

        </div>

      </div>
    </section>
  );
}

export default ProductDetails;