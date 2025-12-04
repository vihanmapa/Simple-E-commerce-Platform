import React, { useState, useEffect, useRef } from 'react';
import { Search, X } from 'lucide-react';
import { Link } from 'react-router-dom';
import './SearchOverlay.css';

interface SearchOverlayProps {
    isOpen: boolean;
    onClose: () => void;
}

// Mock data for search
const searchProducts = [
    { id: '1', title: 'Anker Soundcore R50i NC', image: 'https://images.unsplash.com/photo-1590658268037-6bf12165a8df?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80', price: 8990 },
    { id: '2', title: 'Samsung Galaxy Watch 6', image: 'https://images.unsplash.com/photo-1579586337278-3befd40fd17a?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80', price: 85000 },
    { id: '3', title: 'Apple AirPods Pro', image: 'https://images.unsplash.com/photo-1600294037681-c80b4cb5b434?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80', price: 72000 },
    { id: '5', title: 'Sony WH-1000XM5', image: 'https://images.unsplash.com/photo-1618366712010-f4ae9c647dcb?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80', price: 115000 },
    { id: '6', title: 'Google Pixel 8 Pro', image: 'https://images.unsplash.com/photo-1598327105666-5b89351aff23?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80', price: 285000 },
];

const SearchOverlay: React.FC<SearchOverlayProps> = ({ isOpen, onClose }) => {
    const [query, setQuery] = useState('');
    const inputRef = useRef<HTMLInputElement>(null);

    useEffect(() => {
        if (isOpen && inputRef.current) {
            inputRef.current.focus();
        }
    }, [isOpen]);

    const filteredResults = query.length > 0
        ? searchProducts.filter(p => p.title.toLowerCase().includes(query.toLowerCase()))
        : [];

    if (!isOpen) return null;

    return (
        <div className="search-overlay">
            <div className="search-container">
                <div className="search-header">
                    <Search size={24} className="search-icon" />
                    <input
                        ref={inputRef}
                        type="text"
                        placeholder="Search products..."
                        className="search-input"
                        value={query}
                        onChange={(e) => setQuery(e.target.value)}
                    />
                    <button className="close-search-btn" onClick={onClose}>
                        <X size={24} />
                    </button>
                </div>

                {query.length > 0 && (
                    <div className="search-results">
                        {filteredResults.length > 0 ? (
                            filteredResults.map(product => (
                                <Link
                                    key={product.id}
                                    to={`/product/${product.id}`}
                                    className="search-result-item"
                                    onClick={onClose}
                                >
                                    <img src={product.image} alt={product.title} />
                                    <div className="result-info">
                                        <h4>{product.title}</h4>
                                        <p>Rs. {product.price.toLocaleString()}</p>
                                    </div>
                                </Link>
                            ))
                        ) : (
                            <p className="no-results">No products found.</p>
                        )}
                    </div>
                )}
            </div>
            <div className="search-backdrop" onClick={onClose} />
        </div>
    );
};

export default SearchOverlay;
