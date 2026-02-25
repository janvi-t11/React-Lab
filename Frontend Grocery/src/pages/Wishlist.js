import React from 'react';
import { useApp } from '../context/AppContext';
import ProductCard from '../components/ProductCard';
import './Wishlist.css';

const Wishlist = () => {
  const { wishlist, removeFromWishlist } = useApp();

  return (
    <div className="wishlist-page container">
      <h1>My Wishlist</h1>

      {wishlist.length === 0 ? (
        <p className="empty-message">Your wishlist is empty</p>
      ) : (
        <div className="products-grid">
          {wishlist.map(product => (
            <div key={product.id} className="wishlist-item">
              <button 
                onClick={() => removeFromWishlist(product.id)} 
                className="btn-remove-wishlist"
              >
                ✕
              </button>
              <ProductCard product={product} />
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default Wishlist;
