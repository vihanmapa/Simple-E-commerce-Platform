import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import { Trash2, Plus, Minus, ChevronDown, ChevronUp } from 'lucide-react';
import ProductCard from '../components/ProductCard';
import './Cart.css';

// Mock data for "You may also like"
const SUGGESTED_PRODUCTS = [
    {
        id: 's1',
        title: 'Soundpeats Air4 Pro',
        price: 18990,
        image: 'https://images.unsplash.com/photo-1590658268037-6bf12165a8df?auto=format&fit=crop&q=80&w=400',
        category: 'Audio',
        discount: 10
    },
    {
        id: 's2',
        title: 'Soundpeats Opera 05',
        price: 24990,
        image: 'https://images.unsplash.com/photo-1612858249580-e4847c989c9a?auto=format&fit=crop&q=80&w=400',
        category: 'Audio',
        discount: 5
    },
    {
        id: 's3',
        title: 'Soundpeats Engine 4',
        price: 16990,
        image: 'https://images.unsplash.com/photo-1629367494173-c78a56567877?auto=format&fit=crop&q=80&w=400',
        category: 'Audio'
    },
    {
        id: 's4',
        title: 'Soundpeats Capsule 3 Pro',
        price: 19990,
        image: 'https://images.unsplash.com/photo-1572569028738-411a197b83f2?auto=format&fit=crop&q=80&w=400',
        category: 'Audio',
        discount: 15
    }
];

const Cart: React.FC = () => {
    const { items, updateQuantity, removeFromCart, cartTotal } = useCart();
    const navigate = useNavigate();
    const [specialInstructions, setSpecialInstructions] = useState('');
    const [termsAccepted, setTermsAccepted] = useState(false);
    const [isGiftOpen, setIsGiftOpen] = useState(false);

    const handleCheckout = () => {
        if (!termsAccepted) {
            alert('Please agree to the terms and conditions to proceed.');
            return;
        }
        navigate('/checkout');
    };

    if (items.length === 0) {
        return (
            <div className="empty-cart-page">
                <h1>Your cart is empty</h1>
                <Link to="/shop" className="btn btn-primary">Continue Shopping</Link>
            </div>
        );
    }

    return (
        <div className="cart-page">
            <div className="container">
                <div className="cart-header">
                    <nav className="breadcrumbs">
                        <Link to="/">Home</Link> / <span>Cart</span>
                    </nav>
                    <h1>Your cart</h1>
                </div>

                <div className="cart-layout">
                    <div className="cart-main">
                        <div className="cart-table-header">
                            <span className="col-product">Product</span>
                            <span className="col-quantity">Quantity</span>
                            <span className="col-total">Total</span>
                        </div>

                        <div className="cart-items">
                            {items.map(item => (
                                <div key={item.id} className="cart-item-row">
                                    <div className="cart-product-info">
                                        <img src={item.image} alt={item.title} className="cart-item-image" />
                                        <div className="cart-item-details">
                                            <h3>{item.title}</h3>
                                            {/* Mock discount for visual match */}
                                            <div className="cart-item-discount">
                                                <span className="tag-icon">🏷️</span> 10% OFF BFS 25 (-Rs 599.90)
                                            </div>
                                        </div>
                                    </div>

                                    <div className="cart-quantity-controls">
                                        <div className="quantity-wrapper">
                                            <button onClick={() => updateQuantity(item.id, item.quantity - 1)}>
                                                <Minus size={14} />
                                            </button>
                                            <span>{item.quantity}</span>
                                            <button onClick={() => updateQuantity(item.id, item.quantity + 1)}>
                                                <Plus size={14} />
                                            </button>
                                        </div>
                                        <button onClick={() => removeFromCart(item.id)} className="remove-btn">
                                            <Trash2 size={16} />
                                        </button>
                                    </div>

                                    <div className="cart-item-total">
                                        <span className="original-price">Rs. {(item.price * 1.1).toLocaleString()}</span>
                                        <span className="final-price">Rs. {(item.price * item.quantity).toLocaleString()}</span>
                                    </div>
                                </div>
                            ))}
                        </div>

                        <div className="free-gifts-section">
                            <button className="accordion-toggle" onClick={() => setIsGiftOpen(!isGiftOpen)}>
                                <span>Available free gifts</span>
                                {isGiftOpen ? <ChevronUp size={20} /> : <ChevronDown size={20} />}
                            </button>
                            {isGiftOpen && (
                                <div className="gift-content">
                                    <div className="gift-item">
                                        <div className="gift-image">🎁</div>
                                        <div className="gift-details">
                                            <h4>Buy 1 Get 1 FREE</h4>
                                            <p>Add below item to cart to get another one for FREE</p>
                                        </div>
                                    </div>
                                </div>
                            )}
                        </div>

                        <Link to="/shop" className="continue-shopping-link">
                            Continue shopping &gt;
                        </Link>
                    </div>

                    <div className="cart-sidebar">
                        <div className="cart-summary-box">
                            <textarea
                                className="special-instructions"
                                placeholder="Order special instructions"
                                value={specialInstructions}
                                onChange={(e) => setSpecialInstructions(e.target.value)}
                            />

                            <div className="cart-totals">
                                <div className="total-row">
                                    <span>Total</span>
                                    <span className="total-amount">Rs {cartTotal.toLocaleString()}</span>
                                </div>
                                <p className="shipping-note">Taxes and <Link to="/shipping-policy">shipping</Link> calculated at checkout</p>
                            </div>

                            <div className="terms-checkbox">
                                <label>
                                    <input
                                        type="checkbox"
                                        checked={termsAccepted}
                                        onChange={(e) => setTermsAccepted(e.target.checked)}
                                    />
                                    <span>I agree with the <Link to="/terms">terms and conditions</Link></span>
                                </label>
                            </div>

                            <button onClick={handleCheckout} className="btn btn-checkout btn-block">
                                Checkout
                            </button>

                            <button className="btn btn-gpay btn-block">
                                <span className="g-logo">G</span> Pay
                            </button>
                        </div>
                    </div>
                </div>

                <div className="suggested-products">
                    <h2>You may also like</h2>
                    <p>A personalized collection, just for you!</p>
                    <div className="products-grid">
                        {SUGGESTED_PRODUCTS.map(product => (
                            <ProductCard key={product.id} {...product} />
                        ))}
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Cart;
