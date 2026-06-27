import React, { useState } from 'react';
import ProductList from './ProductList';
import CartItem from './CartItem';
import AboutUs from './AboutUs';
import { useSelector } from 'react-redux';
import './App.css';

function App() {
  const [view, setView] = useState('landing'); // 'landing', 'products', 'cart'
  const cartItems = useSelector((state) => state.cart.items);
  const totalItems = cartItems.reduce((total, item) => total + item.quantity, 0);

  const navigateTo = (newView) => {
    setView(newView);
  };

  return (
    <div className="app-container">
      {view !== 'landing' && (
        <nav className="navbar">
          <div className="nav-brand" style={{ fontSize: '1.5rem', fontWeight: 'bold' }}>
            Paradise Nursery
          </div>
          <div className="nav-links">
            <button className="nav-link" onClick={() => navigateTo('products')}>Plants</button>
            <div className="cart-icon" onClick={() => navigateTo('cart')}>
              🛒
              {totalItems > 0 && <span className="cart-count">{totalItems}</span>}
            </div>
          </div>
        </nav>
      )}

      {view === 'landing' && (
        <div className="landing-page">
          <h1>Paradise Nursery</h1>
          <p>Where Green Meets Serenity</p>
          <button className="get-started-btn" onClick={() => navigateTo('products')}>
            Get Started
          </button>
          <div style={{ marginTop: '50px', backgroundColor: 'rgba(0,0,0,0.6)', padding: '20px', borderRadius: '10px' }}>
             <AboutUs />
          </div>
        </div>
      )}

      {view === 'products' && <ProductList onNavigate={navigateTo} />}
      {view === 'cart' && <CartItem onNavigate={navigateTo} />}
    </div>
  );
}

export default App;
