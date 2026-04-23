import React from 'react';
import { Link } from 'react-router-dom';
import myImage from "../components/img.jpg";
import genuineImg from '../components/image7.jpg';
import expressImg from '../components/image8.jpg';
import expertImg from '../components/image9.jpg';

const Home = () => {

const categories = [
  { name: 'Baby Care', icon: 'bi-emoji-smile', color: '#008080', image: "/assets/image1.jpg" },
  { name: 'Personal Care', icon: 'bi-heart-pulse', color: '#000000', image: "/assets/image2.jpg" },
  { name: 'Ayurveda', icon: 'bi-flower1', color: '#008080', image: "/assets/image3.jpg" },
  { name: 'Devices', icon: 'bi-smartwatch', color: '#000000', image: "/assets/image4.jpg" },
  { name: 'Surgicals', icon: 'bi-bandaid', color: '#008080', image: "/assets/image5.jpg" },
  { name: 'Supplements', icon: 'bi-lightning-charge', color: '#000000', image: "/assets/image6.jpg" }
];


  const products = [
    { 
      name: 'Paracetamol 500mg', 
      desc: 'Strip of 15 tablets', 
      price: 'PKR 200', 
      discount: '10%', 
      badge: 'Popular',
      image: 'https://images.unsplash.com/photo-1584308666744-24d5c474f2ae?w=400&h=300&fit=crop'
    },
    { 
      name: 'Vitamin D3', 
      desc: 'Bottle of 30 capsules', 
      price: 'PKR 380', 
      discount: '15%', 
      badge: 'Wellness',
     image: 'https://images.unsplash.com/photo-1607619056574-7b8d3ee536b2?w=400&h=300&fit=crop'

    },
    { 
      name: 'ORS Sachet', 
      desc: 'Pack of 10 sachets', 
      price: 'PKR 120', 
      discount: '5%', 
      badge: 'Essential',
      image: 'https://images.unsplash.com/photo-1631549916768-4119b2e5f926?w=400&h=300&fit=crop'
    },
    { 
      name: 'Cetirizine 10mg', 
      desc: 'Strip of 10 tablets', 
      price: 'PKR 150', 
      discount: '8%', 
      badge: 'Allergy',
      image: 'https://images.unsplash.com/photo-1587854692152-cbe660dbde88?w=400&h=300&fit=crop'
    }
  ];

  return (
    <div className="overflow-hidden">

      {/* HERO SECTION */}
      <section className="hero-wrapper">
        <div className="container">
          <div className="row align-items-center min-vh-75 py-5">

            {/* Left: Text */}
            <div className="col-lg-6">
              <h1 className="display-4 fw-bold mb-3" style={{ color: '#2c3e50' }}>
                Your Medicines, <br />
                <span style={{ color: '#008080' }}>Delivered Instantly.</span>
              </h1>

              <p className="lead text-muted mb-4" style={{ fontSize: '1.1rem' }}>
                Order medicines, health products, and book doctor consultations from the comfort of your home. Fast delivery, trusted quality.
              </p>

              <div className="d-flex flex-column flex-md-row gap-3 mb-4">
                <button className="btn btn-primary btn-lg shadow-sm">
                  <i className="bi bi-upload me-2"></i> Upload Prescription
                </button>

                <Link to="/doctor-appointment" className="btn btn-outline-secondary btn-lg border-0 shadow-sm bg-white">
                  <i className="bi bi-calendar-check me-2 text-primary"></i> Book Doctor
                </Link>
              </div>

              {/* Trust Indicators */}
              <div className="d-flex flex-wrap gap-4 mt-4">
                <div className="d-flex align-items-center">
                  <div className="bg-success bg-opacity-10 rounded-circle p-2 me-2">
                    <i className="bi bi-shield-check text-success fs-5"></i>
                  </div>
                  <div>
                    <small className="d-block fw-bold text-dark">100% Genuine</small>
                    <small className="text-muted">Medicines</small>
                  </div>
                </div>
                <div className="d-flex align-items-center">
                  <div className="bg-primary bg-opacity-10 rounded-circle p-2 me-2">
                    <i className="bi bi-truck text-primary fs-5"></i>
                  </div>
                  <div>
                    <small className="d-block fw-bold text-dark">Free Delivery</small>
                    <small className="text-muted">Above PKR 500</small>
                  </div>
                </div>
              </div>
            </div>

            {/* Right: Image */}
            <div className="col-lg-6 position-relative text-center mt-5 mt-lg-0">
              <div className="hero-blob d-none d-lg-block"></div>

              <img
                src={myImage}
                alt="Pharmacy Delivery"
                className="img-fluid position-relative z-1 rounded-circle"
                style={{ maxHeight: '450px', objectFit: 'cover' }}
              />
            </div>
          </div>
        </div>
      </section>

      {/* FEATURES BAR */}
      <section className="py-4 bg-white shadow-sm">
        <div className="container">
          <div className="row text-center g-3">
            <div className="col-6 col-md-3">
              <div className="d-flex align-items-center justify-content-center gap-2">
                <i className="bi bi-truck text-primary fs-4"></i>
                <div className="text-start">
                  <div className="fw-bold small">Fast Delivery</div>
                  <small className="text-muted">30 min delivery</small>
                </div>
              </div>
            </div>
            <div className="col-6 col-md-3">
              <div className="d-flex align-items-center justify-content-center gap-2">
                <i className="bi bi-shield-check text-success fs-4"></i>
                <div className="text-start">
                  <div className="fw-bold small">Verified</div>
                  <small className="text-muted">Licensed pharmacy</small>
                </div>
              </div>
            </div>
            <div className="col-6 col-md-3">
              <div className="d-flex align-items-center justify-content-center gap-2">
                <i className="bi bi-credit-card text-info fs-4"></i>
                <div className="text-start">
                  <div className="fw-bold small">Secure Payment</div>
                  <small className="text-muted">Multiple options</small>
                </div>
              </div>
            </div>
            <div className="col-6 col-md-3">
              <div className="d-flex align-items-center justify-content-center gap-2">
                <i className="bi bi-headset text-warning fs-4"></i>
                <div className="text-start">
                  <div className="fw-bold small">24/7 Support</div>
                  <small className="text-muted">Always here</small>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

     {/* SHOP BY CATEGORY */}
      <section className="py-5 mt-5">
        <div className="container text-center">
          <div className="mb-2">
            <span className="badge bg-primary bg-opacity-10 text-primary px-3 py-2 rounded-pill">
              BROWSE CATEGORIES
            </span>
          </div>
          <h3 className="fw-bold mb-2">Shop by Category</h3>
          <p className="text-muted mb-5">Find exactly what you need, organized for you</p>
          
          <div className="row g-4 justify-content-center">
            {[
               {
                  name: 'Baby Care',
                  icon: 'bi-emoji-smile',
                  color: '#008080',
                  image: "/assets/image1.jpg"
                },
                {
                  name: 'Personal Care',
                  icon: 'bi-heart-pulse',
                  color: '#000000',
                  image: "/assets/image2.jpg"
                },
                {
                  name: 'Ayurveda',
                  icon: 'bi-flower1',
                  color: '#008080',
                  image: "/assets/image3.jpg"
                },
                {
                  name: 'Devices',
                  icon: 'bi-smartwatch',
                  color: '#000000',
                  image: "/assets/image4.jpg"
                },
                {
                  name: 'Surgicals',
                  icon: 'bi-bandaid',
                  color: '#008080',
                  image: "/assets/image5.jpg"
                },
                {
                  name: 'Supplements',
                  icon: 'bi-lightning-charge',
                  color: '#000000',
                  image: "/assets/image6.jpg"
                }
            ].map((cat, idx) => (
              <div className="col-4 col-md-2" key={idx}>
              <Link to="/medicine" className="text-decoration-none">
                <div className="cat-circle-card">
                  <div className="cat-img-wrap mb-3">
                   <img
                      src={cat.image}
                      alt={cat.name}
                      className="img-fluid"
                    />

                  </div>

                  <h6 className="fw-bold text-dark small mb-0">{cat.name}</h6>
                  <small className="text-muted">Shop now</small>
                </div>
              </Link>
            </div>

            ))}
          </div>
        </div>
      </section>


      {/* FEATURED PRODUCTS */}
      <section className="bg-light py-5">
        <div className="container">
          <div className="d-flex justify-content-between align-items-center mb-4">
            <div>
              <span className="badge bg-danger bg-opacity-10 text-danger px-3 py-2 rounded-pill mb-2">
                <i className="bi bi-fire me-1"></i> HOT DEALS
              </span>
              <h3 className="fw-bold mb-0">Popular Medicines</h3>
            </div>
            <Link to="/medicine" className="btn btn-outline-primary rounded-pill px-4">
              View All <i className="bi bi-arrow-right ms-2"></i>
            </Link>
          </div>

          <div className="row g-4">
            {products.map((item, idx) => (
              <div className="col-6 col-md-3" key={idx}>
                <div className="card product-card h-100 border-0 bg-white p-3 position-relative">
                  <span className="badge bg-danger position-absolute top-0 start-0 m-3 shadow-sm" style={{ zIndex: 2 }}>
                    {item.discount} OFF
                  </span>

                  <div className="text-center mb-3 position-relative overflow-hidden" style={{
                    height: '180px',
                    borderRadius: '15px'
                  }}>
                    <img 
                      src={item.image} 
                      alt={item.name}
                      className="w-100 h-100"
                      style={{ 
                        objectFit: 'cover',
                        transition: 'transform 0.4s ease'
                      }}
                      onMouseOver={(e) => e.currentTarget.style.transform = 'scale(1.1)'}
                      onMouseOut={(e) => e.currentTarget.style.transform = 'scale(1)'}
                    />
                    <span className="badge bg-primary position-absolute bottom-0 end-0 m-2" style={{ fontSize: '0.7rem' }}>
                      {item.badge}
                    </span>
                  </div>

                  <h6 className="fw-bold mb-1">{item.name}</h6>
                  <p className="text-muted small mb-3">{item.desc}</p>

                  <div className="d-flex justify-content-between align-items-center mt-auto">
                    <div>
                      <span className="fw-bold text-primary fs-5">{item.price}</span>
                      <small className="text-muted text-decoration-line-through ms-1">
                        PKR {parseInt(item.price.split(' ')[1]) + 50}
                      </small>
                    </div>
                    <button className="btn btn-cart btn-sm px-3">
                      <i className="bi bi-cart-plus me-1"></i> Add
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* WHY CHOOSE US */}
      <section className="py-5 my-5">
      <div className="container">
        <div className="text-center mb-5">
          <span className="badge bg-success bg-opacity-10 text-success px-3 py-2 rounded-pill mb-2">
            WHY CHOOSE US
          </span>
          <h3 className="fw-bold">Trusted by Thousands</h3>
          <p className="text-muted">Your health is our priority</p>
        </div>

        <div className="row g-4">
          {/* Card 1: Genuine Products */}
          <div className="col-md-4">
            <div className="text-center p-4 h-100 bg-white rounded-4 shadow-sm">
              <div
                className="bg-primary bg-opacity-10 rounded-circle d-inline-flex align-items-center justify-content-center mb-3"
                style={{ width: "80px", height: "80px" }}
              >
                {/* USE THE VARIABLE HERE */}
                <img src={genuineImg} alt="Genuine Products" width="40" />
              </div>
              <h5 className="fw-bold mb-2">100% Genuine Products</h5>
              <p className="text-muted mb-0">
                All medicines are sourced from licensed distributors and verified for authenticity.
              </p>
            </div>
          </div>

          {/* Card 2: Express Delivery */}
          <div className="col-md-4">
            <div className="text-center p-4 h-100 bg-white rounded-4 shadow-sm">
              <div
                className="bg-success bg-opacity-10 rounded-circle d-inline-flex align-items-center justify-content-center mb-3"
                style={{ width: "80px", height: "80px" }}
              >
                {/* USE THE VARIABLE HERE */}
                <img src={expressImg} alt="Express Delivery" width="40" />
              </div>
              <h5 className="fw-bold mb-2">Express Delivery</h5>
              <p className="text-muted mb-0">
                Get your medicines delivered to your doorstep in as fast as 30 minutes.
              </p>
            </div>
          </div>

          {/* Card 3: Expert Consultation */}
          <div className="col-md-4">
            <div className="text-center p-4 h-100 bg-white rounded-4 shadow-sm">
              <div
                className="bg-info bg-opacity-10 rounded-circle d-inline-flex align-items-center justify-content-center mb-3"
                style={{ width: "80px", height: "80px" }}
              >
                {/* USE THE VARIABLE HERE */}
                <img src={expertImg} alt="Expert Consultation" width="40" />
              </div>
              <h5 className="fw-bold mb-2">Expert Consultation</h5>
              <p className="text-muted mb-0">
                Connect with licensed doctors and pharmacists for personalized advice.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>

      {/* DOCTOR APPOINTMENT BANNER */}
      <section className="py-5">
        <div className="container">
          <div className="bg-teal text-white p-5 rounded" style={{ backgroundColor: '#008080' }}>
            <h2 className="fw-bold mb-3">Not feeling well?</h2>
            <p className="lead">Consult doctors online anytime, anywhere.</p>

            <Link to="/doctor-appointment" className="btn btn-light fw-bold mt-3">
              Book Appointment
            </Link>
          </div>
        </div>
      </section>

    </div>
  );
};

export default Home;
