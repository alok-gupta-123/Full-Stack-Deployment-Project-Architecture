import { Link } from "react-router-dom";
import { useCart } from "../context/CartContext";
import "./Cart.css";

function Cart() {
  const {
    cart,
    increaseQuantity,
    decreaseQuantity,
    removeFromCart,
  } = useCart();

  const total = cart.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );

  return (
    <section className="cart-page">

      <div className="container">

        <h1>Shopping Cart</h1>

        {cart.length === 0 ? (
          <div className="empty-cart">

            <h2>Your cart is empty.</h2>

            <Link to="/products" className="shop-btn">
              Continue Shopping
            </Link>

          </div>
        ) : (
          <>
            <div className="cart-items">

              {cart.map((item) => (
                <div
                  key={item.id}
                  className="cart-card"
                >
                  <img
                    src={item.image}
                    alt={item.name}
                  />

                  <div className="cart-info">

                    <h3>{item.name}</h3>

                    <p>{item.category}</p>

                    <h4>₹ {item.price}</h4>

                  </div>

                  <div className="quantity">

                    <button
                      onClick={() =>
                        decreaseQuantity(item.id)
                      }
                    >
                      -
                    </button>

                    <span>{item.quantity}</span>

                    <button
                      onClick={() =>
                        increaseQuantity(item.id)
                      }
                    >
                      +
                    </button>

                  </div>

                  <button
                    className="remove-btn"
                    onClick={() =>
                      removeFromCart(item.id)
                    }
                  >
                    Remove
                  </button>

                </div>
              ))}

            </div>

            <div className="cart-summary">

              <h2>Total : ₹ {total}</h2>

              <Link
                to="/checkout"
                className="checkout-btn"
              >
                Proceed to Checkout
              </Link>

            </div>

          </>
        )}

      </div>

    </section>
  );
}

export default Cart;