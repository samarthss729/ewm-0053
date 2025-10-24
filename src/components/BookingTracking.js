import React, { useState, useEffect } from 'react';

const containerStyle = {
  width: '100%',
  height: '400px',
  backgroundColor: '#e0e0e0',
  position: 'relative',
  marginTop: '20px',
  border: '2px dashed #aaa',
  display: 'flex',
  flexWrap: 'wrap',
  alignItems: 'center',
  justifyContent: 'center'
};

const BookingTracking = () => {
  const [bookingDetails, setBookingDetails] = useState({
    email: '',
    pickupDate: '',
    partyId: '',
  });

  const [pickupParties, setPickupParties] = useState([]);
  const [selected, setSelected] = useState(null);
  const [message, setMessage] = useState('');

  useEffect(() => {
    // Use hard-coded pickup parties
    const hardcodedParties = [
      { id: 1, name: 'GreenTech Solutions', contact: '+91 98765 43210', email: 'contact@greentech.com', location: 'Mumbai, Maharashtra' },
      { id: 2, name: 'EcoWaste Collectors', contact: '+91 87654 32109', email: 'info@ecowaste.in', location: 'Delhi, NCR' },
      { id: 3, name: 'RecycleHub India', contact: '+91 76543 21098', email: 'support@recyclehub.co.in', location: 'Bangalore, Karnataka' },
      { id: 4, name: 'CleanEarth Services', contact: '+91 65432 10987', email: 'hello@cleanearth.in', location: 'Chennai, Tamil Nadu' },
      { id: 5, name: 'GreenCycle Partners', contact: '+91 54321 09876', email: 'contact@greencycle.com', location: 'Kolkata, West Bengal' },
      { id: 6, name: 'E-Waste Warriors', contact: '+91 43210 98765', email: 'team@ewastewarriors.in', location: 'Pune, Maharashtra' },
      { id: 7, name: 'Digital Disposal Co.', contact: '+91 32109 87654', email: 'service@digitaldisposal.com', location: 'Hyderabad, Telangana' },
      { id: 8, name: 'TechRecycle India', contact: '+91 21098 76543', email: 'info@techrecycle.in', location: 'Ahmedabad, Gujarat' },
      { id: 9, name: 'EcoFriendly Solutions', contact: '+91 10987 65432', email: 'contact@ecofriendly.co.in', location: 'Jaipur, Rajasthan' },
      { id: 10, name: 'GreenDisposal Services', contact: '+91 98765 43210', email: 'support@greendisposal.in', location: 'Kochi, Kerala' }
    ];
    setPickupParties(hardcodedParties);
  }, []);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setBookingDetails({ ...bookingDetails, [name]: value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      // Simple validation for required fields
      if (bookingDetails.email && bookingDetails.pickupDate && bookingDetails.partyId) {
        setMessage('Booking successfully recorded!');
      } else {
        setMessage('Please fill in all required fields');
      }
    } catch (error) {
      console.error('Error:', error);
      setMessage('Error occurred while processing your request.');
    }
  };

  const handleMarkerClick = (party) => {
    setSelected(party);
    setBookingDetails((prev) => ({
      ...prev,
      partyId: party.id,
    }));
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
              <h2 className="card-title">📅 Book and Track E-Waste Pickup</h2>
              <p className="card-subtitle">Schedule your e-waste collection with our certified partners</p>
            </div>
            
            {message && (
              <div className={`message ${message.includes('successfully') ? 'success-message' : 'error-message'}`}>
                {message}
              </div>
            )}

            <form onSubmit={handleSubmit} className="booking-form">
              <div className="form-group">
                <label className="form-label" htmlFor="email">
                  <span className="label-icon">📧</span> Email Address
                </label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  className="form-input"
                  placeholder="Enter your registered email"
                  value={bookingDetails.email}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="form-group">
                <label className="form-label" htmlFor="pickupDate">
                  <span className="label-icon">📅</span> Pickup Date
                </label>
                <input
                  type="date"
                  id="pickupDate"
                  name="pickupDate"
                  className="form-input"
                  value={bookingDetails.pickupDate}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="form-group">
                <label className="form-label" htmlFor="partyId">
                  <span className="label-icon">🏢</span> Selected Pickup Party ID
                </label>
                <input
                  type="text"
                  id="partyId"
                  name="partyId"
                  className="form-input"
                  placeholder="Will be auto-filled when you select from map below"
                  value={bookingDetails.partyId}
                  onChange={handleChange}
                  required
                  readOnly
                />
              </div>

              <div className="form-actions">
                <button type="submit" className="btn btn-primary">
                  <span className="btn-icon">✅</span> Book Pickup
                </button>
              </div>
            </form>
          </div>

          {/* Map Section */}
          <div className="card mt-4">
            <div className="card-header">
              <h3 className="card-title">🗺️ Select Pickup Party from Map</h3>
              <p className="card-subtitle">Click on any pickup party to select them for your booking</p>
            </div>
            <div className="map-container">
              {pickupParties.map((party) => (
                <div
                  key={party.id}
                  onClick={() => handleMarkerClick(party)}
                  className={`map-marker ${selected && selected.id === party.id ? 'selected' : ''}`}
                >
                  <div className="marker-icon">📍</div>
                  <div className="marker-content">
                    <strong>{party.name}</strong>
                    <div className="marker-details">
                      <span>ID: {party.id}</span>
                      <span>📍 {party.location}</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Selected Party Info */}
          {selected && (
            <div className="card mt-4">
              <div className="card-header">
                <h3 className="card-title">✅ Selected Pickup Party</h3>
              </div>
              <div className="selected-party-info">
                <div className="party-details">
                  <h4>{selected.name}</h4>
                  <div className="detail-row">
                    <span className="detail-label">ID:</span>
                    <span className="detail-value">{selected.id}</span>
                  </div>
                  <div className="detail-row">
                    <span className="detail-label">Location:</span>
                    <span className="detail-value">{selected.location}</span>
                  </div>
                  <div className="detail-row">
                    <span className="detail-label">Contact:</span>
                    <span className="detail-value">{selected.contact}</span>
                  </div>
                  <div className="detail-row">
                    <span className="detail-label">Email:</span>
                    <span className="detail-value">{selected.email}</span>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Booking Features */}
          <div className="card mt-4">
            <div className="card-header">
              <h3 className="card-title">🚀 Booking Features</h3>
            </div>
            <div className="grid grid-3">
              <div className="feature-item">
                <div className="feature-icon">📅</div>
                <h4>Flexible Scheduling</h4>
                <p>Choose your preferred pickup date and time</p>
              </div>
              <div className="feature-item">
                <div className="feature-icon">📍</div>
                <h4>Location Selection</h4>
                <p>Select from certified pickup partners in your area</p>
              </div>
              <div className="feature-item">
                <div className="feature-icon">📱</div>
                <h4>Real-time Tracking</h4>
                <p>Track your pickup status in real-time</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      <style jsx>{`
        .booking-form {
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

        .map-container {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
          gap: 1rem;
          padding: 1rem;
          background: linear-gradient(135deg, #f5f5f5 0%, #e8f5e8 100%);
          border-radius: 15px;
          min-height: 400px;
        }

        .map-marker {
          display: flex;
          align-items: center;
          padding: 1rem;
          background: white;
          border-radius: 10px;
          cursor: pointer;
          transition: all 0.3s ease;
          border: 2px solid transparent;
          box-shadow: 0 2px 10px rgba(0, 0, 0, 0.1);
        }

        .map-marker:hover {
          transform: translateY(-2px);
          box-shadow: 0 5px 20px rgba(0, 0, 0, 0.15);
          border-color: #4CAF50;
        }

        .map-marker.selected {
          border-color: #4CAF50;
          background: linear-gradient(135deg, #e8f5e8 0%, #f1f8e9 100%);
          transform: translateY(-2px);
          box-shadow: 0 5px 20px rgba(76, 175, 80, 0.3);
        }

        .marker-icon {
          font-size: 2rem;
          margin-right: 1rem;
        }

        .marker-content {
          flex: 1;
        }

        .marker-content strong {
          display: block;
          color: #344e41;
          margin-bottom: 0.5rem;
          font-size: 1.1rem;
        }

        .marker-details {
          display: flex;
          flex-direction: column;
          gap: 0.25rem;
          font-size: 0.9rem;
          color: #666;
        }

        .selected-party-info {
          padding: 1rem;
          background: linear-gradient(135deg, rgba(76, 175, 80, 0.1) 0%, rgba(76, 175, 80, 0.05) 100%);
          border-radius: 10px;
          border: 1px solid rgba(76, 175, 80, 0.2);
        }

        .party-details h4 {
          color: #344e41;
          margin-bottom: 1rem;
          font-size: 1.3rem;
        }

        .detail-row {
          display: flex;
          justify-content: space-between;
          margin-bottom: 0.5rem;
          padding: 0.25rem 0;
        }

        .detail-label {
          font-weight: 600;
          color: #2e7d32;
        }

        .detail-value {
          color: #344e41;
        }

        .feature-item {
          text-align: center;
          padding: 1.5rem;
          background: linear-gradient(135deg, rgba(255, 255, 255, 0.1) 0%, rgba(255, 255, 255, 0.05) 100%);
          border-radius: 15px;
          backdrop-filter: blur(10px);
          border: 1px solid rgba(255, 255, 255, 0.2);
          transition: all 0.3s ease;
        }

        .feature-item:hover {
          transform: translateY(-3px);
          box-shadow: 0 10px 25px rgba(0, 0, 0, 0.1);
        }

        .feature-icon {
          font-size: 2.5rem;
          margin-bottom: 1rem;
        }

        .feature-item h4 {
          color: #344e41;
          margin-bottom: 0.5rem;
          font-size: 1.2rem;
        }

        .feature-item p {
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

          .map-container {
            grid-template-columns: 1fr;
          }

          .map-marker {
            flex-direction: column;
            text-align: center;
          }

          .marker-icon {
            margin-right: 0;
            margin-bottom: 0.5rem;
          }
        }
      `}</style>
    </div>
  );
};

export default BookingTracking;
