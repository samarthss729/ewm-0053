import React, { useState } from 'react';

const Business = () => {
  const [formData, setFormData] = useState({ name: '', contact: '', email: '', location: '' });
  const [message, setMessage] = useState('');

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      // Simple validation for required fields
      if (formData.name && formData.contact && formData.email && formData.location) {
        setMessage('Application submitted successfully!');
      } else {
        setMessage('Please fill in all required fields');
      }
    } catch (err) {
      setMessage('Error submitting application.');
      console.error(err);
    }
  };

  return (
    <div className="fade-in">
      <header>
        <div className="header-content">
          <img src="/ewastelogo.png" alt="E-Waste Logo" className="logo" />
          <h1>E-Waste Management</h1>
        </div>
        <nav>
          <ul className="navbar">
            <li><a href="/">Home</a></li>
            <li><a href="/register">Register</a></li>
            <li><a href="/login">Login</a></li>
            <li><a href="/info">E-Waste Info</a></li>
            <li><a href="/ewaste-details">E-Waste Details</a></li>
            <li><a href="/pickup-details">Pick-Up Party</a></li>
            <li><a href="/booking-tracking">Booking & Tracking</a></li>
            <li><a href="/news">News and Updates</a></li>
            <li><a href="/faq">FAQs</a></li>
            <li><a href="/business">Business</a></li>
            <li><a href="/device-processing">Device Processing</a></li>
            <li><a href="/offers">Offers & Discounts</a></li>
          </ul>
        </nav>
      </header>

      <div className="content-container">
        <div className="form-container">
          <div className="card">
            <div className="card-header">
              <h2 className="card-title">Partner With Us</h2>
              <p className="card-subtitle">Register Your E-Waste Pickup Business</p>
            </div>
            
            {message && (
              <div className={`message ${message.includes('successfully') ? 'success-message' : 'error-message'}`}>
                {message}
              </div>
            )}

            <form onSubmit={handleSubmit} className="business-form">
              <div className="form-group">
                <label className="form-label" htmlFor="name">
                  <span className="label-icon">🏢</span> Business Name
                </label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  className="form-input"
                  placeholder="Enter your business name"
                  value={formData.name}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="form-group">
                <label className="form-label" htmlFor="contact">
                  <span className="label-icon">📞</span> Contact Number
                </label>
                <input
                  type="tel"
                  id="contact"
                  name="contact"
                  className="form-input"
                  placeholder="Enter your contact number"
                  value={formData.contact}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="form-group">
                <label className="form-label" htmlFor="email">
                  <span className="label-icon">📧</span> Email Address
                </label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  className="form-input"
                  placeholder="Enter your email address"
                  value={formData.email}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="form-group">
                <label className="form-label" htmlFor="location">
                  <span className="label-icon">📍</span> Business Location
                </label>
                <textarea
                  id="location"
                  name="location"
                  className="form-input form-textarea"
                  placeholder="Enter your business address"
                  value={formData.location}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="form-actions">
                <button type="submit" className="btn btn-primary">
                  <span className="btn-icon">✅</span> Submit Application
                </button>
              </div>
            </form>
          </div>

          {/* Benefits Section */}
          <div className="card mt-4">
            <div className="card-header">
              <h3 className="card-title">Why Partner With Us?</h3>
            </div>
            <div className="grid grid-3">
              <div className="benefit-item">
                <div className="benefit-icon">🤝</div>
                <h4>Partnership Benefits</h4>
                <p>Join our network of certified e-waste collectors</p>
              </div>
              <div className="benefit-item">
                <div className="benefit-icon">📈</div>
                <h4>Growth Opportunities</h4>
                <p>Expand your business with our support</p>
              </div>
              <div className="benefit-item">
                <div className="benefit-icon">🏆</div>
                <h4>Certification</h4>
                <p>Get certified as an official pickup partner</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      <style jsx>{`
        .business-form {
          margin-top: 1rem;
        }

        .label-icon {
          margin-right: 0.5rem;
          font-size: 1.2rem;
        }

        .form-actions {
          display: flex;
          flex-direction: column;
          gap: 1rem;
          margin-top: 2rem;
        }

        .btn-icon {
          margin-right: 0.5rem;
        }

        .benefit-item {
          text-align: center;
          padding: 1.5rem;
          background: linear-gradient(135deg, rgba(255, 255, 255, 0.1) 0%, rgba(255, 255, 255, 0.05) 100%);
          border-radius: 15px;
          backdrop-filter: blur(10px);
          border: 1px solid rgba(255, 255, 255, 0.2);
          transition: all 0.3s ease;
        }

        .benefit-item:hover {
          transform: translateY(-3px);
          box-shadow: 0 10px 25px rgba(0, 0, 0, 0.1);
        }

        .benefit-icon {
          font-size: 2.5rem;
          margin-bottom: 1rem;
        }

        .benefit-item h4 {
          color: #344e41;
          margin-bottom: 0.5rem;
          font-size: 1.2rem;
        }

        .benefit-item p {
          color: #3a5a40;
          font-size: 0.9rem;
        }

        @media (max-width: 768px) {
          .form-actions {
            flex-direction: column;
          }
          
          .btn {
            width: 100%;
          }
        }
      `}</style>
    </div>
  );
};

export default Business;
