import React, { useContext } from 'react';
import { CartContext } from '../context/CartContext';
import { Link } from 'react-router-dom';

const Cart = () => {
  const { cartItems, removeFromCart, increaseQuantity, decreaseQuantity, total } = useContext(CartContext);

  return (
    <div className="container my-5">
      <h2 className="text-center mb-4">Your Cart</h2>

      {cartItems.length === 0 ? (
        <div className="text-center mt-5">
          <i className="bi bi-cart-x fs-1 text-muted"></i>
          <h4 className="mt-3">Your cart is empty</h4>
          <p className="text-muted">Add medicines to get started.</p>
          <Link to="/medicine" className="btn btn-primary mt-2">Browse Medicines</Link>
        </div>
      ) : (
        <div className="row">
          <div className="col-lg-8">
            <div className="card shadow-sm border-0 mb-4">
              <div className="card-body">
                <table className="table align-middle">
                  <thead>
                    <tr>
                      <th>Medicine</th>
                      <th className="text-center">Qty</th>
                      <th className="text-end">Price</th>
                      <th></th>
                    </tr>
                  </thead>
                  <tbody>
                    {cartItems.map(item => (
                      <tr key={item.id}>
                        <td>
                          <div className="d-flex align-items-center gap-3">
                            <div className="placeholder-pill">
                              <i className="bi bi-capsule text-primary fs-3"></i>
                            </div>
                            <div>
                              <p className="fw-semibold mb-1">{item.name}</p>
                              <small className="text-muted">Strip of {item.quantity * 10} tablets</small>
                            </div>
                          </div>
                        </td>
                        <td className="text-center">
                          <div className="d-flex justify-content-center align-items-center gap-2">
                            <button className="btn btn-sm btn-outline-secondary" onClick={() => decreaseQuantity(item.id)}>-</button>
                            <span className="fw-semibold">{item.quantity}</span>
                            <button className="btn btn-sm btn-outline-secondary" onClick={() => increaseQuantity(item.id)}>+</button>
                          </div>
                        </td>
                        <td className="text-end fw-semibold">PKR {item.price * item.quantity}</td>
                        <td className="text-end">
                          <button className="btn btn-sm btn-danger" onClick={() => removeFromCart(item.id)}>
                            <i className="bi bi-trash"></i>
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>

          <div className="col-lg-4">
            <div className="card shadow-sm border-0 h-100">
              <div className="card-body d-flex flex-column">
                <h5 className="fw-bold mb-3">Order Summary</h5>
                <div className="d-flex justify-content-between mb-2">
                  <span className="text-muted">Subtotal</span>
                  <span className="fw-semibold">PKR {total}</span>
                </div>
                <div className="d-flex justify-content-between mb-2">
                  <span className="text-muted">Delivery</span>
                  <span className="fw-semibold">PKR 120</span>
                </div>
                <div className="d-flex justify-content-between mb-3">
                  <span className="text-muted">Service Fee</span>
                  <span className="fw-semibold">PKR 50</span>
                </div>
                <hr />
                <div className="d-flex justify-content-between align-items-center mb-3">
                  <span className="fw-bold">Total</span>
                  <span className="fw-bold text-primary">PKR {total + 170}</span>
                </div>
                <Link to="/checkout" className="btn btn-primary w-100 rounded-pill py-2 mt-auto">
                  <i className="bi bi-bag-check me-2"></i>Proceed to Checkout
                </Link>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Cart;
