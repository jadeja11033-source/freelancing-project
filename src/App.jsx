import { useState } from 'react';
import './App.css';

const PRODUCTS = [
  { id: 1, name: "Premium Watch", price: "2,499", emoji: "⌚" },
  { id: 2, name: "Wireless Buds", price: "1,599", emoji: "🎧" },
  { id: 3, name: "Smart Bottle", price: "899", emoji: "🍼" },
];

function App() {
  const [cart, setCart] = useState(0);

  return (
    <div>
      {/* Navigation */}
      <nav className="navbar">
        <h2 style={{color: '#764ba2'}}>GadgetStore</h2>
        <div>
          <span>Cart <span className="cart-badge">{cart}</span></span>
        </div>
      </nav>

      {/* Hero Section */}
      <header className="hero">
        <h1>Bhai, Aaj Ka Deal Mast Hai! 🔥</h1>
        <p>Premium Gadgets at Freelance Friendly Prices</p>
      </header>

      {/* Product List */}
      <main className="product-grid">
        {PRODUCTS.map((item) => (
          <div key={item.id} className="product-card">
            <div style={{fontSize: '60px'}}>{item.emoji}</div>
            <h3>{item.name}</h3>
            <p className="price">₹{item.price}</p>
            <button 
              className="buy-btn"
              onClick={() => setCart(cart + 1)}
            >
              Add to Cart
            </button>
          </div>
        ))}
      </main>

      <footer style={{textAlign: 'center', padding: '40px', color: '#888'}}>
        <p>© 2024 My Freelance Agency. All rights reserved.</p>
      </footer>
    </div>
  );
}

export default App;