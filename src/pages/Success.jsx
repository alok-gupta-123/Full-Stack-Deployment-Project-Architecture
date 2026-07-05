import { Link } from "react-router-dom";

function Success() {
  return (
    <div
      className="container"
      style={{
        textAlign: "center",
        padding: "80px 0",
      }}
    >
      <h1>🎉 Order Placed Successfully!</h1>

      <p style={{ margin: "20px 0" }}>
        Thank you for shopping with ShopEase.
      </p>

      <Link
        to="/products"
        style={{
          background: "#16a34a",
          color: "white",
          padding: "14px 28px",
          borderRadius: "8px",
          display: "inline-block",
        }}
      >
        Continue Shopping
      </Link>
    </div>
  );
}

export default Success;