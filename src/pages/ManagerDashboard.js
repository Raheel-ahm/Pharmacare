import React, { useState, useEffect, useCallback } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import API_URL from '../config/api';

const API = `${API_URL}/api`;

const ManagerDashboard = () => {
  const { user, token, logout } = useAuth();
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState('overview');
  const [sidebarOpen, setSidebarOpen] = useState(true);

  // Data states
  const [products, setProducts] = useState([]);
  const [orders, setOrders] = useState([]);
  const [loadingData, setLoadingData] = useState(true);

  // Form states
  const [showProductForm, setShowProductForm] = useState(false);
  const [editingProduct, setEditingProduct] = useState(null);
  const [productForm, setProductForm] = useState({
    name: '', description: '', price: '', category: '', image: '', inStock: true, stock: 10, discount: 0
  });

  const headers = { Authorization: `Bearer ${token}` };

  const fetchData = useCallback(async () => {
    setLoadingData(true);
    try {
      const [prodRes, orderRes] = await Promise.all([
        fetch(`${API}/product`), // These are public GET routes, token isn't strictly required
        fetch(`${API}/order`),
      ]);
      if (!prodRes.ok || !orderRes.ok) {
        throw new Error('Failed to fetch dashboard data');
      }
      const prodData = await prodRes.json();
      const orderData = await orderRes.json();
      setProducts(prodData.data || []);
      setOrders(orderData.data || []);
    } catch (err) {
      console.error('Failed to fetch data:', err);
    } finally {
      setLoadingData(false);
    }
  }, []); // removed token from deps since we don't need it for GET

  useEffect(() => {
    if (!user || (user.role !== 'manager' && user.role !== 'admin')) {
      navigate('/login');
      return;
    }
    fetchData();
  }, [user, navigate, fetchData]);

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  // ─── Product CRUD ───
  const resetProductForm = () => {
    setProductForm({ name: '', description: '', price: '', category: '', image: '', inStock: true, stock: 10, discount: 0 });
    setEditingProduct(null);
    setShowProductForm(false);
  };

  const handleProductSubmit = async (e) => {
    e.preventDefault();
    try {
      const url = editingProduct ? `${API}/product/${editingProduct._id}` : `${API}/product`;
      const method = editingProduct ? 'PUT' : 'POST';
      const res = await fetch(url, {
        method,
        headers: {
          'Content-Type': 'application/json',
          ...headers
        },
        body: JSON.stringify(productForm)
      });
      const data = await res.json();
      if (!res.ok) {
        throw new Error(data.message || 'Failed to save product');
      }
      fetchData();
      resetProductForm();
    } catch (err) {
      alert(err.message || 'Failed to save product');
    }
  };

  const editProduct = (product) => {
    setProductForm({
      name: product.name,
      description: product.description,
      price: product.price,
      category: product.category || '',
      image: product.image || '',
      inStock: product.inStock,
      stock: product.stock !== undefined ? product.stock : 10,
      discount: product.discount || 0,
    });
    setEditingProduct(product);
    setShowProductForm(true);
  };

  const deleteProduct = async (id) => {
    if (!window.confirm('Are you sure you want to delete this product?')) return;
    try {
      const res = await fetch(`${API}/product/${id}`, {
        method: 'DELETE',
        headers
      });
      if (!res.ok) {
        throw new Error('Failed to delete product');
      }
      fetchData();
    } catch (err) {
      alert(err.message || 'Failed to delete product');
    }
  };

  // ─── Order actions ───
  const updateOrderStatus = async (id, status) => {
    try {
      const res = await fetch(`${API}/order/${id}`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
          ...headers
        },
        body: JSON.stringify({ status })
      });
      if (!res.ok) {
        throw new Error('Failed to update order');
      }
      fetchData();
    } catch (err) {
      alert(err.message || 'Failed to update order');
    }
  };

  const deleteOrder = async (id) => {
    if (!window.confirm('Delete this order?')) return;
    try {
      const res = await fetch(`${API}/order/${id}`, {
        method: 'DELETE',
        headers
      });
      if (!res.ok) {
        throw new Error('Failed to delete order');
      }
      fetchData();
    } catch (err) {
      alert(err.message || 'Failed to delete order');
    }
  };

  // ─── Stats ───
  const totalRevenue = orders.reduce((sum, o) => {
    if (o.status === 'Cancelled') return sum;
    const orderTotal = (o.items || []).reduce((s, item) => s + (item.price * item.quantity), 0);
    return sum + orderTotal;
  }, 0);

  const lowStockProducts = products.filter(p => p.stock < 5 || !p.inStock);
  const lowStockCount = lowStockProducts.length;

  const sidebarItems = [
    { id: 'overview', label: 'Overview', icon: 'activity' },
    { id: 'inventory', label: 'Inventory', icon: 'box' },
    { id: 'orders', label: 'Orders', icon: 'shopping-cart' },
  ];

  const getStatusColor = (status) => {
    const colors = {
      Pending: '#f59e0b',
      Processing: '#3b82f6',
      Delivered: '#10b981',
      Cancelled: '#ef4444',
    };
    return colors[status] || '#6b7280';
  };

  if (loadingData) {
    return (
      <div className="mgr-loading">
        <div className="mgr-loading-spinner"></div>
        <p>Loading dashboard...</p>
      </div>
    );
  }

  return (
    <div className="mgr-layout">
      {/* Sidebar */}
      <aside className={`mgr-sidebar ${sidebarOpen ? '' : 'collapsed'}`}>
        <div className="mgr-sidebar-header">
          <div className="mgr-sidebar-logo">
            <img src="/assets/icons/pill.svg" alt="Logo" width="32" height="32" className="me-2" style={{ filter: 'invert(50%) sepia(80%) saturate(1000%) hue-rotate(140deg)' }} />
            {sidebarOpen && <span className="fw-bold">PharmaCare</span>}
          </div>
          <button className="mgr-sidebar-toggle border-0 bg-transparent" onClick={() => setSidebarOpen(!sidebarOpen)} aria-label="Toggle sidebar">
            <img src="/assets/icons/menu.svg" alt="Toggle" width="24" height="24" style={{ filter: 'invert(60%)' }} />
          </button>
        </div>

        <nav className="mgr-sidebar-nav">
          {sidebarItems.map(item => (
            <button
              key={item.id}
              id={`nav-${item.id}`}
              className={`mgr-nav-item ${activeTab === item.id ? 'active' : ''}`}
              onClick={() => setActiveTab(item.id)}
            >
              <span className="mgr-nav-icon">
                <img src={`/assets/icons/${item.icon}.svg`} alt={item.label} width="20" height="20" />
              </span>
              {sidebarOpen && <span className="mgr-nav-label">{item.label}</span>}
            </button>
          ))}
        </nav>

        <div className="mgr-sidebar-footer">
          <div className="mgr-user-card">
            <div className="mgr-user-avatar d-flex justify-content-center align-items-center bg-light rounded-circle" style={{ width: '32px', height: '32px' }}>
              <img src="/assets/icons/user.svg" alt="User" width="20" height="20" />
            </div>
            {sidebarOpen && (
              <div className="mgr-user-info">
                <span className="mgr-user-name">{user?.name}</span>
                <span className="mgr-user-role">{user?.role}</span>
              </div>
            )}
          </div>
          <button className="mgr-logout-btn" onClick={handleLogout} id="manager-logout">
            <img src="/assets/icons/log-out.svg" alt="Logout" width="18" height="18" className="me-2" />
            {sidebarOpen && <span>Logout</span>}
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <main className="mgr-main">
        <header className="mgr-header">
          <div>
            <h1 className="mgr-page-title d-flex align-items-center gap-2">
              <img src={`/assets/icons/${sidebarItems.find(i => i.id === activeTab)?.icon}.svg`} alt="Tab Icon" width="28" height="28" />
              {sidebarItems.find(i => i.id === activeTab)?.label}
            </h1>
            <p className="mgr-page-subtitle">
              {activeTab === 'overview' && "Welcome back! Here's your pharmacy overview."}
              {activeTab === 'inventory' && 'Manage your product inventory'}
              {activeTab === 'orders' && 'Track and manage customer orders'}
            </p>
          </div>
          <div className="mgr-header-actions">
            <span className="mgr-date fw-medium text-muted">
              <img src="/assets/icons/calendar.svg" alt="Calendar" width="18" height="18" className="me-2 mb-1" />
              {new Date().toLocaleDateString('en-US', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })}
            </span>
          </div>
        </header>

        <div className="mgr-content">
          {/* ═══════ OVERVIEW TAB ═══════ */}
          {activeTab === 'overview' && (
            <div className="mgr-overview">
              <div className="mgr-stats-grid">
                <div className="mgr-stat-card stat-products" onClick={() => setActiveTab('inventory')}>
                  <div className="mgr-stat-icon p-2 bg-info bg-opacity-10 rounded">
                    <img src="/assets/icons/box.svg" alt="Products" width="28" height="28" style={{ filter: 'invert(40%) sepia(80%) saturate(1000%) hue-rotate(180deg)' }} />
                  </div>
                  <div className="mgr-stat-info mt-2">
                    <span className="mgr-stat-number fs-3 fw-bold">{products.length}</span>
                    <span className="mgr-stat-label d-block text-muted">Total Products</span>
                  </div>
                  {lowStockCount > 0 && <span className="mgr-stat-badge badge-warn mt-2 d-inline-block px-2 py-1 bg-warning bg-opacity-25 text-warning fw-bold rounded">{lowStockCount} Low Stock</span>}
                </div>

                <div className="mgr-stat-card stat-orders" onClick={() => setActiveTab('orders')}>
                  <div className="mgr-stat-icon p-2 bg-success bg-opacity-10 rounded">
                    <img src="/assets/icons/shopping-cart.svg" alt="Orders" width="28" height="28" style={{ filter: 'invert(50%) sepia(80%) saturate(500%) hue-rotate(90deg)' }} />
                  </div>
                  <div className="mgr-stat-info mt-2">
                    <span className="mgr-stat-number fs-3 fw-bold">{orders.length}</span>
                    <span className="mgr-stat-label d-block text-muted">Total Orders</span>
                  </div>
                  {orders.filter(o => o.status === 'Pending').length > 0 && (
                    <span className="mgr-stat-badge badge-pending mt-2 d-inline-block px-2 py-1 bg-primary bg-opacity-10 text-primary fw-bold rounded">
                      {orders.filter(o => o.status === 'Pending').length} Pending
                    </span>
                  )}
                </div>

                <div className="mgr-stat-card stat-revenue">
                  <div className="mgr-stat-icon p-2 bg-warning bg-opacity-10 rounded">
                    <img src="/assets/icons/activity.svg" alt="Revenue" width="28" height="28" style={{ filter: 'invert(70%) sepia(80%) saturate(1000%) hue-rotate(350deg)' }} />
                  </div>
                  <div className="mgr-stat-info mt-2">
                    <span className="mgr-stat-number fs-3 fw-bold">Rs. {totalRevenue.toLocaleString()}</span>
                    <span className="mgr-stat-label d-block text-muted">Total Revenue</span>
                  </div>
                </div>
              </div>

              {/* Recent Activity Grid */}
              <div className="mgr-recent-grid">
                {/* Low Stock Indicators */}
                <div className="mgr-recent-card border-warning-left border border-warning bg-warning bg-opacity-10 rounded-3 p-4">
                  <h3 className="d-flex align-items-center gap-2 mb-4 text-warning">
                    <img src="/assets/icons/alert-circle.svg" alt="Alert" width="24" height="24" style={{ filter: 'invert(50%) sepia(90%) saturate(2000%) hue-rotate(350deg)' }} />
                    Low Stock Alerts
                  </h3>
                  <div className="mgr-alerts-list">
                    {lowStockProducts.slice(0, 5).map(prod => (
                      <div key={prod._id} className="mgr-recent-item flex-between p-3 bg-white rounded shadow-sm border border-warning border-opacity-25">
                        <div className="mgr-recent-info">
                          <strong className="d-block">{prod.name}</strong>
                          <span className="text-muted small">{prod.category}</span>
                        </div>
                        <span className={`mgr-stock-badge ${prod.stock === 0 || !prod.inStock ? 'out-stock text-danger bg-danger bg-opacity-10 px-3 py-1 rounded-pill fw-bold' : 'low-stock-alert px-3 py-1 rounded-pill fw-bold'}`}>
                          {prod.stock === 0 || !prod.inStock ? 'Out of Stock' : `${prod.stock} Left`}
                        </span>
                      </div>
                    ))}
                    {lowStockProducts.length === 0 && (
                      <div className="text-center py-4 text-muted bg-white rounded shadow-sm">
                        <img src="/assets/icons/check-circle.svg" alt="OK" width="48" height="48" style={{ filter: 'invert(60%) sepia(30%) saturate(1000%) hue-rotate(90deg)', marginBottom: '1rem' }} />
                        <p className="mt-2 mb-0 fw-medium">All products are healthy and fully in-stock!</p>
                      </div>
                    )}
                  </div>
                </div>

                {/* Recent Orders */}
                <div className="mgr-recent-card bg-white rounded-3 p-4 border shadow-sm">
                  <h3 className="mb-4">Recent Orders</h3>
                  {orders.slice(0, 5).map(ord => (
                    <div key={ord._id} className="mgr-recent-item d-flex align-items-center gap-3 p-3 border-bottom">
                      <div className="mgr-recent-dot rounded-circle" style={{ width: '12px', height: '12px', background: getStatusColor(ord.status) }}></div>
                      <div className="mgr-recent-info flex-grow-1">
                        <strong className="d-block">{ord.deliveryDetails?.name || 'Customer'}</strong>
                        <span className="text-muted small">{(ord.items || []).length} items — Rs. {(ord.items || []).reduce((s, i) => s + i.price * i.quantity, 0)}</span>
                      </div>
                      <span className="mgr-status-pill px-3 py-1 rounded-pill fw-bold" style={{ color: getStatusColor(ord.status), background: getStatusColor(ord.status) + '18', fontSize: '0.85rem' }}>
                        {ord.status}
                      </span>
                    </div>
                  ))}
                  {orders.length === 0 && <p className="mgr-empty text-center py-4 text-muted">No orders yet</p>}
                </div>
              </div>
            </div>
          )}

          {/* ═══════ INVENTORY TAB ═══════ */}
          {activeTab === 'inventory' && (
            <div className="mgr-inventory">
              <div className="mgr-section-header d-flex justify-content-between align-items-center mb-4">
                <h3 className="m-0">{products.length} Products</h3>
                <button
                  className="mgr-add-btn btn btn-primary d-flex align-items-center gap-2"
                  id="add-product-btn"
                  onClick={() => { resetProductForm(); setShowProductForm(true); }}
                >
                  <img src="/assets/icons/plus.svg" alt="Add" width="20" height="20" style={{ filter: 'invert(100%)' }} />
                  Add Product
                </button>
              </div>

              {/* Product Form Modal */}
              {showProductForm && (
                <div className="mgr-modal-overlay" onClick={() => resetProductForm()}>
                  <div className="mgr-modal" onClick={e => e.stopPropagation()}>
                    <div className="mgr-modal-header border-bottom pb-3 mb-4">
                      <h3 className="m-0">{editingProduct ? 'Edit Product' : 'Add New Product'}</h3>
                      <button className="mgr-modal-close btn btn-light border-0" onClick={resetProductForm}>
                        <img src="/assets/icons/x-circle.svg" alt="Close" width="24" height="24" />
                      </button>
                    </div>
                    <form onSubmit={handleProductSubmit} id="product-form">
                      <div className="mgr-form-grid row g-3 mb-3">
                        <div className="mgr-form-group col-md-6">
                          <label className="form-label fw-bold">Product Name</label>
                          <input 
                            type="text" 
                            className="form-control"
                            value={productForm.name} 
                            onChange={e => setProductForm({...productForm, name: e.target.value})} 
                            placeholder="Enter product name" 
                            required 
                          />
                        </div>
                        <div className="mgr-form-group col-md-6">
                          <label className="form-label fw-bold">Category</label>
                          <input 
                            type="text" 
                            className="form-control"
                            value={productForm.category} 
                            onChange={e => setProductForm({...productForm, category: e.target.value})} 
                            placeholder="Enter product category" 
                          />
                        </div>
                        <div className="mgr-form-group col-md-4">
                          <label className="form-label fw-bold">Price (Rs.)</label>
                          <input 
                            type="number" 
                            className="form-control"
                            value={productForm.price} 
                            onChange={e => setProductForm({...productForm, price: parseFloat(e.target.value) || 0})} 
                            placeholder="Enter price amount" 
                            required 
                            min="0" 
                          />
                        </div>
                        <div className="mgr-form-group col-md-4">
                          <label className="form-label fw-bold">Discount (%)</label>
                          <input 
                            type="number" 
                            className="form-control"
                            value={productForm.discount} 
                            onChange={e => setProductForm({...productForm, discount: parseFloat(e.target.value) || 0})} 
                            placeholder="Enter discount percentage" 
                            min="0" 
                            max="100" 
                          />
                        </div>
                        <div className="mgr-form-group col-md-4">
                          <label className="form-label fw-bold">Stock Quantity</label>
                          <input 
                            type="number" 
                            className="form-control"
                            value={productForm.stock} 
                            onChange={e => setProductForm({...productForm, stock: parseInt(e.target.value) || 0})} 
                            placeholder="Enter current stock units" 
                            required 
                            min="0" 
                          />
                        </div>
                      </div>
                      <div className="mgr-form-group mb-3">
                        <label className="form-label fw-bold">Description</label>
                        <textarea 
                          className="form-control"
                          value={productForm.description} 
                          onChange={e => setProductForm({...productForm, description: e.target.value})} 
                          placeholder="Enter product details and description" 
                          required 
                          rows="3" 
                        />
                      </div>
                      <div className="mgr-form-group mb-3">
                        <label className="form-label fw-bold">Image URL</label>
                        <input 
                          type="text" 
                          className="form-control"
                          value={productForm.image} 
                          onChange={e => setProductForm({...productForm, image: e.target.value})} 
                          placeholder="Enter image asset URL" 
                        />
                      </div>
                      <div className="mgr-form-group mgr-checkbox-group form-check mb-4">
                        <input 
                          type="checkbox" 
                          className="form-check-input"
                          id="inStockCheck"
                          checked={productForm.inStock} 
                          onChange={e => setProductForm({...productForm, inStock: e.target.checked})} 
                        />
                        <label className="form-check-label fw-bold" htmlFor="inStockCheck">
                          In Stock / Available for Sale
                        </label>
                      </div>
                      <div className="mgr-form-actions d-flex justify-content-end gap-2 pt-3 border-top">
                        <button type="button" className="btn btn-secondary" onClick={resetProductForm}>Cancel</button>
                        <button type="submit" className="btn btn-primary px-4">{editingProduct ? 'Update' : 'Add'} Product</button>
                      </div>
                    </form>
                  </div>
                </div>
              )}

              {/* Products table */}
              <div className="mgr-table-wrapper bg-white rounded-3 shadow-sm border overflow-hidden">
                <table className="mgr-table w-100" id="products-table">
                  <thead className="bg-light">
                    <tr>
                      <th className="p-3 border-bottom">Product</th>
                      <th className="p-3 border-bottom">Category</th>
                      <th className="p-3 border-bottom">Price</th>
                      <th className="p-3 border-bottom">Discount</th>
                      <th className="p-3 border-bottom">Stock Status</th>
                      <th className="p-3 border-bottom">Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {products.map(product => (
                      <tr key={product._id} className={`${product.stock < 5 || !product.inStock ? 'table-row-warning' : ''} border-bottom`}>
                        <td className="p-3">
                          <div className="mgr-product-cell d-flex align-items-center gap-3">
                            {product.image && <img src={product.image} alt={product.name} className="mgr-product-thumb rounded shadow-sm" style={{ width: '48px', height: '48px', objectFit: 'cover' }} />}
                            <div>
                              <strong className="d-block text-dark">{product.name}</strong>
                              <small className="d-block text-muted text-truncate" style={{ maxWidth: '250px' }}>{product.description}</small>
                            </div>
                          </div>
                        </td>
                        <td className="p-3"><span className="mgr-category-badge px-3 py-1 rounded-pill bg-light text-secondary border fw-medium">{product.category}</span></td>
                        <td className="p-3 fw-medium">Rs. {product.price}</td>
                        <td className="p-3">{product.discount}%</td>
                        <td className="p-3">
                          <div className="mgr-stock-column d-flex align-items-center gap-2">
                            <span className={`mgr-stock-badge px-3 py-1 rounded-pill fw-bold ${product.stock === 0 || !product.inStock ? 'out-stock text-danger bg-danger bg-opacity-10' : (product.stock < 5 ? 'low-stock-alert text-warning bg-warning bg-opacity-10' : 'in-stock text-success bg-success bg-opacity-10')}`}>
                              {product.stock === 0 || !product.inStock ? 'Out of Stock' : `${product.stock} Units`}
                            </span>
                            {(product.stock < 5 && product.stock > 0 && product.inStock) && (
                              <span className="mgr-warning-text d-flex align-items-center" title="Low Stock">
                                <img src="/assets/icons/alert-circle.svg" alt="Warning" width="18" height="18" style={{ filter: 'invert(50%) sepia(90%) saturate(2000%) hue-rotate(350deg)' }} />
                              </span>
                            )}
                          </div>
                        </td>
                        <td className="p-3">
                          <div className="mgr-action-btns d-flex gap-2">
                            <button className="mgr-action-edit btn btn-sm btn-outline-primary p-2 d-flex align-items-center" onClick={() => editProduct(product)} title="Edit">
                              <img src="/assets/icons/edit.svg" alt="Edit" width="16" height="16" style={{ filter: 'invert(40%) sepia(80%) saturate(1000%) hue-rotate(200deg)' }} />
                            </button>
                            <button className="mgr-action-delete btn btn-sm btn-outline-danger p-2 d-flex align-items-center" onClick={() => deleteProduct(product._id)} title="Delete">
                              <img src="/assets/icons/trash-2.svg" alt="Delete" width="16" height="16" style={{ filter: 'invert(30%) sepia(80%) saturate(1000%) hue-rotate(340deg)' }} />
                            </button>
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
                {products.length === 0 && <div className="text-center py-5 text-muted"><p className="m-0 fs-5">No products found. Add your first product!</p></div>}
              </div>
            </div>
          )}

          {/* ═══════ ORDERS TAB ═══════ */}
          {activeTab === 'orders' && (
            <div className="mgr-orders">
              <div className="mgr-section-header mb-4">
                <h3 className="m-0">{orders.length} Orders</h3>
              </div>

              <div className="mgr-table-wrapper bg-white rounded-3 shadow-sm border overflow-hidden">
                <table className="mgr-table w-100" id="orders-table">
                  <thead className="bg-light">
                    <tr>
                      <th className="p-3 border-bottom">Customer</th>
                      <th className="p-3 border-bottom">Contact</th>
                      <th className="p-3 border-bottom">Items Ordered</th>
                      <th className="p-3 border-bottom">Grand Total</th>
                      <th className="p-3 border-bottom">Status</th>
                      <th className="p-3 border-bottom">Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {orders.map(order => (
                      <tr key={order._id} className="border-bottom">
                        <td className="p-3">
                          <strong className="d-block text-dark">{order.deliveryDetails?.name || 'N/A'}</strong>
                          <small className="text-muted d-block mt-1" style={{ maxWidth: '200px', whiteSpace: 'normal' }}>{order.deliveryDetails?.address}</small>
                        </td>
                        <td className="p-3">
                          <div className="text-dark">{order.deliveryDetails?.email}</div>
                          <small className="text-muted">{order.deliveryDetails?.phone}</small>
                        </td>
                        <td className="p-3">
                          <div className="mgr-order-items d-flex flex-wrap gap-2">
                            {(order.items || []).map((item, i) => (
                              <span key={i} className="mgr-order-item-pill px-2 py-1 bg-light border rounded text-secondary small">
                                {item.name} x{item.quantity}
                              </span>
                            ))}
                          </div>
                        </td>
                        <td className="p-3 fw-bold text-dark">Rs. {(order.items || []).reduce((s, i) => s + i.price * i.quantity, 0)}</td>
                        <td className="p-3">
                          <select
                            className="mgr-status-select form-select form-select-sm fw-bold border-2"
                            value={order.status}
                            onChange={e => updateOrderStatus(order._id, e.target.value)}
                            style={{ color: getStatusColor(order.status), borderColor: getStatusColor(order.status) + '40', backgroundColor: getStatusColor(order.status) + '10' }}
                          >
                            <option value="Pending">Pending</option>
                            <option value="Processing">Processing</option>
                            <option value="Delivered">Delivered</option>
                            <option value="Cancelled">Cancelled</option>
                          </select>
                        </td>
                        <td className="p-3">
                          <button className="mgr-action-delete btn btn-sm btn-outline-danger p-2 d-flex align-items-center" onClick={() => deleteOrder(order._id)} title="Delete">
                            <img src="/assets/icons/trash-2.svg" alt="Delete" width="16" height="16" style={{ filter: 'invert(30%) sepia(80%) saturate(1000%) hue-rotate(340deg)' }} />
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
                {orders.length === 0 && <div className="text-center py-5 text-muted"><p className="m-0 fs-5">No orders found.</p></div>}
              </div>
            </div>
          )}
        </div>
      </main>
    </div>
  );
};

export default ManagerDashboard;
