import React, { useState, useEffect } from 'react';
import './App.css';

const CATEGORIES = ['All', 'Burgers', 'Pizza', 'Sushi', 'Tacos', 'Desserts', 'Drinks'];

const MENU = [
  { id: 1, name: 'Smash Burger', cat: 'Burgers', price: 13.99, rating: 4.9, time: '18 min', emoji: '🍔', desc: 'Double smash patty, American cheese, secret sauce', popular: true, cal: 680 },
  { id: 2, name: 'Crispy Chicken Burger', cat: 'Burgers', price: 12.49, rating: 4.7, time: '20 min', emoji: '🍗', desc: 'Buttermilk fried chicken, slaw, pickles', popular: false, cal: 590 },
  { id: 3, name: 'Margherita Pizza', cat: 'Pizza', price: 14.99, rating: 4.8, time: '25 min', emoji: '🍕', desc: 'San Marzano tomato, buffalo mozzarella, basil', popular: true, cal: 720 },
  { id: 4, name: 'Pepperoni Feast', cat: 'Pizza', price: 16.99, rating: 4.6, time: '25 min', emoji: '🍕', desc: 'Triple pepperoni, mozzarella, chilli flakes', popular: false, cal: 890 },
  { id: 5, name: 'Salmon Nigiri (6pc)', cat: 'Sushi', price: 15.99, rating: 4.9, time: '15 min', emoji: '🍣', desc: 'Atlantic salmon, seasoned sushi rice, wasabi', popular: true, cal: 320 },
  { id: 6, name: 'Dragon Roll', cat: 'Sushi', price: 17.99, rating: 4.8, time: '20 min', emoji: '🥢', desc: 'Shrimp tempura, avocado, eel sauce', popular: false, cal: 480 },
  { id: 7, name: 'Street Tacos (3pc)', cat: 'Tacos', price: 11.99, rating: 4.7, time: '15 min', emoji: '🌮', desc: 'Carne asada, cilantro, onion, salsa verde', popular: true, cal: 420 },
  { id: 8, name: 'Fish Tacos', cat: 'Tacos', price: 12.99, rating: 4.5, time: '15 min', emoji: '🌮', desc: 'Battered cod, chipotle mayo, red cabbage', popular: false, cal: 390 },
  { id: 9, name: 'Churros & Dip', cat: 'Desserts', price: 7.99, rating: 4.8, time: '10 min', emoji: '🍩', desc: 'Cinnamon churros, chocolate dipping sauce', popular: false, cal: 520 },
  { id: 10, name: 'Tiramisu', cat: 'Desserts', price: 8.99, rating: 4.9, time: '5 min', emoji: '🍰', desc: 'Espresso soaked ladyfingers, mascarpone', popular: true, cal: 410 },
  { id: 11, name: 'Mango Lassi', cat: 'Drinks', price: 4.99, rating: 4.7, time: '5 min', emoji: '🥭', desc: 'Alphonso mango, yogurt, cardamom', popular: false, cal: 180 },
  { id: 12, name: 'Matcha Latte', cat: 'Drinks', price: 5.49, rating: 4.8, time: '5 min', emoji: '🍵', desc: 'Ceremonial grade matcha, oat milk', popular: true, cal: 120 },
];

const RESTAURANTS = [
  { name: "Burger Bros", cuisine: "American", rating: 4.9, time: "20–30 min", fee: "Free delivery", emoji: "🍔", color: "#ff6b35" },
  { name: "Sakura Sushi", cuisine: "Japanese", rating: 4.8, time: "15–25 min", fee: "$1.99 delivery", emoji: "🍣", color: "#e91e8c" },
  { name: "Pizza Palazzo", cuisine: "Italian", rating: 4.7, time: "25–35 min", fee: "Free delivery", emoji: "🍕", color: "#f4a261" },
];

