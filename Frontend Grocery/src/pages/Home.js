import React from 'react';
import { Link } from 'react-router-dom';
import { useApp } from '../context/AppContext';
import ProductCard from '../components/ProductCard';
import './Home.css';

const Home = () => {
  const { products } = useApp();

  return (
    <div className="home">
      <section className="hero">
        <div className="container">
          <h1>Welcome to CartAdd</h1>
          <p>Fresh groceries delivered to your doorstep</p>
          <Link to="/products" className="cta-button">Shop Now</Link>
        </div>
      </section>

      <section className="featured container">
        <h2>Featured Products</h2>
        <div className="products-grid">
          {products.slice(0, 4).map(product => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </section>

      <section className="features container">
        <div className="feature-card">
          <div className="feature-icon">🚚</div>
          <h3>Fast Delivery</h3>
          <p>Same-day delivery available</p>
        </div>
        <div className="feature-card">
          <div className="feature-icon">🌱</div>
          <h3>Fresh Products</h3>
          <p>Quality guaranteed</p>
        </div>
        <div className="feature-card">
          <div className="feature-icon">💳</div>
          <h3>Secure Payment</h3>
          <p>Multiple payment options</p>
        </div>
      </section>
    </div>
  );
};

export default Home;
