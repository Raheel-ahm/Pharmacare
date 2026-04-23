import React, { useContext, useState } from 'react';
import { CartContext } from '../context/CartContext';
import axios from 'axios';

const Checkout = () => {
  const { cartItems, total, clearCart } = useContext(CartContext);
  const [form, setForm] = useState({ name: '', phone: '', email: '', address: '', payment: 'cod' });
  const [loading, setLoading] = useState(false);

  const handleChange = e => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async e => {
    e.preventDefault();
    if (cartItems.length === 0) return alert("Cart is empty!");

    setLoading(true);
    try {
      await axios.post("http://localhost:5000/api/order", {
        items: cartItems.map(i => ({ name: i.name, price: i.price, quantity: i.quantity })),
        deliveryDetails: form
      });
      alert("Order placed successfully!");
      clearCart();
      setForm({ name: '', phone: '', email: '', address: '', payment: 'cod' });
    } catch (err) {
      console.error(err);
      alert("Failed to place order");
    }
    setLoading(false);
  };

  return (
    <div className="container my-5">
      <h2 className="text-center mb-4">Checkout</h2>
      <div className="row g-4">
        <div className="col-lg-7">
          <div className="card shadow-sm border-0">
            <div className="card-body">
              <h5 className="fw-bold mb-3">Delivery Details</h5>
              <form onSubmit={handleSubmit}>
                <div className="mb-3">
                  <label className="form-label fw-semibold">Full Name</label>
                  <input
                    className="form-control"
                    name="name"
                    required
                    value={form.name}
                    onChange={handleChange}
                  />
                </div>
                <div className="mb-3">
                  <label className="form-label fw-semibold">Phone</label>
                  <input
                    className="form-control"
                    name="phone"
                    required
                    value={form.phone}
                    onChange={handleChange}
                  />
                </div>
                <div className="mb-3">
                  <label className="form-label fw-semibold">Email</label>
                  <input
                    type="email"
                    className="form-control"
                    name="email"
                    value={form.email}
                    onChange={handleChange}
                  />
                </div>
                <div className="mb-3">
                  <label className="form-label fw-semibold">Address</label>
                  <textarea
                    className="form-control"
                    rows="3"
                    name="address"
                    required
                    value={form.address}
                    onChange={handleChange}
                  ></textarea>
                </div>
                <div className="mb-3">
                  <label className="form-label fw-semibold">Payment Method</label>
                  <select
                    className="form-select"
                    name="payment"
                    value={form.payment}
                    onChange={handleChange}
                  >
                    <option value="cod">Cash on Delivery</option>
                    <option value="card">Card (coming soon)</option>
                  </select>
                </div>
                <div className="d-flex justify-content-between align-items-center mt-4 mb-3">
                  <span className="fw-bold fs-5">Total:</span>
                  <span className="fw-bold fs-5 text-primary">PKR {total + 170}</span>
                </div>
                <button
                  className="btn btn-primary w-100 py-2 rounded-pill"
                  type="submit"
                  disabled={loading}
                >
                  {loading ? "Placing Order..." : "Place Order"}
                </button>
              </form>
            </div>
          </div>
        </div>

        <div className="col-lg-5">
          <div className="card shadow-sm border-0">
            <div className="card-body">
              <h5 className="fw-bold mb-3">Order Summary</h5>
              {cartItems.map(item => (
                <div key={item.id} className="d-flex justify-content-between align-items-center mb-2">
                  <div>
                    <p className="mb-0 fw-semibold">{item.name}</p>
                    <small className="text-muted">Qty: {item.quantity}</small>
                  </div>
                  <span className="fw-semibold">PKR {item.price * item.quantity}</span>
                </div>
              ))}
              <hr />
              <div className="d-flex justify-content-between text-muted mb-1">
                <span>Subtotal</span>
                <span>PKR {total}</span>
              </div>
              <div className="d-flex justify-content-between text-muted mb-1">
                <span>Delivery</span>
                <span>PKR 120</span>
              </div>
              <div className="d-flex justify-content-between text-muted mb-3">
                <span>Service Fee</span>
                <span>PKR 50</span>
              </div>
              <div className="d-flex justify-content-between align-items-center fw-bold fs-5">
                <span>Total</span>
                <span className="text-primary">PKR {total + 170}</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Checkout;
