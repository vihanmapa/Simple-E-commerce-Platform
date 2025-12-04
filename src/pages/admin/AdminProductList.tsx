import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { Plus, Pencil, Trash2, Search, Database } from 'lucide-react';
import { api, type Product } from '../../services/api';
import './AdminProductList.css';

const DUMMY_PRODUCTS = [
    {
        title: 'Premium Wireless Headphones',
        price: 25000,
        original_price: 35000,
        category: 'Audio',
        description: 'High-quality wireless headphones with noise cancellation.',
        image: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=800&q=80',
        rating: 4.5,
        reviews: 12,
        images: ['https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=800&q=80']
    },
    {
        title: 'Smart Fitness Watch',
        price: 15000,
        original_price: 18000,
        category: 'Wearables',
        description: 'Track your fitness goals with this advanced smart watch.',
        image: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=800&q=80',
        rating: 4.2,
        reviews: 8,
        images: ['https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=800&q=80']
    },
    {
        title: 'Portable Bluetooth Speaker',
        price: 8500,
        original_price: 12000,
        category: 'Audio',
        description: 'Compact speaker with powerful sound for outdoor adventures.',
        image: 'https://images.unsplash.com/photo-1608043152269-423dbba4e7e1?w=800&q=80',
        rating: 4.7,
        reviews: 25,
        images: ['https://images.unsplash.com/photo-1608043152269-423dbba4e7e1?w=800&q=80']
    },
    {
        title: 'Ergonomic Laptop Stand',
        price: 4500,
        original_price: 6000,
        category: 'Accessories',
        description: 'Adjustable aluminum laptop stand for better posture.',
        image: 'https://images.unsplash.com/photo-1616353071588-708dcff912e2?w=800&q=80',
        rating: 4.8,
        reviews: 45,
        images: ['https://images.unsplash.com/photo-1616353071588-708dcff912e2?w=800&q=80']
    },
    {
        title: 'RGB Gaming Mouse',
        price: 6500,
        original_price: 8000,
        category: 'Gaming',
        description: 'Precision gaming mouse with customizable RGB lighting.',
        image: 'https://images.unsplash.com/photo-1527864550417-7fd91fc51a46?w=800&q=80',
        rating: 4.6,
        reviews: 30,
        images: ['https://images.unsplash.com/photo-1527864550417-7fd91fc51a46?w=800&q=80']
    },
    {
        title: '4K Gaming Monitor',
        price: 85000,
        original_price: 95000,
        category: 'Gaming',
        description: '27-inch 4K UHD monitor with 144Hz refresh rate.',
        image: 'https://images.unsplash.com/photo-1527443224154-c4a3942d3acf?w=800&q=80',
        rating: 4.9,
        reviews: 56,
        images: ['https://images.unsplash.com/photo-1527443224154-c4a3942d3acf?w=800&q=80']
    },
    {
        title: 'Minimalist Backpack',
        price: 12500,
        original_price: 15000,
        category: 'Accessories',
        description: 'Water-resistant laptop backpack with anti-theft design.',
        image: 'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=800&q=80',
        rating: 4.4,
        reviews: 89,
        images: ['https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=800&q=80']
    },
    {
        title: 'Mechanical Gaming Keyboard',
        price: 18500,
        original_price: 22000,
        category: 'Gaming',
        description: 'RGB mechanical keyboard with blue switches.',
        image: 'https://images.unsplash.com/photo-1511467687858-23d96c32e4ae?w=800&q=80',
        rating: 4.7,
        reviews: 112,
        images: ['https://images.unsplash.com/photo-1511467687858-23d96c32e4ae?w=800&q=80']
    },
    {
        title: 'Smart Home Security Camera',
        price: 9500,
        original_price: 12500,
        category: 'Accessories',
        description: '1080p HD WiFi security camera with night vision.',
        image: 'https://images.unsplash.com/photo-1558002038-1091a166111c?w=800&q=80',
        rating: 4.3,
        reviews: 45,
        images: ['https://images.unsplash.com/photo-1558002038-1091a166111c?w=800&q=80']
    },
    {
        title: 'Professional DSLR Camera',
        price: 155000,
        original_price: 180000,
        category: 'Accessories',
        description: '24.2MP DSLR camera with 18-55mm lens kit.',
        image: 'https://images.unsplash.com/photo-1516035069371-29a1b244cc32?w=800&q=80',
        rating: 4.8,
        reviews: 28,
        images: ['https://images.unsplash.com/photo-1516035069371-29a1b244cc32?w=800&q=80']
    }
];

