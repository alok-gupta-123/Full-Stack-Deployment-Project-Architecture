import { useState } from "react";
import { useNavigate } from "react-router-dom";
import "./Checkout.css";

function Checkout() {
  const navigate = useNavigate();

  const [form, setForm] = useState({
    name: "",
    email: "",
    address: "",
  });

  function handleChange(e) {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  }

  function handleSubmit(e) {
    e.preventDefault();

    navigate("/success");
  }

  return (
    <section className="checkout-page">

      <div className="container checkout-container">

        <h1>Checkout</h1>

        <form onSubmit={handleSubmit}>

          <input
            type="text"
            name="name"
            placeholder="Full Name"
            required
            value={form.name}
            onChange={handleChange}
          />

          <input
            type="email"
            name="email"
            placeholder="Email Address"
            required
            value={form.email}
            onChange={handleChange}
          />

          <textarea
            name="address"
            placeholder="Shipping Address"
            required
            rows="5"
            value={form.address}
            onChange={handleChange}
          />

          <button type="submit">
            Place Order
          </button>

        </form>

      </div>

    </section>
  );
}

export default Checkout;