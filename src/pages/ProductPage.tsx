import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import {
    ChevronRight, Star,
    Truck, Facebook, Twitter, Instagram,
    ChevronDown, ChevronUp
} from 'lucide-react';
import Header from '../components/Header';
import Footer from '../components/Footer';
import { useCart } from '../context/CartContext';
import { api, type Product } from '../services/api';
import './ProductPage.css';

const ProductPage: React.FC = () => {
    const { id } = useParams<{ id: string }>();
    const [product, setProduct] = useState<Product | null>(null);
    const [loading, setLoading] = useState(true);
    const [quantity, setQuantity] = useState(1);
    const [activeImage, setActiveImage] = useState(0);
    const { addToCart, setIsCartOpen } = useCart();

    // FAQ State
    const [openFaq, setOpenFaq] = useState<number | null>(null);

    // Modal State
    const [isQuestionModalOpen, setIsQuestionModalOpen] = useState(false);
    const [isReviewModalOpen, setIsReviewModalOpen] = useState(false);

    // Sticky Bar State
    const [showStickyBar, setShowStickyBar] = useState(false);

    useEffect(() => {
        const handleScroll = () => {
            const addToCartBtn = document.querySelector('.add-to-cart-btn');
            if (addToCartBtn) {
                const rect = addToCartBtn.getBoundingClientRect();
                setShowStickyBar(rect.bottom < 0);
            }
        };

        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    useEffect(() => {
        const fetchProduct = async () => {
            if (!id) return;
            try {
                const data = await api.products.get(id);
                setProduct(data);
            } catch (error) {
                console.error('Error fetching product:', error);
            } finally {
                setLoading(false);
            }
        };

        fetchProduct();
    }, [id]);

    const handleAddToCart = () => {
        if (product) {
            addToCart({
                id: product.id,
                title: product.title,
                price: product.price,
                image: product.image
            }, quantity);
            setIsCartOpen(true);
        }
    };

    const handleBuyNow = () => {
        handleAddToCart();
        // Navigate to checkout (mock navigation for now, or use useNavigate)
        window.location.href = '/checkout';
    };

    const toggleFaq = (index: number) => {
        setOpenFaq(openFaq === index ? null : index);
    };

    if (loading) return <div className="loading-screen">Loading...</div>;
    if (!product) return <div className="error-screen">Product not found</div>;

    const images = product.images && product.images.length > 0 ? product.images : [product.image];
    const discountPercentage = product.original_price
        ? Math.round(((product.original_price - product.price) / product.original_price) * 100)
        : 0;

    return (
        <div className="product-page-wrapper">
            <Header />

            <main className="product-main">
                <div className="container">
                    {/* Breadcrumbs */}
                    <nav className="breadcrumbs">
                        <Link to="/">Home</Link>
                        <ChevronRight size={12} />
                        <Link to="/shop">Shop</Link>
                        <ChevronRight size={12} />
                        <span className="current">{product.title}</span>
                    </nav>

                    {/* Hero Section */}
                    <div className="product-hero">
                        {/* Left: Gallery */}
                        <div className="product-gallery-container">
                            <div className="thumbnail-list">
                                {images.map((img, index) => (
                                    <button
                                        key={index}
                                        className={`thumbnail ${activeImage === index ? 'active' : ''}`}
                                        onClick={() => setActiveImage(index)}
                                    >
                                        <img src={img} alt={`View ${index + 1}`} />
                                    </button>
                                ))}
                            </div>
                            <div className="main-image-wrapper">
                                <img src={images[activeImage]} alt={product.title} className="main-image" />
                                <button className="zoom-btn">
                                    <span className="maximize-icon">⤢</span>
                                </button>
                            </div>
                        </div>

                        {/* Right: Details */}
                        <div className="product-details-panel">
                            <h1 className="product-title">{product.title}</h1>

                            {discountPercentage > 0 && (
                                <div className="discount-badge">-{discountPercentage}% OFF</div>
                            )}

                            <div className="price-container">
                                <span className="current-price">Rs. {product.price.toLocaleString()}</span>
                                {product.original_price && (
                                    <span className="original-price">Rs. {product.original_price.toLocaleString()}</span>
                                )}
                            </div>

                            <div className="delivery-estimate">
                                <Truck size={18} />
                                <span>Estimated Delivery By Dec 2nd to Dec 6th</span>
                            </div>

                            <div className="short-description">
                                <h3>Short Description</h3>
                                <ul>
                                    <li>High-capacity 10000mAh</li>
                                    <li>30W fast charging</li>
                                    <li>Built-in safety features</li>
                                    <li>Compact and portable design</li>
                                </ul>
                            </div>

                            <div className="variant-selector">
                                <span className="label">Color: Black</span>
                                <div className="color-options">
                                    <button className="color-btn selected" style={{ backgroundColor: '#000' }}></button>
                                    <button className="color-btn" style={{ backgroundColor: '#fff', border: '1px solid #ccc' }}></button>
                                </div>
                            </div>

                            <div className="quantity-section">
                                <span className="label">Quantity</span>
                                <div className="qty-control">
                                    <button onClick={() => setQuantity(Math.max(1, quantity - 1))}>-</button>
                                    <input type="text" value={quantity} readOnly />
                                    <button onClick={() => setQuantity(quantity + 1)}>+</button>
                                </div>
                            </div>

                            <div className="action-buttons">
                                <button className="add-to-cart-btn" onClick={handleAddToCart}>
                                    Add to cart
                                </button>
                                <button className="buy-now-btn" onClick={handleBuyNow}>
                                    Buy it now
                                </button>
                            </div>

                            <div className="trust-badges">
                                <div className="badge-item">🔒 Secure Payment</div>
                                <div className="badge-item">Visa</div>
                                <div className="badge-item">Mastercard</div>
                                <div className="badge-item">Amex</div>
                            </div>

                            <div className="share-options">
                                <span>Share:</span>
                                <Facebook size={16} />
                                <Twitter size={16} />
                                <Instagram size={16} />
                            </div>
                        </div>
                    </div>

                    {/* Product Details Section */}
                    <div className="details-section">
                        <h2>Product details</h2>
                        <div className="details-content">
                            <h3>Description</h3>
                            <p>{product.description}</p>

                            <h3>Key Features:</h3>
                            <ul>
                                <li>High-capacity 10000mAh battery for extended usage.</li>
                                <li>30W fast charging with USB-C PD for quick recharge of devices.</li>
                                <li>Digital display shows real-time battery percentage for easy monitoring.</li>
                                <li>Multiple output ports (USB-C and USB-A) for simultaneous charging.</li>
                                <li>Compact and portable design fits easily in your bag or pocket.</li>
                                <li>Stylish cluster black finish with durable, scratch-resistant coating.</li>
                                <li>Built-in safety features like overcharge and overheating protection.</li>
                                <li>Compatible with a wide range of smartphones, tablets, and USB-powered devices.</li>
                            </ul>
                        </div>
                    </div>

                    {/* Reviews Section */}
                    <div className="reviews-section">
                        <h2>Customer Reviews</h2>
                        <div className="reviews-header">
                            <div className="stars">
                                {[...Array(5)].map((_, i) => (
                                    <Star key={i} size={16} fill={i < 4 ? "#FFC107" : "none"} color={i < 4 ? "#FFC107" : "#555"} />
                                ))}
                            </div>
                            <span className="review-text">Be the first to write a review</span>
                            <div className="review-actions">
                                <button className="btn-review" onClick={() => setIsReviewModalOpen(true)}>Write a review</button>
                                <button className="btn-question" onClick={() => setIsQuestionModalOpen(true)}>Ask a question</button>
                            </div>
                        </div>
                    </div>

                    {/* FAQ Section */}
                    <div className="faq-section">
                        <div className="faq-header">
                            <h2>Frequently Asked Questions</h2>
                        </div>
                        <div className="faq-list">
                            {[
                                "How long does it take for the delivery and what are the charges?",
                                "What is SimplyTek's return and refund policy?",
                                "What is the warranty period for electronics?"
                            ].map((q, i) => (
                                <div key={i} className="faq-item">
                                    <button className="faq-toggle" onClick={() => toggleFaq(i)}>
                                        <span>{q}</span>
                                        {openFaq === i ? <ChevronUp size={16} /> : <ChevronDown size={16} />}
                                    </button>
                                    {openFaq === i && (
                                        <div className="faq-answer">
                                            <p>Standard delivery takes 2-4 working days. Delivery charges vary based on location.</p>
                                        </div>
                                    )}
                                </div>
                            ))}
                        </div>
                    </div>

                    {/* Recommendations */}
                    <div className="recommendations-section">
                        <h2>You may also like</h2>
                        <p className="subtitle">Combine your style with these products</p>
                        <div className="recommendations-grid">
                            {/* Mock Recommendations */}
                            {[1, 2, 3, 4].map((item) => (
                                <div key={item} className="rec-card">
                                    <div className="rec-image">
                                        <div className="badge">Save 10%</div>
                                        <img src="https://images.unsplash.com/photo-1572569028738-411a1971d629?auto=format&fit=crop&q=80&w=300" alt="Product" />
                                    </div>
                                    <div className="rec-info">
                                        <h4>Soundpeats Air4 Pro</h4>
                                        <div className="rec-price">
                                            <span className="current">Rs. 18,990</span>
                                        </div>
                                        <button className="btn-choose">Choose options</button>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </main>
            <Footer />

            {/* Sticky Add to Cart Bar */}
            <div className={`sticky-bar ${showStickyBar ? 'visible' : ''}`}>
                <div className="container sticky-bar-content">
                    <div className="sticky-product-info">
                        <img src={images[0]} alt={product.title} />
                        <div>
                            <h4>{product.title}</h4>
                            <span className="sticky-price">Rs. {product.price.toLocaleString()}</span>
                        </div>
                    </div>
                    <button className="add-to-cart-btn sticky-btn" onClick={handleAddToCart}>
                        Add to cart
                    </button>
                </div>
            </div>

            {/* Modals */}
            {isQuestionModalOpen && (
                <div className="modal-overlay" onClick={() => setIsQuestionModalOpen(false)}>
                    <div className="modal-content" onClick={e => e.stopPropagation()}>
                        <h3>Ask a Question</h3>
                        <form onSubmit={e => { e.preventDefault(); setIsQuestionModalOpen(false); }}>
                            <input type="text" placeholder="Name" required />
                            <input type="email" placeholder="Email" required />
                            <textarea placeholder="Your Question" required></textarea>
                            <button type="submit" className="btn-submit">Send Question</button>
                        </form>
                        <button className="close-modal" onClick={() => setIsQuestionModalOpen(false)}>×</button>
                    </div>
                </div>
            )}

            {isReviewModalOpen && (
                <div className="modal-overlay" onClick={() => setIsReviewModalOpen(false)}>
                    <div className="modal-content" onClick={e => e.stopPropagation()}>
                        <h3>Write a Review</h3>
                        <form onSubmit={e => { e.preventDefault(); setIsReviewModalOpen(false); }}>
                            <input type="text" placeholder="Name" required />
                            <input type="email" placeholder="Email" required />
                            <div className="rating-input">
                                <span>Rating: </span>
                                {[1, 2, 3, 4, 5].map(star => (
                                    <Star key={star} size={20} fill="#FFC107" color="#FFC107" />
                                ))}
                            </div>
                            <input type="text" placeholder="Review Title" required />
                            <textarea placeholder="Body of Review (1500)" required></textarea>
                            <button type="submit" className="btn-submit">Submit Review</button>
                        </form>
                        <button className="close-modal" onClick={() => setIsReviewModalOpen(false)}>×</button>
                    </div>
                </div>
            )}
        </div>
    );
};

export default ProductPage;
