import React, { useState, useEffect, useCallback } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import axios from 'axios';

const API = 'http://localhost:5000/api';

const ManagerDashboard = () => {
  const { user, token, logout } = useAuth();
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState('overview');
  const [sidebarOpen, setSidebarOpen] = useState(true);

  // Data states
  const [products, setProducts] = useState([]);
  const [appointments, setAppointments] = useState([]);
  const [orders, setOrders] = useState([]);
  const [loadingData, setLoadingData] = useState(true);

  // Form states
  const [showProductForm, setShowProductForm] = useState(false);
  const [editingProduct, setEditingProduct] = useState(null);
  const [productForm, setProductForm] = useState({
    name: '', description: '', price: '', category: '', image: '', inStock: true, discount: 0
  });

  const headers = { Authorization: `Bearer ${token}` };

  const fetchData = useCallback(async () => {
    setLoadingData(true);
    try {
      const [prodRes, apptRes, orderRes] = await Promise.all([
        axios.get(`${API}/product`, { headers }),
        axios.get(`${API}/appointment`, { headers }),
        axios.get(`${API}/order`, { headers }),
      ]);
      setProducts(prodRes.data.data || []);
      setAppointments(apptRes.data.data || []);
      setOrders(orderRes.data.data || []);
    } catch (err) {
      console.error('Failed to fetch data:', err);
    } finally {
      setLoadingData(false);
    }
  }, [token]); // eslint-disable-line react-hooks/exhaustive-deps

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
    setProductForm({ name: '', description: '', price: '', category: '', image: '', inStock: true, discount: 0 });
    setEditingProduct(null);
    setShowProductForm(false);
  };

  const handleProductSubmit = async (e) => {
    e.preventDefault();
    try {
      if (editingProduct) {
        await axios.put(`${API}/product/${editingProduct._id}`, productForm, { headers });
      } else {
        await axios.post(`${API}/product`, productForm, { headers });
      }
      fetchData();
      resetProductForm();
    } catch (err) {
      alert(err.response?.data?.message || 'Failed to save product');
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
      discount: product.discount || 0,
    });
    setEditingProduct(product);
    setShowProductForm(true);
  };

  const deleteProduct = async (id) => {
    if (!window.confirm('Are you sure you want to delete this product?')) return;
    try {
      await axios.delete(`${API}/product/${id}`, { headers });
      fetchData();
    } catch (err) {
      alert('Failed to delete product');
    }
  };

  // ─── Appointment actions ───
  const updateAppointmentStatus = async (id, status) => {
    try {
      await axios.put(`${API}/appointment/${id}`, { status }, { headers });
      fetchData();
    } catch (err) {
      alert('Failed to update appointment');
    }
  };

  const deleteAppointment = async (id) => {
    if (!window.confirm('Delete this appointment?')) return;
    try {
      await axios.delete(`${API}/appointment/${id}`, { headers });
      fetchData();
    } catch (err) {
      alert('Failed to delete appointment');
    }
  };

  // ─── Order actions ───
  const updateOrderStatus = async (id, status) => {
    try {
      await axios.put(`${API}/order/${id}`, { status }, { headers });
      fetchData();
    } catch (err) {
      alert('Failed to update order');
    }
  };

  const deleteOrder = async (id) => {
    if (!window.confirm('Delete this order?')) return;
    try {
      await axios.delete(`${API}/order/${id}`, { headers });
      fetchData();
    } catch (err) {
      alert('Failed to delete order');
    }
  };

  // ─── Stats ───
  const totalRevenue = orders.reduce((sum, o) => {
    const orderTotal = (o.items || []).reduce((s, item) => s + (item.price * item.quantity), 0);
    return sum + orderTotal;
  }, 0);

  const pendingAppointments = appointments.filter(a => a.status === 'pending').length;
  const outOfStock = products.filter(p => !p.inStock).length;

  const sidebarItems = [
    { id: 'overview', label: 'Overview', icon: '📊' },
    { id: 'inventory', label: 'Inventory', icon: '📦' },
    { id: 'appointments', label: 'Appointments', icon: '📅' },
    { id: 'orders', label: 'Orders', icon: '🛒' },
  ];

  const getStatusColor = (status) => {
    const colors = {
      pending: '#f59e0b',
      confirmed: '#3b82f6',
      completed: '#10b981',
      cancelled: '#ef4444',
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
            <svg width="32" height="32" viewBox="0 0 40 40" fill="none">
              <rect width="40" height="40" rx="10" fill="url(#grad)"/>
              <defs>
                <linearGradient id="grad" x1="0" y1="0" x2="40" y2="40">
                  <stop stopColor="#14b8a6"/>
                  <stop offset="1" stopColor="#0d9488"/>
                </linearGradient>
              </defs>
              <path d="M20 10L20 30M10 20L30 20" stroke="white" strokeWidth="2.5" strokeLinecap="round"/>
            </svg>
            {sidebarOpen && <span>PharmaCare</span>}
          </div>
          <button className="mgr-sidebar-toggle" onClick={() => setSidebarOpen(!sidebarOpen)} aria-label="Toggle sidebar">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              {sidebarOpen ? <path d="M15 18l-6-6 6-6"/> : <path d="M9 18l6-6-6-6"/>}
            </svg>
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
              <span className="mgr-nav-icon">{item.icon}</span>
              {sidebarOpen && <span className="mgr-nav-label">{item.label}</span>}
            </button>
          ))}
        </nav>

        <div className="mgr-sidebar-footer">
          <div className="mgr-user-card">
            <div className="mgr-user-avatar">
              {user?.name?.charAt(0)?.toUpperCase() || 'M'}
            </div>
            {sidebarOpen && (
              <div className="mgr-user-info">
                <span className="mgr-user-name">{user?.name}</span>
                <span className="mgr-user-role">{user?.role}</span>
              </div>
            )}
          </div>
          <button className="mgr-logout-btn" onClick={handleLogout} id="manager-logout">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M9 21H5a2 2 0 01-2-2V5a2 2 0 012-2h4M16 17l5-5-5-5M21 12H9"/>
            </svg>
            {sidebarOpen && <span>Logout</span>}
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <main className="mgr-main">
        <header className="mgr-header">
          <div>
            <h1 className="mgr-page-title">
              {sidebarItems.find(i => i.id === activeTab)?.icon}{' '}
              {sidebarItems.find(i => i.id === activeTab)?.label}
            </h1>
            <p className="mgr-page-subtitle">
              {activeTab === 'overview' && 'Welcome back! Here\'s your pharmacy overview.'}
              {activeTab === 'inventory' && 'Manage your product inventory'}
              {activeTab === 'appointments' && 'View and manage patient appointments'}
              {activeTab === 'orders' && 'Track and manage customer orders'}
            </p>
          </div>
          <div className="mgr-header-actions">
            <span className="mgr-date">{new Date().toLocaleDateString('en-US', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })}</span>
          </div>
        </header>

        <div className="mgr-content">
          {/* ═══════ OVERVIEW TAB ═══════ */}
          {activeTab === 'overview' && (
            <div className="mgr-overview">
              <div className="mgr-stats-grid">
                <div className="mgr-stat-card stat-products" onClick={() => setActiveTab('inventory')}>
                  <div className="mgr-stat-icon">📦</div>
                  <div className="mgr-stat-info">
                    <span className="mgr-stat-number">{products.length}</span>
                    <span className="mgr-stat-label">Total Products</span>
                  </div>
                  {outOfStock > 0 && <span className="mgr-stat-badge badge-warn">{outOfStock} out of stock</span>}
                </div>

                <div className="mgr-stat-card stat-appointments" onClick={() => setActiveTab('appointments')}>
                  <div className="mgr-stat-icon">📅</div>
                  <div className="mgr-stat-info">
                    <span className="mgr-stat-number">{appointments.length}</span>
                    <span className="mgr-stat-label">Appointments</span>
                  </div>
                  {pendingAppointments > 0 && <span className="mgr-stat-badge badge-pending">{pendingAppointments} pending</span>}
                </div>

                <div className="mgr-stat-card stat-orders" onClick={() => setActiveTab('orders')}>
                  <div className="mgr-stat-icon">🛒</div>
                  <div className="mgr-stat-info">
                    <span className="mgr-stat-number">{orders.length}</span>
                    <span className="mgr-stat-label">Total Orders</span>
                  </div>
                </div>

                <div className="mgr-stat-card stat-revenue">
                  <div className="mgr-stat-icon">💰</div>
                  <div className="mgr-stat-info">
                    <span className="mgr-stat-number">Rs. {totalRevenue.toLocaleString()}</span>
                    <span className="mgr-stat-label">Total Revenue</span>
                  </div>
                </div>
              </div>

              {/* Recent Activity */}
              <div className="mgr-recent-grid">
                <div className="mgr-recent-card">
                  <h3>Recent Appointments</h3>
                  {appointments.slice(0, 5).map(apt => (
                    <div key={apt._id} className="mgr-recent-item">
                      <div className="mgr-recent-dot" style={{ background: getStatusColor(apt.status) }}></div>
                      <div className="mgr-recent-info">
                        <strong>{apt.name}</strong>
                        <span>{apt.department} — {apt.date}</span>
                      </div>
                      <span className="mgr-status-pill" style={{ color: getStatusColor(apt.status), background: getStatusColor(apt.status) + '18' }}>
                        {apt.status}
                      </span>
                    </div>
                  ))}
                  {appointments.length === 0 && <p className="mgr-empty">No appointments yet</p>}
                </div>

                <div className="mgr-recent-card">
                  <h3>Recent Orders</h3>
                  {orders.slice(0, 5).map(ord => (
                    <div key={ord._id} className="mgr-recent-item">
                      <div className="mgr-recent-dot" style={{ background: getStatusColor(ord.status) }}></div>
                      <div className="mgr-recent-info">
                        <strong>{ord.deliveryDetails?.name || 'Customer'}</strong>
                        <span>{(ord.items || []).length} items — Rs. {(ord.items || []).reduce((s, i) => s + i.price * i.quantity, 0)}</span>
                      </div>
                      <span className="mgr-status-pill" style={{ color: getStatusColor(ord.status), background: getStatusColor(ord.status) + '18' }}>
                        {ord.status}
                      </span>
                    </div>
                  ))}
                  {orders.length === 0 && <p className="mgr-empty">No orders yet</p>}
                </div>
              </div>
            </div>
          )}

          {/* ═══════ INVENTORY TAB ═══════ */}
          {activeTab === 'inventory' && (
            <div className="mgr-inventory">
              <div className="mgr-section-header">
                <h3>{products.length} Products</h3>
                <button
                  className="mgr-add-btn"
                  id="add-product-btn"
                  onClick={() => { resetProductForm(); setShowProductForm(true); }}
                >
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/>
                  </svg>
                  Add Product
                </button>
              </div>

              {/* Product Form Modal */}
              {showProductForm && (
                <div className="mgr-modal-overlay" onClick={() => resetProductForm()}>
                  <div className="mgr-modal" onClick={e => e.stopPropagation()}>
                    <div className="mgr-modal-header">
                      <h3>{editingProduct ? 'Edit Product' : 'Add New Product'}</h3>
                      <button className="mgr-modal-close" onClick={resetProductForm}>&times;</button>
                    </div>
                    <form onSubmit={handleProductSubmit} id="product-form">
                      <div className="mgr-form-grid">
                        <div className="mgr-form-group">
                          <label>Product Name</label>
                          <input type="text" value={productForm.name} onChange={e => setProductForm({...productForm, name: e.target.value})} required />
                        </div>
                        <div className="mgr-form-group">
                          <label>Category</label>
                          <input type="text" value={productForm.category} onChange={e => setProductForm({...productForm, category: e.target.value})} />
                        </div>
                        <div className="mgr-form-group">
                          <label>Price (Rs.)</label>
                          <input type="number" value={productForm.price} onChange={e => setProductForm({...productForm, price: e.target.value})} required min="0" />
                        </div>
                        <div className="mgr-form-group">
                          <label>Discount (%)</label>
                          <input type="number" value={productForm.discount} onChange={e => setProductForm({...productForm, discount: e.target.value})} min="0" max="100" />
                        </div>
                      </div>
                      <div className="mgr-form-group">
                        <label>Description</label>
                        <textarea value={productForm.description} onChange={e => setProductForm({...productForm, description: e.target.value})} required rows="3" />
                      </div>
                      <div className="mgr-form-group">
                        <label>Image URL</label>
                        <input type="text" value={productForm.image} onChange={e => setProductForm({...productForm, image: e.target.value})} placeholder="https://..." />
                      </div>
                      <div className="mgr-form-group mgr-checkbox-group">
                        <label>
                          <input type="checkbox" checked={productForm.inStock} onChange={e => setProductForm({...productForm, inStock: e.target.checked})} />
                          <span>In Stock</span>
                        </label>
                      </div>
                      <div className="mgr-form-actions">
                        <button type="button" className="mgr-btn-secondary" onClick={resetProductForm}>Cancel</button>
                        <button type="submit" className="mgr-btn-primary">{editingProduct ? 'Update' : 'Add'} Product</button>
                      </div>
                    </form>
                  </div>
                </div>
              )}

              {/* Products table */}
              <div className="mgr-table-wrapper">
                <table className="mgr-table" id="products-table">
                  <thead>
                    <tr>
                      <th>Product</th>
                      <th>Category</th>
                      <th>Price</th>
                      <th>Discount</th>
                      <th>Stock</th>
                      <th>Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {products.map(product => (
                      <tr key={product._id}>
                        <td>
                          <div className="mgr-product-cell">
                            {product.image && <img src={product.image} alt={product.name} className="mgr-product-thumb" />}
                            <div>
                              <strong>{product.name}</strong>
                              <small>{product.description?.substring(0, 50)}...</small>
                            </div>
                          </div>
                        </td>
                        <td><span className="mgr-category-badge">{product.category}</span></td>
                        <td>Rs. {product.price}</td>
                        <td>{product.discount}%</td>
                        <td>
                          <span className={`mgr-stock-badge ${product.inStock ? 'in-stock' : 'out-stock'}`}>
                            {product.inStock ? 'In Stock' : 'Out of Stock'}
                          </span>
                        </td>
                        <td>
                          <div className="mgr-action-btns">
                            <button className="mgr-action-edit" onClick={() => editProduct(product)} title="Edit">
                              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                <path d="M11 4H4a2 2 0 00-2 2v14a2 2 0 002 2h14a2 2 0 002-2v-7"/><path d="M18.5 2.5a2.121 2.121 0 013 3L12 15l-4 1 1-4 9.5-9.5z"/>
                              </svg>
                            </button>
                            <button className="mgr-action-delete" onClick={() => deleteProduct(product._id)} title="Delete">
                              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                <polyline points="3 6 5 6 21 6"/><path d="M19 6v14a2 2 0 01-2 2H7a2 2 0 01-2-2V6m3 0V4a2 2 0 012-2h4a2 2 0 012 2v2"/>
                              </svg>
                            </button>
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
                {products.length === 0 && <p className="mgr-empty-table">No products found. Add your first product!</p>}
              </div>
            </div>
          )}

          {/* ═══════ APPOINTMENTS TAB ═══════ */}
          {activeTab === 'appointments' && (
            <div className="mgr-appointments">
              <div className="mgr-section-header">
                <h3>{appointments.length} Appointments</h3>
                <div className="mgr-filter-pills">
                  <span className="mgr-pill active">All</span>
                </div>
              </div>

              <div className="mgr-table-wrapper">
                <table className="mgr-table" id="appointments-table">
                  <thead>
                    <tr>
                      <th>Patient</th>
                      <th>Contact</th>
                      <th>Department</th>
                      <th>Date</th>
                      <th>Status</th>
                      <th>Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {appointments.map(apt => (
                      <tr key={apt._id}>
                        <td><strong>{apt.name}</strong></td>
                        <td>
                          <div>{apt.email}</div>
                          <small>{apt.phone}</small>
                        </td>
                        <td>{apt.department}</td>
                        <td>{apt.date}</td>
                        <td>
                          <select
                            className="mgr-status-select"
                            value={apt.status}
                            onChange={e => updateAppointmentStatus(apt._id, e.target.value)}
                            style={{ color: getStatusColor(apt.status) }}
                          >
                            <option value="pending">Pending</option>
                            <option value="confirmed">Confirmed</option>
                            <option value="completed">Completed</option>
                            <option value="cancelled">Cancelled</option>
                          </select>
                        </td>
                        <td>
                          <button className="mgr-action-delete" onClick={() => deleteAppointment(apt._id)} title="Delete">
                            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                              <polyline points="3 6 5 6 21 6"/><path d="M19 6v14a2 2 0 01-2 2H7a2 2 0 01-2-2V6m3 0V4a2 2 0 012-2h4a2 2 0 012 2v2"/>
                            </svg>
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
                {appointments.length === 0 && <p className="mgr-empty-table">No appointments found.</p>}
              </div>
            </div>
          )}

          {/* ═══════ ORDERS TAB ═══════ */}
          {activeTab === 'orders' && (
            <div className="mgr-orders">
              <div className="mgr-section-header">
                <h3>{orders.length} Orders</h3>
              </div>

              <div className="mgr-table-wrapper">
                <table className="mgr-table" id="orders-table">
                  <thead>
                    <tr>
                      <th>Customer</th>
                      <th>Contact</th>
                      <th>Items</th>
                      <th>Total</th>
                      <th>Status</th>
                      <th>Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {orders.map(order => (
                      <tr key={order._id}>
                        <td>
                          <strong>{order.deliveryDetails?.name || 'N/A'}</strong>
                          <br /><small>{order.deliveryDetails?.address}</small>
                        </td>
                        <td>
                          <div>{order.deliveryDetails?.email}</div>
                          <small>{order.deliveryDetails?.phone}</small>
                        </td>
                        <td>
                          <div className="mgr-order-items">
                            {(order.items || []).map((item, i) => (
                              <span key={i} className="mgr-order-item-pill">
                                {item.name} x{item.quantity}
                              </span>
                            ))}
                          </div>
                        </td>
                        <td>Rs. {(order.items || []).reduce((s, i) => s + i.price * i.quantity, 0)}</td>
                        <td>
                          <select
                            className="mgr-status-select"
                            value={order.status}
                            onChange={e => updateOrderStatus(order._id, e.target.value)}
                            style={{ color: getStatusColor(order.status) }}
                          >
                            <option value="Pending">Pending</option>
                            <option value="Processing">Processing</option>
                            <option value="Delivered">Delivered</option>
                            <option value="Cancelled">Cancelled</option>
                          </select>
                        </td>
                        <td>
                          <button className="mgr-action-delete" onClick={() => deleteOrder(order._id)} title="Delete">
                            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                              <polyline points="3 6 5 6 21 6"/><path d="M19 6v14a2 2 0 01-2 2H7a2 2 0 01-2-2V6m3 0V4a2 2 0 012-2h4a2 2 0 012 2v2"/>
                            </svg>
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
                {orders.length === 0 && <p className="mgr-empty-table">No orders found.</p>}
              </div>
            </div>
          )}
        </div>
      </main>
    </div>
  );
};

export default ManagerDashboard;
