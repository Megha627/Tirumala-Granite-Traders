import React, { useMemo, useState } from 'react';
import './customer-original.css';

const categories = ['Black', 'Grey', 'White', 'Red'];

// Local product catalogue: no API or backend server is required.
const localProducts = [
  { id: 'absolute-black', name: 'Absolute Black', category: 'Black', price: 100, unit: 'sq.ft', image: '/images/absolute-black.jpeg', description: 'Absolute Black granite with a deep black natural appearance.', available: true },
  { id: 'cats-eye-black', name: 'Black Granite (Cats Eye)', category: 'Black', price: 120, unit: 'sq.ft', image: '/images/cats-eye-black.jpeg', description: 'Black Cats Eye granite with distinctive natural patterning.', available: true },
  { id: 'grey-granite', name: 'Grey Granite', category: 'Grey', price: 110, unit: 'sq.ft', image: '/images/grey-granite.jpeg', description: 'Grey granite with a balanced tone and natural stone texture.', available: true },
  { id: 'white-granite', name: 'White Granite', category: 'White', price: 130, unit: 'sq.ft', image: '/images/white-granite.jpeg', description: 'White granite with natural grey and burgundy details.', available: true },
  { id: 'red-rajashree', name: 'Red Granite (Rajashree)', category: 'Red', price: 125, unit: 'sq.ft', image: '/images/red-rajashree.jpeg', description: 'Rajashree red granite with a warm natural appearance.', available: true }
];

const detailCopy = {
  'absolute-black': {
    features: ['Deep black colour with a neat natural appearance', 'Fine natural texture', 'A versatile choice for modern and traditional spaces'],
    applications: ['Kitchen countertops', 'Flooring', 'Staircases', 'Wall cladding'],
    finishes: 'Polished and honed options, subject to availability',
    care: 'Clean with a soft cloth and mild stone-safe cleaner. Avoid harsh acidic products.'
  },
  'cats-eye-black': {
    features: ['Dark base with distinctive natural patterning', 'Natural grain variations from slab to slab', 'Adds visual interest to interior spaces'],
    applications: ['Kitchen platforms', 'Flooring', 'Staircases', 'Feature walls'],
    finishes: 'Polished and honed options, subject to availability',
    care: 'Use a soft cloth and mild stone-safe cleaner. Avoid abrasive pads and harsh chemicals.'
  },
  'grey-granite': {
    features: ['Balanced grey tone', 'Fine natural stone texture', 'Neutral appearance that pairs well with many interior styles'],
    applications: ['Kitchen countertops', 'Flooring', 'Staircases', 'Bathroom and wall surfaces'],
    finishes: 'Polished and honed options, subject to availability',
    care: 'Clean regularly with a soft cloth and mild stone-safe cleaner. Ask the supplier about sealing.'
  },
  'white-granite': {
    features: ['Light background with natural grey and burgundy details', 'Individual natural pattern variations', 'Bright appearance for a range of interior styles'],
    applications: ['Kitchen countertops', 'Vanity tops', 'Flooring', 'Wall cladding'],
    finishes: 'Polished and honed options, subject to availability',
    care: 'Wipe spills promptly and clean with a soft cloth and mild stone-safe cleaner.'
  },
  'red-rajashree': {
    features: ['Warm red natural appearance', 'Characteristic natural grain', 'Distinctive look for residential and commercial spaces'],
    applications: ['Flooring', 'Kitchen countertops', 'Staircases', 'Wall cladding'],
    finishes: 'Polished and honed options, subject to availability',
    care: 'Use a soft cloth and mild stone-safe cleaner. Avoid abrasive materials and harsh acidic products.'
  }
};

