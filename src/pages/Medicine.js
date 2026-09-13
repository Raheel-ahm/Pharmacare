import React, { useContext, useState, useEffect } from 'react';
import { CartContext } from '../context/CartContext';
import API_URL from '../config/api';

const Medicine = () => {
  const { addToCart } = useContext(CartContext);
  const [message, setMessage] = useState('');
  const [medicines, setMedicines] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // Fetch products from the backend API
  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const res = await fetch(`${API_URL}/api/product`);
        if (!res.ok) {
          throw new Error('Failed to fetch medicines');
        }
        const data = await res.json();
        // Map backend data to match the card layout
        const products = (data.data || []).map((p) => ({
          id: p._id,
          name: p.name,
          description: p.description,
          price: p.price,
          image: p.image,
          category: p.category,
          discount: p.discount,
          inStock: p.inStock,
        }));
        setMedicines(products);
        setLoading(false);
      } catch (err) {
        console.error(err);
        setError('Failed to load products. Please try again later.');
        setLoading(false);
      }
    };

    fetchProducts();
  }, []);

  const handleAddToCart = (med) => {
    addToCart(med);
    setMessage(`${med.name} added to cart!`);
    setTimeout(() => setMessage(''), 2500);
  };

  return (
    <div className="container my-5">
      <h2 className="mb-4 text-center">Medicines & Health Essentials</h2>

      {message && (
        <div className="alert alert-success text-center" role="alert">
          {message}
        </div>
      )}

      {loading && (
        <div className="text-center my-5">
          <div className="spinner-border text-primary" role="status">
            <span className="visually-hidden">Loading...</span>
          </div>
          <p className="text-muted mt-2">Loading products...</p>
        </div>
      )}

      {error && (
        <div className="alert alert-danger text-center" role="alert">
          <i className="bi bi-exclamation-triangle me-2"></i>
          {error}
        </div>
      )}

      {!loading && !error && medicines.length === 0 && (
        <div className="text-center my-5">
          <i className="bi bi-box-seam fs-1 text-muted"></i>
          <h5 className="mt-3">No products available</h5>
          <p className="text-muted">Check back later for new arrivals.</p>
        </div>
      )}

      <div className="row g-4">
        {medicines.map(med => (
          <div key={med.id} className="col-12 col-sm-6 col-md-4 col-lg-3">
            <div className="card h-100 shadow-sm border-0">
              {med.discount > 0 && (
                <span
                  className="badge bg-danger position-absolute top-0 start-0 m-2"
                  style={{ zIndex: 2 }}
                >
                  {med.discount}% OFF
                </span>
              )}
              <img
                src={med.image}
                className="card-img-top"
                alt={med.name}
                style={{ height: '180px', objectFit: 'cover' }}
              />
              <div className="card-body d-flex flex-column">
                <h5 className="card-title fw-bold">{med.name}</h5>
                <p className="card-text text-muted flex-grow-1">{med.description}</p>
                {med.category && (
                  <span className="badge bg-light text-dark mb-2" style={{ width: 'fit-content' }}>
                    {med.category}
                  </span>
                )}
                <p className="fw-semibold text-primary">PKR {med.price}</p>
                <button
                  className="btn btn-primary mt-auto rounded-pill"
                  onClick={() => handleAddToCart(med)}
                  disabled={!med.inStock}
                >
                  {med.inStock ? 'Add to Cart' : 'Out of Stock'}
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Medicine;
