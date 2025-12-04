import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Search, ShoppingCart, User, Menu, LogOut } from 'lucide-react';
import { useCart } from '../context/CartContext';
import { useAuth } from '../context/AuthContext';
import SearchOverlay from './SearchOverlay';
import './Header.css';

const Header: React.FC = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const { cartCount } = useCart();
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleUserClick = () => {
    if (user) {
      navigate('/orders');
    } else {
      navigate('/login');
    }
  };

  return (
    <>
      <header className="header">
        <div className="container header-container">
          <div className="header-left">
            <button className="mobile-menu-btn" onClick={() => setIsMenuOpen(!isMenuOpen)}>
              <Menu size={24} />
            </button>
            <Link to="/" className="logo">
              SimplyTek
            </Link>
          </div>

          <nav className={`header-nav ${isMenuOpen ? 'open' : ''}`}>
            <Link to="/" className="nav-link">Home</Link>
            <Link to="/shop" className="nav-link">Shop All</Link>
            <Link to="/shop" className="nav-link">Categories</Link>
            <Link to="/contact" className="nav-link">After Sales Service</Link>
            <Link to="/contact" className="nav-link">Contact</Link>
          </nav>

          <div className="header-icons">
            <button className="icon-btn" onClick={() => setIsSearchOpen(true)}>
              <Search size={24} />
            </button>

            <div className="user-menu">
              <button className="icon-btn" onClick={handleUserClick}>
                <User size={24} />
                {user && <span className="user-name">{user.user_metadata?.name?.split(' ')[0]}</span>}
              </button>
              {user && (
                <button className="icon-btn logout-btn" onClick={logout} title="Logout">
                  <LogOut size={20} />
                </button>
              )}
            </div>

            <Link to="/cart" className="icon-btn cart-btn">
              <ShoppingCart size={24} />
              <span className="cart-count">{cartCount}</span>
            </Link>
          </div>
        </div>
      </header>
      <SearchOverlay isOpen={isSearchOpen} onClose={() => setIsSearchOpen(false)} />
    </>
  );
};

export default Header;