export default function App() {
  const [page, setPage] = useState('home');
  const [category, setCategory] = useState('All');
  const [cart, setCart] = useState([]);
  const [search, setSearch] = useState('');
  const [orderPlaced, setOrderPlaced] = useState(false);
  const [selectedItem, setSelectedItem] = useState(null);

  const filtered = MENU.filter(item => {
    const matchCat = category === 'All' || item.cat === category;
    const matchSearch = item.name.toLowerCase().includes(search.toLowerCase());
    return matchCat && matchSearch;
  });

  const cartTotal = cart.reduce((acc, i) => acc + i.price * i.qty, 0);
  const cartCount = cart.reduce((acc, i) => acc + i.qty, 0);

  function addToCart(item) {
    setCart(prev => {
      const existing = prev.find(i => i.id === item.id);
      if (existing) return prev.map(i => i.id === item.id ? { ...i, qty: i.qty + 1 } : i);
      return [...prev, { ...item, qty: 1 }];
    });
  }

  function removeFromCart(id) {
    setCart(prev => {
      const existing = prev.find(i => i.id === id);
      if (existing.qty === 1) return prev.filter(i => i.id !== id);
      return prev.map(i => i.id === id ? { ...i, qty: i.qty - 1 } : i);
    });
  }

  function placeOrder() {
    setOrderPlaced(true);
    setCart([]);
    setTimeout(() => { setOrderPlaced(false); setPage('home'); }, 3000);
  }

  const cartQty = (id) => cart.find(i => i.id === id)?.qty || 0;

  return (
    <div className="app">
      <nav className="navbar">
        <div className="nav-logo" onClick={() => setPage('home')}>🍽 Foodie</div>
        <div className="nav-links">
          <span className={page === 'home' ? 'nav-link active' : 'nav-link'} onClick={() => setPage('home')}>Menu</span>
          <span className={page === 'orders' ? 'nav-link active' : 'nav-link'} onClick={() => setPage('orders')}>Orders</span>
        </div>
        <button className="cart-btn" onClick={() => setPage('cart')}>
          🛒 Cart {cartCount > 0 && <span className="cart-badge">{cartCount}</span>}
        </button>
      </nav>

      {orderPlaced && (
        <div className="order-toast">✅ Order placed! Arriving in ~25 min 🛵</div>
      )}

      {page === 'home' && (
        <div className="home">
          <div className="hero">
            <div className="hero-text">
              <h1>Hungry? <span className="accent">We got you.</span></h1>
              <p>Fresh food from the best restaurants, delivered to your door.</p>
              <div className="search-bar">
                <span className="search-icon">🔍</span>
                <input
                  type="text"
                  placeholder="Search for food..."
                  value={search}
                  onChange={e => setSearch(e.target.value)}
                />
              </div>
            </div>
            <div className="hero-img">🍔🍕🍣</div>
          </div>

          <section className="section">
            <h2 className="section-title">Top restaurants</h2>
            <div className="restaurant-grid">
              {RESTAURANTS.map((r, i) => (
                <div className="restaurant-card" key={i} style={{ borderTop: `3px solid ${r.color}` }}>
                  <div className="rest-emoji">{r.emoji}</div>
                  <div>
                    <div className="rest-name">{r.name}</div>
                    <div className="rest-meta">{r.cuisine} · ⭐ {r.rating}</div>
                    <div className="rest-info">{r.time} · {r.fee}</div>
                  </div>
                </div>
              ))}
            </div>
          </section>

          <section className="section">
            <div className="menu-header">
              <h2 className="section-title">What's on the menu</h2>
              <div className="cats">
                {CATEGORIES.map(c => (
                  <button key={c} className={category === c ? 'cat-btn active' : 'cat-btn'} onClick={() => setCategory(c)}>{c}</button>
                ))}
              </div>
            </div>

            <div className="menu-grid">
              {filtered.map(item => (
                <div className="menu-card" key={item.id} onClick={() => setSelectedItem(item)}>
                  <div className="menu-emoji">{item.emoji}</div>
                  <div className="menu-info">
                    <div className="menu-top">
                      <span className="menu-name">{item.name}</span>
                      {item.popular && <span className="popular-badge">Popular</span>}
                    </div>
                    <div className="menu-desc">{item.desc}</div>
                    <div className="menu-meta">⭐ {item.rating} · ⏱ {item.time} · {item.cal} cal</div>
                    <div className="menu-bottom">
                      <span className="menu-price">${item.price.toFixed(2)}</span>
                      {cartQty(item.id) === 0 ? (
                        <button className="add-btn" onClick={e => { e.stopPropagation(); addToCart(item); }}>+ Add</button>
                      ) : (
                        <div className="qty-control" onClick={e => e.stopPropagation()}>
                          <button onClick={() => removeFromCart(item.id)}>−</button>
                          <span>{cartQty(item.id)}</span>
                          <button onClick={() => addToCart(item)}>+</button>
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              ))}
              {filtered.length === 0 && <div className="empty">No items found 😔</div>}
            </div>
          </section>
        </div>
      )}

      {page === 'cart' && (
        <div className="cart-page">
          <h2 className="page-heading">Your cart</h2>
          {cart.length === 0 ? (
            <div className="empty-cart">
              <div className="empty-cart-icon">🛒</div>
              <p>Your cart is empty</p>
              <button className="btn-orange" onClick={() => setPage('home')}>Browse menu</button>
            </div>
          ) : (
            <div className="cart-layout">
              <div className="cart-items">
                {cart.map(item => (
                  <div className="cart-item" key={item.id}>
                    <div className="cart-emoji">{item.emoji}</div>
                    <div className="cart-item-info">
                      <div className="cart-item-name">{item.name}</div>
                      <div className="cart-item-price">${item.price.toFixed(2)} each</div>
                    </div>
                    <div className="qty-control">
                      <button onClick={() => removeFromCart(item.id)}>−</button>
                      <span>{item.qty}</span>
                      <button onClick={() => addToCart(item)}>+</button>
                    </div>
                    <div className="cart-item-total">${(item.price * item.qty).toFixed(2)}</div>
                  </div>
                ))}
              </div>

              <div className="order-summary">
                <h3>Order summary</h3>
                <div className="summary-row"><span>Subtotal</span><span>${cartTotal.toFixed(2)}</span></div>
                <div className="summary-row"><span>Delivery fee</span><span className="green">Free</span></div>
                <div className="summary-row"><span>Tax (8%)</span><span>${(cartTotal * 0.08).toFixed(2)}</span></div>
                <div className="summary-divider"></div>
                <div className="summary-row total"><span>Total</span><span>${(cartTotal * 1.08).toFixed(2)}</span></div>
                <button className="btn-orange full" onClick={placeOrder}>Place order 🛵</button>
                <button className="btn-ghost full" onClick={() => setPage('home')}>+ Add more items</button>
              </div>
            </div>
          )}
        </div>
      )}

      {page === 'orders' && (
        <div className="orders-page">
          <h2 className="page-heading">Your orders</h2>
          <div className="order-card">
            <div className="order-header">
              <span className="order-status active">🛵 On the way</span>
              <span className="order-time">~12 min</span>
            </div>
            <div className="order-items-list">Smash Burger × 1 · Matcha Latte × 2</div>
            <div className="order-total">$24.47 · Burger Bros</div>
          </div>
          <div className="order-card past">
            <div className="order-header">
              <span className="order-status done">✅ Delivered</span>
              <span className="order-time">Yesterday</span>
            </div>
            <div className="order-items-list">Dragon Roll × 1 · Mango Lassi × 1</div>
            <div className="order-total">$23.47 · Sakura Sushi</div>
          </div>
        </div>
      )}

      {selectedItem && (
        <div className="modal-overlay" onClick={() => setSelectedItem(null)}>
          <div className="item-modal" onClick={e => e.stopPropagation()}>
            <button className="modal-close" onClick={() => setSelectedItem(null)}>✕</button>
            <div className="modal-emoji">{selectedItem.emoji}</div>
            <h2 className="modal-name">{selectedItem.name}</h2>
            <p className="modal-desc">{selectedItem.desc}</p>
            <div className="modal-meta">⭐ {selectedItem.rating} · ⏱ {selectedItem.time} · {selectedItem.cal} cal</div>
            <div className="modal-price">${selectedItem.price.toFixed(2)}</div>
            <button className="btn-orange full" onClick={() => { addToCart(selectedItem); setSelectedItem(null); }}>
              Add to cart
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
