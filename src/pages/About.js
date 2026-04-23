import React from 'react';

const About = () => {
  const pillars = [
    { title: 'Accessibility', desc: 'Medicine delivery and consultations that meet patients where they are.' },
    { title: 'Trust & safety', desc: 'Only licensed pharmacies, verified doctors, and transparent pricing.' },
    { title: 'Innovation', desc: 'Automations for reminders, refills, and digital prescriptions.' },
  ];

  return (
    <div className="page-shell section-space">
      <div className="container">
        <div className="section-heading text-center mb-5">
          <p className="section-kicker">ABOUT PHARMACARE</p>
          <h2 className="fw-bold text-dark">Healthcare that feels human</h2>
          <p className="text-muted">Built for reliability, transparency, and comfort—online and at your doorstep.</p>
        </div>

        <div className="row g-4 align-items-center">
          <div className="col-lg-6">
            <div className="glass-card h-100">
              <h4 className="fw-bold text-dark mb-3">Our story</h4>
              <p className="text-muted">
                PharmaCare connects patients, pharmacies, and doctors in one seamless experience. We obsess over quality—from sourcing authentic medicines to ensuring every consultation is private and secure.
              </p>
              <p className="text-muted mb-4">
                With local partnerships and licensed professionals, we guarantee timely deliveries, trusted advice, and caring support for every household.
              </p>
              <div className="d-flex flex-wrap gap-2">
                <span className="pill-outline"><i className="bi bi-geo-alt me-1"></i>Nationwide reach</span>
                <span className="pill-outline"><i className="bi bi-people me-1"></i>Community-first</span>
                <span className="pill-outline"><i className="bi bi-star me-1"></i>4.8/5 customer rating</span>
              </div>
            </div>
          </div>

          <div className="col-lg-6">
            <div className="row g-3">
              {pillars.map((item) => (
                <div className="col-12" key={item.title}>
                  <div className="info-card align-items-start">
                    <div className="icon-circle bg-white text-primary shadow-sm">
                      <i className="bi bi-heart-fill"></i>
                    </div>
                    <div>
                      <h6 className="fw-bold mb-1">{item.title}</h6>
                      <p className="text-muted small mb-0">{item.desc}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="cta-banner mt-5">
          <div>
            <p className="section-kicker text-white mb-1">WE’RE HERE TO HELP</p>
            <h4 className="text-white fw-bold mb-1">Need a custom plan for your family?</h4>
            <p className="text-white-50 mb-0">Talk to our support team to set up refills and reminders.</p>
          </div>
          <button className="btn btn-light text-primary rounded-pill px-4">
            <i className="bi bi-chat-dots me-2"></i> Contact us
          </button>
        </div>
      </div>
    </div>
  );
};

export default About;
