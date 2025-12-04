import React, { useState, useEffect } from 'react';
import Header from '../components/Header';
import Footer from '../components/Footer';
import ProductCard from '../components/ProductCard';
import { Filter, ChevronDown } from 'lucide-react';
import { api, type Product } from '../services/api';
import './Shop.css';

const Shop: React.FC = () => {
    const [products, setProducts] = useState<Product[]>([]);
    const [loading, setLoading] = useState(true);
    const [sortBy, setSortBy] = useState('featured');
    const [selectedCategory, setSelectedCategory] = useState('All');

    useEffect(() => {
        const fetchProducts = async () => {
            try {
                const data = await api.products.list();
                setProducts(data);
            } catch (error) {
                console.error('Error fetching products:', error);
            } finally {
                setLoading(false);
            }
        };

        fetchProducts();
    }, []);

    const categories = ['All', ...Array.from(new Set(products.map(p => p.category)))];

    const filteredProducts = products
        .filter(product => selectedCategory === 'All' || product.category === selectedCategory)
        .sort((a, b) => {
            if (sortBy === 'price-low') return a.price - b.price;
            if (sortBy === 'price-high') return b.price - a.price;
            return 0;
        });

    return (
        <>
            <Header />
            <main className="shop-page">
                <div className="container">
                    <div className="shop-header">
                        <h1 className="shop-title">Shop All</h1>
                        <p className="shop-subtitle">Explore our wide range of premium electronics and accessories.</p>
                    </div>

                    <div className="shop-controls">
                        <div className="filter-group">
                            <div className="filter-label">
                                <Filter size={18} />
                                <span>Filter by:</span>
                            </div>
                            <div className="category-pills">
                                {categories.map(category => (
                                    <button
                                        key={category}
                                        className={`category-pill ${selectedCategory === category ? 'active' : ''}`}
                                        onClick={() => setSelectedCategory(category)}
                                    >
                                        {category}
                                    </button>
                                ))}
                            </div>
                        </div>

                        <div className="sort-group">
                            <span className="sort-label">Sort by:</span>
                            <div className="select-wrapper">
                                <select
                                    value={sortBy}
                                    onChange={(e) => setSortBy(e.target.value)}
                                    className="sort-select"
                                >
                                    <option value="featured">Featured</option>
                                    <option value="price-low">Price: Low to High</option>
                                    <option value="price-high">Price: High to Low</option>
                                </select>
                                <ChevronDown size={14} className="select-icon" />
                            </div>
                        </div>
                    </div>

                    {loading ? (
                        <div style={{ padding: '4rem 0', textAlign: 'center' }}>Loading...</div>
                    ) : (
                        <div className="shop-grid">
                            {filteredProducts.map(product => (
                                <ProductCard
                                    key={product.id}
                                    id={product.id}
                                    title={product.title}
                                    price={product.price}
                                    originalPrice={product.original_price}
                                    image={product.image}
                                    discount={product.original_price ? Math.round(((product.original_price - product.price) / product.original_price) * 100) : undefined}
                                />
                            ))}
                        </div>
                    )}
                </div>
            </main>
            <Footer />
        </>
    );
};

export default Shop;