const AdminProductList: React.FC = () => {
    const [products, setProducts] = useState<Product[]>([]);
    const [loading, setLoading] = useState(true);
    const [searchTerm, setSearchTerm] = useState('');
    const [seeding, setSeeding] = useState(false);

    useEffect(() => {
        fetchProducts();
    }, []);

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

    const handleSeed = async () => {
        if (window.confirm('This will add 10 dummy products to your database. Continue?')) {
            setSeeding(true);
            try {
                for (const product of DUMMY_PRODUCTS) {
                    await api.products.create(product);
                }
                await fetchProducts();
                alert('Dummy products added successfully!');
            } catch (error) {
                console.error('Error seeding products:', error);
                alert('Failed to seed products');
            } finally {
                setSeeding(false);
            }
        }
    };

    const handleClear = async () => {
        if (window.confirm('WARNING: This will delete ALL products. Are you sure?')) {
            setLoading(true);
            try {
                // We need to delete one by one since we don't have a bulk delete API yet
                // In a real app, we'd add a bulk delete endpoint
                const deletePromises = products.map(p => api.products.delete(p.id));
                await Promise.all(deletePromises);
                setProducts([]);
                alert('All products deleted successfully');
            } catch (error) {
                console.error('Error clearing products:', error);
                alert('Failed to clear products');
            } finally {
                setLoading(false);
            }
        }
    };

    const handleDelete = async (id: string) => {
        if (window.confirm('Are you sure you want to delete this product?')) {
            try {
                await api.products.delete(id);
                setProducts(products.filter(p => p.id !== id));
            } catch (error) {
                console.error('Error deleting product:', error);
                alert('Failed to delete product');
            }
        }
    };

    const filteredProducts = products.filter(product =>
        product.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
        product.category.toLowerCase().includes(searchTerm.toLowerCase())
    );

    if (loading) return <div className="admin-loading">Loading products...</div>;

    return (
        <div className="admin-page">
            <div className="admin-header">
                <div>
                    <h1 className="admin-title">Products</h1>
                    <p className="admin-subtitle">Manage your product inventory</p>
                </div>
                <div className="header-actions">
                    <button onClick={handleClear} className="btn btn-danger-outline" disabled={loading || products.length === 0}>
                        <Trash2 size={20} />
                        Clear All
                    </button>
                    <button onClick={handleSeed} className="btn btn-secondary" disabled={seeding}>
                        <Database size={20} />
                        {seeding ? 'Adding...' : 'Seed Data'}
                    </button>
                    <Link to="/admin/products/new" className="btn btn-primary">
                        <Plus size={20} />
                        Add Product
                    </Link>
                </div>
            </div>

            <div className="admin-toolbar">
                <div className="search-bar">
                    <Search size={20} className="search-icon" />
                    <input
                        type="text"
                        placeholder="Search products..."
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                    />
                </div>
            </div>

            <div className="admin-table-container">
                <table className="admin-table">
                    <thead>
                        <tr>
                            <th>Product</th>
                            <th>Category</th>
                            <th>Price</th>
                            <th>Status</th>
                            <th>Actions</th>
                        </tr>
                    </thead>
                    <tbody>
                        {filteredProducts.map(product => (
                            <tr key={product.id}>
                                <td>
                                    <div className="product-cell">
                                        <img src={product.image} alt={product.title} className="product-thumb" />
                                        <span className="product-name">{product.title}</span>
                                    </div>
                                </td>
                                <td>
                                    <span className="category-badge">{product.category}</span>
                                </td>
                                <td>Rs. {product.price.toLocaleString()}</td>
                                <td>
                                    <span className="status-badge active">Active</span>
                                </td>
                                <td>
                                    <div className="action-buttons">
                                        <Link to={`/admin/products/${product.id}`} className="action-btn edit" title="Edit">
                                            <Pencil size={18} />
                                        </Link>
                                        <button onClick={() => handleDelete(product.id)} className="action-btn delete" title="Delete">
                                            <Trash2 size={18} />
                                        </button>
                                    </div>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </div>
    );
};

export default AdminProductList;
