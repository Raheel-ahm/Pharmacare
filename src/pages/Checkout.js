import React, { useContext, useState, useEffect } from 'react';
import { CartContext } from '../context/CartContext';
import { useAuth } from '../context/AuthContext';
import API_URL from '../config/api';

const Checkout = () => {
  const { cartItems, total, clearCart } = useContext(CartContext);
  const { user } = useAuth();
  const [form, setForm] = useState({ name: '', phone: '', email: '', address: '', payment: 'cod' });
  const [loading, setLoading] = useState(false);

  const [statusMessage, setStatusMessage] = useState(null);
  const [isError, setIsError] = useState(false);

  useEffect(() => {
    if (user) {
      setForm(prev => ({
        ...prev,
        name: user.name || prev.name,
        email: user.email || prev.email,
        phone: user.phone || prev.phone
      }));
    }
  }, [user]);

  const handleChange = e => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async e => {
    e.preventDefault();
    setStatusMessage(null);

    if (cartItems.length === 0) {
      setStatusMessage("Cart is empty!");
      setIsError(true);
      setTimeout(() => setStatusMessage(null), 3000);
      return;
    }

    setLoading(true);
    try {
      const res = await fetch(`${API_URL}/api/order`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({
          items: cartItems.map(i => ({ name: i.name, price: i.price, quantity: i.quantity })),
          deliveryDetails: form
        })
      });
      if (!res.ok) {
        throw new Error("Failed to place order");
      }
      setStatusMessage("Order placed successfully!");
      setIsError(false);
      clearCart();
      setForm({ name: user?.name || '', phone: user?.phone || '', email: user?.email || '', address: '', payment: 'cod' });
      setTimeout(() => setStatusMessage(null), 3000);
    } catch (err) {
      console.error(err);
      setStatusMessage("Failed to place order");
      setIsError(true);
      setTimeout(() => setStatusMessage(null), 3000);
    }
    setLoading(false);
  };

  return (
    <div className="container my-5">
      <h2 className="text-center mb-4">Checkout</h2>
      
      {statusMessage && (
        <div className={`alert ${isError ? 'alert-danger' : 'alert-success'} text-center`} role="alert">
          {statusMessage}
        </div>
      )}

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
                    placeholder="Enter your full name"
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
                    placeholder="Enter your phone number"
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
                    placeholder="Enter your email address"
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
                    placeholder="Enter your complete delivery address"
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
