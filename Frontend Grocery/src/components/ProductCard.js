import React from 'react';
import { useApp } from '../context/AppContext';
import './ProductCard.css';

const ProductCard = ({ product }) => {
  const { addToCart, addToWishlist } = useApp();

  return (
    <div className="product-card">
      <div className="product-image">{product.image}</div>
      <div className="product-info">
        <h3>{product.name}</h3>
        <p className="category">{product.category}</p>
        <p className="price">${product.price.toFixed(2)}</p>
        <p className="stock">Stock: {product.stock}</p>
        <div className="product-actions">
          <button onClick={() => addToCart(product)} className="btn-add-cart">
            Add to Cart
          </button>
          <button onClick={() => addToWishlist(product)} className="btn-wishlist">
            ❤️
          </button>
        </div>
      </div>
    </div>
  );
};

export default ProductCard;
