import React from 'react';
import { Facebook, Instagram, Twitter, Youtube } from 'lucide-react';
import './Footer.css';

const Footer: React.FC = () => {
    return (
        <footer className="footer">
            <div className="container footer-container">
                <div className="footer-column">
                    <h3 className="footer-title">SimplyTek</h3>
                    <p className="footer-text">Your one-stop shop for the latest tech gadgets and accessories.</p>
                    <div className="social-links">
                        <a href="#" className="social-link"><Facebook size={20} /></a>
                        <a href="#" className="social-link"><Instagram size={20} /></a>
                        <a href="#" className="social-link"><Twitter size={20} /></a>
                        <a href="#" className="social-link"><Youtube size={20} /></a>
                    </div>
                </div>

                <div className="footer-column">
                    <h4 className="footer-heading">Shop</h4>
                    <ul className="footer-links">
                        <li><a href="#">All Products</a></li>
                        <li><a href="#">New Arrivals</a></li>
                        <li><a href="#">Featured</a></li>
                        <li><a href="#">Deals</a></li>
                    </ul>
                </div>

                <div className="footer-column">
                    <h4 className="footer-heading">Support</h4>
                    <ul className="footer-links">
                        <li><a href="#">Contact Us</a></li>
                        <li><a href="#">FAQs</a></li>
                        <li><a href="#">Shipping & Returns</a></li>
                        <li><a href="#">Privacy Policy</a></li>
                    </ul>
                </div>

                <div className="footer-column">
                    <h4 className="footer-heading">Newsletter</h4>
                    <p className="footer-text">Subscribe to get special offers, free giveaways, and once-in-a-lifetime deals.</p>
                    <form className="newsletter-form">
                        <input type="email" placeholder="Enter your email" className="newsletter-input" />
                        <button type="submit" className="btn btn-primary">Subscribe</button>
                    </form>
                </div>
            </div>
            <div className="footer-bottom container">
                <p>&copy; {new Date().getFullYear()} SimplyTek. All rights reserved.</p>
            </div>
        </footer>
    );
};

export default Footer;
