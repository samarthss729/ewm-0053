import React, { useEffect, useState } from 'react';

const OffersAndDiscounts = () => {
  const [offers, setOffers] = useState([
    { id: 1, title: 'Smartphone Recycling Bonus', description: 'Get ₹500 extra for recycling smartphones older than 3 years', image_url: '/img1.png' },
    { id: 2, title: 'Laptop Trade-in Special', description: 'Exchange your old laptop and get 20% off on new purchase', image_url: '/img2.png' },
    { id: 3, title: 'Bulk Electronics Discount', description: 'Recycle 5+ electronic items and get 15% additional cashback', image_url: '/img3.png' },
    { id: 4, title: 'Gaming Console Upgrade', description: 'Trade your old gaming console for ₹2000 instant credit', image_url: '/img4.png' },
    { id: 5, title: 'Corporate E-Waste Program', description: 'Special rates for businesses recycling 50+ devices monthly', image_url: '/img5.png' },
    { id: 6, title: 'Tablet Recycling Reward', description: 'Get ₹300 bonus for recycling tablets and iPads', image_url: '/img1.png' },
    { id: 7, title: 'Home Appliance Exchange', description: 'Recycle old appliances and get 10% off on new ones', image_url: '/img2.png' },
    { id: 8, title: 'Student Electronics Program', description: 'Special 25% bonus for students recycling laptops/phones', image_url: '/img3.png' },
    { id: 9, title: 'Seasonal E-Waste Drive', description: 'Limited time: Double rewards on all electronic recycling', image_url: '/img4.png' },
    { id: 10, title: 'Premium Device Collection', description: 'Get ₹1000 extra for recycling high-end smartphones and laptops', image_url: '/img5.png' }
  ]);

  useEffect(() => {
    // Hard-coded data is already set above
    // No need to fetch from API
  }, []);

  return (
    <div className="offers-container font-20">
      <style>{`
        .font-20 {
          
          font-family: Arial;
        }
        .card {
          border: 1px solid #ccc;
          padding: 15px;
          border-radius: 10px;
          width: 300px;
          margin: 15px;
          box-shadow: 0 2px 6px rgba(0,0,0,0.1);
        }
        .card img {
          max-width: 100%;
          height: 200px;
          object-fit: cover;
          border-radius: 5px;
        }
        .cards-container {
          display: flex;
          flex-wrap: wrap;
          justify-content: center;
        }
      `}</style>

      <header>
        <div className="header-content">
          <img src="/ewastelogo.png" alt="E-Waste Logo" className="logo" />
          <h1>E-Waste Management</h1>
        </div>
        <nav>
          <ul className="navbar">
          <li><a href="/">Home</a></li>
<li><a href="/register">Register</a></li>
<li><a href="/login">Logout</a></li>
<li><a href="/info">E-Waste Info</a></li>
<li><a href="/ewaste-details">E-Waste Details</a></li>
<li><a href="/pickup-details">Pick-Up Party</a></li>
<li><a href="/booking-tracking">Booking & Tracking</a></li>
<li><a href="/news">News and Updates</a></li>
<li> <a href="/faq">FAQs</a></li>
<li><a href="/business">Business</a></li>
<li><a href="/device-processing">Device Processing</a></li>
<li><a href="/offers">Offers & Discounts</a></li>
          </ul>
        </nav>
      </header>

      <h2>Offers & Discounts</h2>
      <div className="cards-container">
        {offers.map((offer) => (
          <div className="card" key={offer.id}>
            <img src={offer.image_url} alt={offer.title} />
            <h3>{offer.title}</h3>
            <p>{offer.description}</p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default OffersAndDiscounts;