function ProductModal({ product, onClose }) {
  if (!product) return null;

  const fallback = detailCopy[product.id] || detailCopy['absolute-black'];
  const features = Array.isArray(product.features) ? product.features : fallback.features;
  const applications = Array.isArray(product.applications) ? product.applications : fallback.applications;
  const finishes = product.finishes || fallback.finishes;
  const maintenance = product.maintenance || fallback.care;

  return (
    <div className="modal-backdrop" role="presentation" onClick={onClose}>
      <section
        className="detail-modal granite-detail-modal"
        role="dialog"
        aria-modal="true"
        aria-labelledby="product-detail-title"
        onClick={e => e.stopPropagation()}
      >
        <button className="modal-close" aria-label="Close product details" onClick={onClose}>×</button>
        <img src={product.image} alt={product.name} onError={e => { e.currentTarget.style.display = 'none'; }} />
        <div className="modal-copy">
          <p className="eyebrow">{product.category} GRANITE</p>
          <h2 id="product-detail-title">{product.name}</h2>
          <p className="detail-description">{product.description}</p>

          <h4>Product Information</h4>
          <div className="granite-specifications">
            <p><b>Product:</b> {product.name}</p>
            <p><b>Stone type:</b> Natural granite</p>
            <p><b>Colour:</b> {product.category}</p>
            <p><b>Price:</b> ₹{product.price} / {product.unit || 'sq.ft'}</p>
            <p><b>Availability:</b> {product.available === false ? 'Please enquire' : 'Available collection'}</p>
          </div>

          <h4>Key Features</h4>
          <ul>{features.map((feature, index) => <li key={`${product.id}-feature-${index}`}>{feature}</li>)}</ul>

          <h4>Suitable Applications</h4>
          <ul>{applications.map((application, index) => <li key={`${product.id}-application-${index}`}>{application}</li>)}</ul>

          <h4>Finishes</h4>
          <p>{finishes}</p>

          <h4>Maintenance</h4>
          <p>{maintenance}</p>

          <p className="specification-note">Slab thickness, dimensions and exact stock availability should be confirmed with the supplier before ordering.</p>
          <h3>₹{product.price} <small>/ {product.unit || 'sq.ft'}</small></h3>
          <button type="button" className="modal-action" onClick={onClose}>Close</button>
        </div>
      </section>
    </div>
  );
}

