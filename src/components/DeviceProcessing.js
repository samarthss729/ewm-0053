import React, { useState } from 'react';

const DeviceProcessing = () => {
  const [description, setDescription] = useState('');
  const [recommendation, setRecommendation] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      // AI-based processing logic
      const lowerDescription = description.toLowerCase();
      let recommendation = '';

      if (lowerDescription.includes('smartphone') || lowerDescription.includes('phone') || lowerDescription.includes('mobile')) {
        if (lowerDescription.includes('battery') || lowerDescription.includes('charging')) {
          recommendation = '🔋 Battery Issue Detected: Your smartphone has battery problems. We recommend:\n1. Remove the battery safely if possible\n2. Store in a cool, dry place\n3. Contact our certified technicians for battery recycling\n4. Estimated value: ₹300-800 depending on model\n5. Processing time: 2-3 business days';
        } else if (lowerDescription.includes('screen') || lowerDescription.includes('display')) {
          recommendation = '📱 Screen Damage Detected: Your smartphone has display issues. We recommend:\n1. Backup all data before recycling\n2. Remove SIM card and memory card\n3. Factory reset if possible\n4. Estimated value: ₹500-1500 depending on model\n5. Processing time: 1-2 business days';
        } else {
          recommendation = '📱 Smartphone Processing: Your smartphone will be processed as follows:\n1. Data sanitization and secure wiping\n2. Component separation (battery, screen, motherboard)\n3. Material recovery (gold, silver, copper)\n4. Estimated value: ₹200-1000 depending on condition\n5. Processing time: 3-5 business days';
        }
      } else if (lowerDescription.includes('laptop') || lowerDescription.includes('computer')) {
        if (lowerDescription.includes('hard drive') || lowerDescription.includes('storage')) {
          recommendation = '💻 Laptop with Storage Issues: Your laptop has storage problems. We recommend:\n1. Secure data backup before recycling\n2. Remove hard drive for secure destruction\n3. Separate battery for safe recycling\n4. Estimated value: ₹1000-3000 depending on specifications\n5. Processing time: 5-7 business days';
        } else {
          recommendation = '💻 Laptop Processing: Your laptop will be processed as follows:\n1. Secure data destruction\n2. Component disassembly\n3. Material recovery (aluminum, copper, rare earth metals)\n4. Estimated value: ₹800-2500 depending on age and specs\n5. Processing time: 5-7 business days';
        }
      } else if (lowerDescription.includes('tablet') || lowerDescription.includes('ipad')) {
        recommendation = '📱 Tablet Processing: Your tablet will be processed as follows:\n1. Screen and battery separation\n2. Circuit board recovery\n3. Material extraction (lithium, aluminum)\n4. Estimated value: ₹400-1200 depending on model\n5. Processing time: 2-4 business days';
      } else if (lowerDescription.includes('gaming') || lowerDescription.includes('console')) {
        recommendation = '🎮 Gaming Console Processing: Your gaming console will be processed as follows:\n1. Component disassembly\n2. Circuit board recovery\n3. Plastic and metal separation\n4. Estimated value: ₹600-2000 depending on model\n5. Processing time: 3-5 business days';
      } else if (lowerDescription.includes('tv') || lowerDescription.includes('television')) {
        recommendation = '📺 TV Processing: Your television will be processed as follows:\n1. Screen glass recovery\n2. Circuit board extraction\n3. Plastic casing recycling\n4. Estimated value: ₹300-800 depending on size\n5. Processing time: 4-6 business days';
      } else {
        recommendation = '🔧 General E-Waste Processing: Your electronic device will be processed as follows:\n1. Initial assessment and categorization\n2. Safe disassembly by certified technicians\n3. Material separation and recovery\n4. Secure data destruction (if applicable)\n5. Estimated value: ₹100-500 depending on device type\n6. Processing time: 3-7 business days';
      }

      setRecommendation(recommendation);
    } catch (error) {
      console.error('Error:', error);
      setRecommendation('Error processing your request.');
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
            <li><a href="/faq">FAQ</a></li>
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
              <h2 className="card-title">🤖 AI-based E-Waste Processing Advisor</h2>
              <p className="card-subtitle">Get intelligent recommendations for your electronic waste</p>
            </div>

            <form onSubmit={handleSubmit} className="advisor-form">
              <div className="form-group">
                <label className="form-label" htmlFor="description">
                  <span className="label-icon">📝</span> Device Description
                </label>
                <textarea
                  id="description"
                  className="form-input form-textarea"
                  placeholder="e.g. old broken smartphone with battery issues, laptop with cracked screen, gaming console not working..."
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  required
                />
              </div>

              <div className="form-actions">
                <button type="submit" className="btn btn-primary">
                  <span className="btn-icon">🔍</span> Get AI Recommendation
                </button>
              </div>
            </form>
          </div>

          {recommendation && (
            <div className="card mt-4">
              <div className="card-header">
                <h3 className="card-title">🎯 AI Recommendation</h3>
              </div>
              <div className="recommendation-content">
                <pre className="recommendation-text">{recommendation}</pre>
              </div>
            </div>
          )}

          {/* AI Features Section */}
          <div className="card mt-4">
            <div className="card-header">
              <h3 className="card-title">🧠 AI Processing Features</h3>
            </div>
            <div className="grid grid-3">
              <div className="feature-item">
                <div className="feature-icon">🔍</div>
                <h4>Smart Analysis</h4>
                <p>AI analyzes device condition and issues</p>
              </div>
              <div className="feature-item">
                <div className="feature-icon">💰</div>
                <h4>Value Estimation</h4>
                <p>Get accurate recycling value estimates</p>
              </div>
              <div className="feature-item">
                <div className="feature-icon">⏱️</div>
                <h4>Processing Time</h4>
                <p>Know exactly how long recycling takes</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      <style jsx>{`
        .advisor-form {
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

        .recommendation-content {
          padding: 1rem;
          background: linear-gradient(135deg, rgba(76, 175, 80, 0.1) 0%, rgba(76, 175, 80, 0.05) 100%);
          border-radius: 10px;
          border: 1px solid rgba(76, 175, 80, 0.2);
        }

        .recommendation-text {
          white-space: pre-line;
          font-family: 'Courier New', monospace;
          font-size: 0.95rem;
          line-height: 1.6;
          color: #2e7d32;
          margin: 0;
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
        }
      `}</style>
    </div>
  );
};

export default DeviceProcessing;
