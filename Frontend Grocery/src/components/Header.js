import React from 'react';
import { Link } from 'react-router-dom';
import { useApp } from '../context/AppContext';
import './Header.css';

const Header = () => {
  const { user, logout, cart, wishlist } = useApp();

  return (
    <header className="header">
      <div className="container header-content">
        <Link to="/" className="logo">
          <div className="student-info">
            <span className="student-name">Janvi Thakre</span>
            <span className="roll-no">BT23F05F066</span>
          </div>
          <h1>🛒 CartAdd</h1>
        </Link>
        
        <nav className="nav">
          <Link to="/">Home</Link>
          <Link to="/products">Products</Link>
          {user && <Link to="/manage">Manage</Link>}
        </nav>

        <div className="header-actions">
          <Link to="/wishlist" className="icon-btn">
            ❤️ <span className="badge">{wishlist.length}</span>
          </Link>
          <Link to="/cart" className="icon-btn">
            🛒 <span className="badge">{cart.length}</span>
          </Link>
          
          {user ? (
            <div className="user-menu">
              <Link to="/profile" className="user-link">👤 {user.name}</Link>
              <button onClick={logout} className="btn-secondary">Logout</button>
            </div>
          ) : (
            <Link to="/auth" className="btn-primary">Login</Link>
          )}
        </div>
      </div>
    </header>
  );
};

export default Header;