function App() {
  const [page, setPage] = useState(window.location.pathname.toLowerCase().includes('products') ? 'products' : 'dashboard');
  const products = localProducts;
  const [category, setCategory] = useState(new URLSearchParams(window.location.search).get('category') || '');
  const [search, setSearch] = useState('');
  const [searchInput, setSearchInput] = useState('');
  const [selected, setSelected] = useState(null);
  

  function navigate(next, nextCategory = '') {
    const url = next === 'products'
      ? `/products${nextCategory ? `?category=${encodeURIComponent(nextCategory)}` : ''}`
      : '/customer';
    window.history.pushState({}, '', url);
    setPage(next);
    setCategory(nextCategory);
    setSearch('');
    setSearchInput('');
    setSelected(null);
  }

  const visibleProducts = useMemo(() => {
    let list = products;
    const selectedCategory = category.trim().toLowerCase();
    if (selectedCategory) list = list.filter(p => String(p.category || '').toLowerCase() === selectedCategory);
    const q = search.trim().toLowerCase();
    if (q) {
      const exactCategory = categories.find(c => c.toLowerCase() === q);
      if (exactCategory) {
        list = list.filter(p => String(p.category || '').toLowerCase() === exactCategory.toLowerCase());
      } else {
        // Search product name and category only. Descriptions may mention other colours.
        list = list.filter(p => `${p.name || ''} ${p.category || ''}`.toLowerCase().includes(q));
      }
    }
    return list;
  }, [products, category, search]);

  const sidebar = (
    <aside className="sidebar">
      <h2>TIRUMALA</h2><p>GRANITE TRADERS</p>
      <nav>
        <a className={page === 'dashboard' ? 'active' : ''} href="/customer" onClick={e => { e.preventDefault(); navigate('dashboard'); }}>Dashboard</a>
        <a className={page === 'products' ? 'active' : ''} href="/products" onClick={e => { e.preventDefault(); navigate('products'); }}>Products</a>
        <a href="/legacy/customer-orders.html">My Orders</a>
        <a href="/legacy/track-order.html">Track Order</a>
        <a href="/legacy/customer-profile.html">My Profile</a>
        <a href="/legacy/index.html" onClick={() => localStorage.removeItem('tirumalaLoggedIn')}>Logout</a>
      </nav>
    </aside>
  );

  return (
    <div className="customer-react-shell">
      {sidebar}
      {page === 'products' ? (
        <main className="main-content react-products-main">
          <header><div><h1>Our Granite Products</h1><p>Choose from our five available granite varieties.</p></div><span>Customer</span></header>
          <section className="products-toolbar" aria-label="Product filters">
            <input
              className="products-search-input"
              value={searchInput}
              onChange={e => setSearchInput(e.target.value)}
              onKeyDown={e => { if (e.key === 'Enter') setSearch(searchInput); }}
              placeholder="Search granite by name"
              aria-label="Search granite by name"
            />
            <select className="products-category-select" value={category} onChange={e => setCategory(e.target.value)} aria-label="Filter by category">
              <option value="">All Categories</option>
              {categories.map(c => <option key={c} value={c}>{c} Granite</option>)}
            </select>
            <button type="button" className="products-search-button" onClick={() => setSearch(searchInput)}>Search</button>
            <button type="button" className="products-reset-button" onClick={() => { setSearch(''); setSearchInput(''); setCategory(''); }}>Reset</button>
            <span className="products-result-count">{visibleProducts.length} products</span>
          </section>
          <section className="products-grid react-products-grid">
            {visibleProducts.length ? visibleProducts.map(p => (
              <article className="product-card" key={p.id}>
                <img src={p.image} alt={p.name} onError={e => { e.currentTarget.style.visibility = 'hidden'; }} />
                <h3>{p.name}</h3>
                <p className="product-category-label">Category: {p.category} Granite</p>
                <div className="price-row"><b>Price: ₹{p.price} <small>/ sq.ft</small></b><button className="details-btn" onClick={() => setSelected(p)}>View Details</button></div>
              </article>
            )) : <div className="empty"><b>No matching granite products found.</b><p>Try another name or choose All.</p></div>}
          </section>
          <button className="react-back-button" onClick={() => navigate('dashboard')}>Back to Customer Dashboard</button>
        </main>
      ) : (
        <main className="main-content">
          <header><div><h1>Customer Dashboard</h1><p>Welcome to Tirumala Granite Traders</p></div><span>Customer</span></header>
          <section className="welcome"><h2>Welcome!</h2><p>Explore our five granite varieties at clear per-square-foot prices.</p><button className="gold-btn" onClick={() => navigate('products')}>Explore Products <span>→</span></button></section>
          <section className="stats">
            <div className="stat-card"><h3>5</h3><p>Granite Varieties</p></div>
            <div className="stat-card"><h3>₹100</h3><p>Starting Price / sq.ft</p></div>
            <div className="stat-card"><h3>5</h3><p>Available Collections</p></div>
          </section>
          <section className="catalogue">
            <div className="section-head"><h2>Our Granite Collection</h2><button className="text-btn" onClick={() => navigate('products')}>View all products →</button></div>
            <div className="catalogue-grid">
              {products.map(p => <article className="product-card" key={p.id}>
                <img src={p.image} alt={p.name} onError={e => { e.currentTarget.style.visibility = 'hidden'; }} />
                <h3>{p.name}</h3>
                <div className="price-row"><b>₹{p.price} <small>/ sq.ft</small></b><button className="details-btn" onClick={() => setSelected(p)}>View Details</button></div>
              </article>)}
            </div>
          </section>
        </main>
      )}
      <ProductModal product={selected} onClose={() => setSelected(null)} />
    </div>
  );
}
export default App;
