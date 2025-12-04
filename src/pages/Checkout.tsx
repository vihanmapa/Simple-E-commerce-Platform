import React, { useState, useEffect } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import { useAuth } from '../context/AuthContext';
import { api } from '../services/api';

import { ChevronRight } from 'lucide-react';
import './Checkout.css';

type CheckoutStep = 'information' | 'shipping' | 'payment';

const Checkout: React.FC = () => {
    const { items, cartTotal, clearCart } = useCart();
    const { user } = useAuth();
    const navigate = useNavigate();
    const [step, setStep] = useState<CheckoutStep>('information');


    const [formData, setFormData] = useState(() => {
        const savedData = localStorage.getItem('checkout_shipping_details');
        if (savedData) {
            return JSON.parse(savedData);
        }
        return {
            email: user?.email || '',
            firstName: user?.user_metadata?.name?.split(' ')[0] || '',
            lastName: user?.user_metadata?.name?.split(' ')[1] || '',
            address: '',
            apartment: '',
            city: '',
            country: 'Sri Lanka',
            postalCode: '',
            phone: ''
        };
    });

    useEffect(() => {
        localStorage.setItem('checkout_shipping_details', JSON.stringify(formData));
    }, [formData]);

    const [shippingMethod, setShippingMethod] = useState('prepaid');

    const [paymentMethod, setPaymentMethod] = useState('credit_card');
    const [billingAddress, setBillingAddress] = useState('same');

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
        const { name, value } = e.target;
        setFormData((prev: any) => ({ ...prev, [name]: value }));
    };

    const handleInformationSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        setStep('shipping');
        window.scrollTo(0, 0);
    };

    const handleShippingSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        setStep('payment');
        window.scrollTo(0, 0);
    };

    const handlePlaceOrder = async () => {
        if (!user) {
            navigate('/login?redirect=/checkout');
            return;
        }

        try {
            const orderData = {
                user_id: user.id,
                items: items,
                total: cartTotal + (shippingMethod === 'express' ? 500 : 0),
                shipping_address: formData,
                status: 'Processing',
                shipping_method: shippingMethod
            };

            await api.orders.create(orderData);
            clearCart();
            setTimeout(() => {
                navigate('/orders');
            }, 1500);
        } catch (error) {
            console.error('Error placing order:', error);
            alert('Failed to place order. Please try again.');
            throw error;
        }
    };

    if (items.length === 0) {
        return (
            <div className="empty-cart-container">
                <h1>Your cart is empty</h1>
                <button onClick={() => navigate('/shop')} className="btn btn-primary">
                    Continue Shopping
                </button>
            </div>
        );
    }

    const getShippingCost = () => {
        switch (shippingMethod) {
            case 'prepaid': return 578.97;
            case 'pickup': return 179.97;
            case 'cod': return 399.00;
            default: return 578.97;
        }
    };

    const shippingCost = getShippingCost();
    const finalTotal = cartTotal + shippingCost;

    const [discountCode, setDiscountCode] = useState('');

    const handleDiscountApply = () => {
        // Mock discount application
        alert('Discount code applied!');
    };

    return (
        <div className="checkout-layout">
            <div className="checkout-main">
                <div className="checkout-header">
                    <Link to="/" className="checkout-logo">
                        <span className="logo-text">SIMPLY</span>
                        <span className="logo-highlight">TEK</span>
                        <div className="logo-sub">YOUR TRUSTED GADGET STORE</div>
                    </Link>

                    <nav className="checkout-breadcrumbs">
                        <Link to="/cart" className="breadcrumb-link">Cart</Link>
                        <ChevronRight size={12} />
                        <button
                            className={`breadcrumb-step ${step === 'information' ? 'active' : 'completed clickable'}`}
                            onClick={() => setStep('information')}
                        >
                            Information
                        </button>
                        <ChevronRight size={12} />
                        <button
                            className={`breadcrumb-step ${step === 'shipping' ? 'active' : step === 'payment' ? 'completed clickable' : ''}`}
                            onClick={() => (step === 'payment') && setStep('shipping')}
                            disabled={step === 'information'}
                        >
                            Shipping
                        </button>
                        <ChevronRight size={12} />
                        <span className={`breadcrumb-step ${step === 'payment' ? 'active' : ''}`}>
                            Payment
                        </span>
                    </nav>
                </div>

                <div className="checkout-content">
                    {step === 'information' && (
                        <div className="fade-in">
                            <div className="express-checkout">
                                <p>Express checkout</p>
                                <button className="btn-gpay">
                                    <span className="g-logo">G</span> Pay
                                </button>
                                <div className="divider">
                                    <span>OR</span>
                                </div>
                            </div>

                            <form onSubmit={handleInformationSubmit} className="checkout-form">
                                <div className="form-section">
                                    <div className="section-header">
                                        <h2>Contact</h2>
                                        {!user && <Link to="/login" className="login-link">Sign in</Link>}
                                    </div>
                                    <div className="floating-input">
                                        <input
                                            type="email"
                                            name="email"
                                            id="email"
                                            placeholder=" "
                                            value={formData.email}
                                            onChange={handleChange}
                                            required
                                        />
                                        <label htmlFor="email">Email</label>
                                    </div>
                                    <div className="checkbox-row">
                                        <input type="checkbox" id="news-offers" />
                                        <label htmlFor="news-offers">Email me with news and offers</label>
                                    </div>
                                </div>

                                <div className="form-section">
                                    <h2>Shipping address</h2>
                                    <div className="floating-input mb-4">
                                        <select
                                            name="country"
                                            id="country"
                                            value={formData.country}
                                            onChange={handleChange}
                                        >
                                            <option value="Sri Lanka">Sri Lanka</option>
                                        </select>
                                        <label htmlFor="country">Country/Region</label>
                                    </div>

                                    <div className="form-row">
                                        <div className="floating-input">
                                            <input
                                                type="text"
                                                name="firstName"
                                                id="firstName"
                                                placeholder=" "
                                                value={formData.firstName}
                                                onChange={handleChange}
                                                required
                                            />
                                            <label htmlFor="firstName">First name</label>
                                        </div>
                                        <div className="floating-input">
                                            <input
                                                type="text"
                                                name="lastName"
                                                id="lastName"
                                                placeholder=" "
                                                value={formData.lastName}
                                                onChange={handleChange}
                                                required
                                            />
                                            <label htmlFor="lastName">Last name</label>
                                        </div>
                                    </div>

                                    <div className="floating-input">
                                        <input
                                            type="text"
                                            name="company"
                                            id="company"
                                            placeholder=" "
                                        />
                                        <label htmlFor="company">Company (optional)</label>
                                    </div>

                                    <div className="floating-input">
                                        <input
                                            type="text"
                                            name="address"
                                            id="address"
                                            placeholder=" "
                                            value={formData.address}
                                            onChange={handleChange}
                                            required
                                        />
                                        <label htmlFor="address">Address</label>
                                    </div>

                                    <div className="floating-input">
                                        <input
                                            type="text"
                                            name="apartment"
                                            id="apartment"
                                            placeholder=" "
                                            value={formData.apartment}
                                            onChange={handleChange}
                                        />
                                        <label htmlFor="apartment">Apartment, suite, etc. (optional)</label>
                                    </div>

                                    <div className="form-row">
                                        <div className="floating-input">
                                            <input
                                                type="text"
                                                name="city"
                                                id="city"
                                                placeholder=" "
                                                value={formData.city}
                                                onChange={handleChange}
                                                required
                                            />
                                            <label htmlFor="city">City</label>
                                        </div>
                                        <div className="floating-input">
                                            <input
                                                type="text"
                                                name="postalCode"
                                                id="postalCode"
                                                placeholder=" "
                                                value={formData.postalCode}
                                                onChange={handleChange}
                                                required
                                            />
                                            <label htmlFor="postalCode">Postal code (optional)</label>
                                        </div>
                                    </div>

                                    <div className="floating-input phone-input">
                                        <input
                                            type="tel"
                                            name="phone"
                                            id="phone"
                                            placeholder=" "
                                            value={formData.phone}
                                            onChange={handleChange}
                                            required
                                        />
                                        <label htmlFor="phone">Phone</label>
                                        <div className="input-icon-right">
                                            <span role="img" aria-label="Sri Lanka Flag">🇱🇰</span>
                                        </div>
                                    </div>

                                    <div className="checkbox-row">
                                        <input type="checkbox" id="save-info" defaultChecked />
                                        <label htmlFor="save-info">Save this information for next time</label>
                                    </div>
                                </div>

                                <div className="form-actions">
                                    <Link to="/cart" className="return-link">&lt; Return to cart</Link>
                                    <button type="submit" className="btn btn-primary">
                                        Continue to shipping
                                    </button>
                                </div>
                            </form>

                            <div className="checkout-footer">
                                <Link to="/refund-policy">Refund policy</Link>
                                <Link to="/shipping-policy">Shipping</Link>
                                <Link to="/privacy-policy">Privacy policy</Link>
                                <Link to="/cancellations">Cancellations</Link>
                                <Link to="/contact">Contact</Link>
                            </div>
                        </div>
                    )}

                    {step === 'shipping' && (
                        <form onSubmit={handleShippingSubmit} className="checkout-form fade-in">
                            <div className="review-box">
                                <div className="review-row">
                                    <span className="label">Contact</span>
                                    <span className="value">{formData.email}</span>
                                    <button type="button" onClick={() => setStep('information')} className="change-btn">Change</button>
                                </div>
                                <div className="review-row">
                                    <span className="label">Ship to</span>
                                    <span className="value">{formData.address}, {formData.city}</span>
                                    <button type="button" onClick={() => setStep('information')} className="change-btn">Change</button>
                                </div>
                            </div>

                            <div className="form-section">
                                <h2>Shipping method</h2>
                                <div className="radio-group">
                                    <label className={`radio-option ${shippingMethod === 'prepaid' ? 'selected' : ''}`}>
                                        <div className="radio-input-wrapper">
                                            <div className="radio-top">
                                                <div className="radio-input">
                                                    <input
                                                        type="radio"
                                                        name="shippingMethod"
                                                        value="prepaid"
                                                        checked={shippingMethod === 'prepaid'}
                                                        onChange={(e) => setShippingMethod(e.target.value)}
                                                    />
                                                    <span className="method-name">Prepaid Delivery + Convenience Fee</span>
                                                </div>
                                                <span className="price">Rs 578.97</span>
                                            </div>
                                            <div className="method-desc">
                                                3 - 5 business days - Rs. 399 delivery Charge | VISA/MASTERCARD/CREDIT CARD INSTALLMENTS/KOKO
                                            </div>
                                        </div>
                                    </label>

                                    <label className={`radio-option ${shippingMethod === 'pickup' ? 'selected' : ''}`}>
                                        <div className="radio-input-wrapper">
                                            <div className="radio-top">
                                                <div className="radio-input">
                                                    <input
                                                        type="radio"
                                                        name="shippingMethod"
                                                        value="pickup"
                                                        checked={shippingMethod === 'pickup'}
                                                        onChange={(e) => setShippingMethod(e.target.value)}
                                                    />
                                                    <span className="method-name">Store Pickup + Convenience Fee</span>
                                                </div>
                                                <span className="price">Rs 179.97</span>
                                            </div>
                                            <div className="method-desc">
                                                Pick it up from Colombo 03 showroom. Ready after 48 hours (working) ඔබ ඔබේ ඇණවුම වැඩ කරන පැය 48කට පසු අපගේ කොළඹ 03 ප්‍රදර්ශනාගාරයෙන් ලබා ගත යුතුය
                                            </div>
                                        </div>
                                    </label>

                                    <label className={`radio-option ${shippingMethod === 'cod' ? 'selected' : ''}`}>
                                        <div className="radio-input-wrapper">
                                            <div className="radio-top">
                                                <div className="radio-input">
                                                    <input
                                                        type="radio"
                                                        name="shippingMethod"
                                                        value="cod"
                                                        checked={shippingMethod === 'cod'}
                                                        onChange={(e) => setShippingMethod(e.target.value)}
                                                    />
                                                    <span className="method-name">Cash On Delivery</span>
                                                </div>
                                                <span className="price">Rs 399.00</span>
                                            </div>
                                            <div className="method-desc">
                                                3 - 7 business days Maximum total for COD is LKR 25,000. Discounted Cash Price is Shown.
                                            </div>
                                        </div>
                                    </label>
                                </div>
                            </div>

                            <div className="form-actions">
                                <button type="button" onClick={() => setStep('information')} className="return-link">
                                    &lt; Return to information
                                </button>
                                <button type="submit" className="btn btn-primary">
                                    Continue to payment
                                </button>
                            </div>
                        </form>
                    )}

                    {step === 'payment' && (
                        <div className="checkout-form fade-in">
                            <div className="review-box">
                                <div className="review-row">
                                    <span className="label">Contact</span>
                                    <span className="value">{formData.email}</span>
                                    <button type="button" onClick={() => setStep('information')} className="change-btn">Change</button>
                                </div>
                                <div className="review-row">
                                    <span className="label">Ship to</span>
                                    <span className="value">{formData.address}, {formData.city}</span>
                                    <button type="button" onClick={() => setStep('information')} className="change-btn">Change</button>
                                </div>
                                <div className="review-row">
                                    <span className="label">Method</span>
                                    <span className="value">
                                        {shippingMethod === 'prepaid' && 'Prepaid Delivery + Convenience Fee · Rs 578.97'}
                                        {shippingMethod === 'pickup' && 'Store Pickup + Convenience Fee · Rs 179.97'}
                                        {shippingMethod === 'cod' && 'Cash On Delivery · Rs 399.00'}
                                    </span>
                                    <button type="button" onClick={() => setStep('shipping')} className="change-btn">Change</button>
                                </div>
                            </div>

                            <div className="form-section">
                                <h2>Payment</h2>
                                <p className="section-desc">All transactions are secure and encrypted.</p>

                                <div className="radio-group payment-methods">
                                    <label className={`radio-option ${paymentMethod === 'credit_card' ? 'selected' : ''}`}>
                                        <div className="radio-top">
                                            <div className="radio-input">
                                                <input
                                                    type="radio"
                                                    name="paymentMethod"
                                                    value="credit_card"
                                                    checked={paymentMethod === 'credit_card'}
                                                    onChange={(e) => setPaymentMethod(e.target.value)}
                                                />
                                                <span className="method-name">Credit card</span>
                                            </div>
                                            <div className="payment-icons">
                                                <span className="card-icon visa">VISA</span>
                                                <span className="card-icon master">MC</span>
                                                <span className="card-icon amex">AMEX</span>
                                                <span className="more-text">+3</span>
                                            </div>
                                        </div>

                                        {paymentMethod === 'credit_card' && (
                                            <div className="payment-details fade-in">
                                                <div className="floating-input mb-4">
                                                    <input type="text" placeholder="Card number" className="simple-input" />
                                                    <span className="input-icon-right">🔒</span>
                                                </div>
                                                <div className="form-row mb-4">
                                                    <div className="floating-input">
                                                        <input type="text" placeholder="Expiration date (MM / YY)" className="simple-input" />
                                                    </div>
                                                    <div className="floating-input">
                                                        <input type="text" placeholder="Security code" className="simple-input" />
                                                        <span className="input-icon-right">❓</span>
                                                    </div>
                                                </div>
                                                <div className="floating-input">
                                                    <input type="text" placeholder="Name on card" defaultValue={`${formData.firstName} ${formData.lastName}`} className="simple-input" />
                                                </div>
                                            </div>
                                        )}
                                    </label>

                                    <label className={`radio-option ${paymentMethod === 'koko' ? 'selected' : ''}`}>
                                        <div className="radio-top">
                                            <div className="radio-input">
                                                <input
                                                    type="radio"
                                                    name="paymentMethod"
                                                    value="koko"
                                                    checked={paymentMethod === 'koko'}
                                                    onChange={(e) => setPaymentMethod(e.target.value)}
                                                />
                                                <span className="method-name">Koko: Buy Now Pay Later</span>
                                            </div>
                                            <div className="payment-icons">
                                                <span className="card-icon visa">VISA</span>
                                                <span className="card-icon master">MC</span>
                                            </div>
                                        </div>
                                    </label>

                                    <label className={`radio-option ${paymentMethod === 'payhere' ? 'selected' : ''}`}>
                                        <div className="radio-top">
                                            <div className="radio-input">
                                                <input
                                                    type="radio"
                                                    name="paymentMethod"
                                                    value="payhere"
                                                    checked={paymentMethod === 'payhere'}
                                                    onChange={(e) => setPaymentMethod(e.target.value)}
                                                />
                                                <span className="method-name">Bank Card / Bank Account - PayHere</span>
                                            </div>
                                            <div className="payment-icons">
                                                <span className="card-icon visa">VISA</span>
                                                <span className="card-icon master">MC</span>
                                                <span className="card-icon amex">AMEX</span>
                                                <span className="more-text">+2</span>
                                            </div>
                                        </div>
                                        {paymentMethod === 'payhere' && (
                                            <div className="payment-details fade-in center-text">
                                                <div className="payhere-redirect">
                                                    <svg width="60" height="60" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1" strokeLinecap="round" strokeLinejoin="round" className="mb-2">
                                                        <rect x="3" y="3" width="18" height="18" rx="2" ry="2"></rect>
                                                        <line x1="3" y1="9" x2="21" y2="9"></line>
                                                        <line x1="9" y1="21" x2="9" y2="9"></line>
                                                    </svg>
                                                    <p className="text-sm text-gray-600">After clicking "Pay now", you will be redirected to Bank Card / Bank Account - PayHere to complete your purchase securely.</p>
                                                </div>
                                            </div>
                                        )}
                                    </label>
                                </div>
                            </div>

                            <div className="form-section">
                                <h2>Billing address</h2>
                                <p className="section-desc">Select the address that matches your card or payment method.</p>

                                <div className="radio-group">
                                    <label className={`radio-option ${billingAddress === 'same' ? 'selected' : ''}`}>
                                        <div className="radio-input">
                                            <input
                                                type="radio"
                                                name="billingAddress"
                                                value="same"
                                                checked={billingAddress === 'same'}
                                                onChange={(e) => setBillingAddress(e.target.value)}
                                            />
                                            <span className="method-name">Same as shipping address</span>
                                        </div>
                                    </label>

                                    <label className={`radio-option ${billingAddress === 'different' ? 'selected' : ''}`}>
                                        <div className="radio-input">
                                            <input
                                                type="radio"
                                                name="billingAddress"
                                                value="different"
                                                checked={billingAddress === 'different'}
                                                onChange={(e) => setBillingAddress(e.target.value)}
                                            />
                                            <span className="method-name">Use a different billing address</span>
                                        </div>
                                        {billingAddress === 'different' && (
                                            <div className="payment-details fade-in">
                                                <div className="floating-input mb-4">
                                                    <select className="simple-input" defaultValue="Sri Lanka">
                                                        <option>Sri Lanka</option>
                                                    </select>
                                                    <label className="floating-label">Country/Region</label>
                                                </div>
                                                <div className="form-row mb-4">
                                                    <div className="floating-input">
                                                        <input type="text" id="billingFirstName" placeholder=" " className="simple-input" />
                                                        <label htmlFor="billingFirstName" className="floating-label">First name</label>
                                                    </div>
                                                    <div className="floating-input">
                                                        <input type="text" id="billingLastName" placeholder=" " className="simple-input" />
                                                        <label htmlFor="billingLastName" className="floating-label">Last name</label>
                                                    </div>
                                                </div>
                                                <div className="floating-input mb-4">
                                                    <input type="text" id="billingCompany" placeholder=" " className="simple-input" />
                                                    <label htmlFor="billingCompany" className="floating-label">Company (optional)</label>
                                                </div>
                                                <div className="floating-input mb-4">
                                                    <input type="text" id="billingAddress" placeholder=" " className="simple-input" />
                                                    <label htmlFor="billingAddress" className="floating-label">Address</label>
                                                </div>
                                                <div className="floating-input mb-4">
                                                    <input type="text" id="billingApartment" placeholder=" " className="simple-input" />
                                                    <label htmlFor="billingApartment" className="floating-label">Apartment, suite, etc. (optional)</label>
                                                </div>
                                                <div className="form-row mb-4">
                                                    <div className="floating-input">
                                                        <input type="text" id="billingCity" placeholder=" " className="simple-input" />
                                                        <label htmlFor="billingCity" className="floating-label">City</label>
                                                    </div>
                                                    <div className="floating-input">
                                                        <input type="text" id="billingPostalCode" placeholder=" " className="simple-input" />
                                                        <label htmlFor="billingPostalCode" className="floating-label">Postal code (optional)</label>
                                                    </div>
                                                </div>
                                                <div className="floating-input">
                                                    <input type="text" id="billingPhone" placeholder=" " className="simple-input" />
                                                    <label htmlFor="billingPhone" className="floating-label">Phone (optional)</label>
                                                    <span className="input-icon-right">❓</span>
                                                </div>
                                            </div>
                                        )}
                                    </label>
                                </div>
                            </div>

                            <div className="form-actions">
                                <button type="button" onClick={() => setStep('shipping')} className="return-link">
                                    &lt; Return to shipping
                                </button>
                                <button type="button" onClick={handlePlaceOrder} className="btn btn-primary btn-pay-now">
                                    Pay now
                                </button>
                            </div>
                        </div>
                    )}
                </div>
            </div>

            <div className="checkout-sidebar">
                <div className="sidebar-content">
                    <div className="order-summary">
                        {items.map(item => (
                            <div key={item.id} className="summary-item">
                                <div className="item-image-wrapper">
                                    <img src={item.image} alt={item.title} />
                                    <span className="item-badge">{item.quantity}</span>
                                </div>
                                <div className="item-details">
                                    <span className="item-name">{item.title}</span>
                                    {/* Mock discount display */}
                                    <div className="item-discount-tag">
                                        🏷️ 10% OFF BFS 25 (-Rs 599.90)
                                    </div>
                                </div>
                                <div className="item-price-col">
                                    <span className="item-price-original">Rs. {(item.price * 1.1).toLocaleString()}</span>
                                    <span className="item-price">Rs. {(item.price * item.quantity).toLocaleString()}</span>
                                </div>
                            </div>
                        ))}
                    </div>

                    <div className="discount-section">
                        <input
                            type="text"
                            placeholder="Discount code or gift card"
                            value={discountCode}
                            onChange={(e) => setDiscountCode(e.target.value)}
                        />
                        <button onClick={handleDiscountApply} className="btn-apply" disabled={!discountCode}>
                            Apply
                        </button>
                    </div>

                    <div className="cost-breakdown">
                        <div className="cost-row">
                            <span>Subtotal</span>
                            <span>Rs. {cartTotal.toLocaleString()}</span>
                        </div>
                        <div className="cost-row">
                            <span>Shipping <span className="help-icon">?</span></span>
                            <span>Rs. {shippingCost.toLocaleString()}</span>
                        </div>
                    </div>

                    <div className="total-row">
                        <span>Total</span>
                        <div className="total-amount">
                            <span className="currency">LKR</span>
                            <span className="value">Rs. {finalTotal.toLocaleString()}</span>
                        </div>
                    </div>

                    <div className="total-savings">
                        <span>🏷️ TOTAL SAVINGS</span>
                        <span>Rs 599.90</span>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Checkout;
