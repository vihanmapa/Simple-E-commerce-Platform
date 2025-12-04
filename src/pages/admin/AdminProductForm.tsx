import React, { useEffect, useState } from 'react';
import { useNavigate, useParams, Link } from 'react-router-dom';
import { ArrowLeft, Save, Loader } from 'lucide-react';
import { api, type Product } from '../../services/api';
import './AdminProductForm.css';

const AdminProductForm: React.FC = () => {
    const { id } = useParams<{ id: string }>();
    const navigate = useNavigate();
    const isEditMode = !!id;

    const [loading, setLoading] = useState(false);
    const [initialLoading, setInitialLoading] = useState(isEditMode);
    const [formData, setFormData] = useState<Partial<Product>>({
        title: '',
        price: 0,
        original_price: 0,
        category: '',
        description: '',
        image: '',
        rating: 0,
        reviews: 0
    });

    useEffect(() => {
        if (isEditMode && id) {
            fetchProduct(id);
        }
    }, [id]);

    const fetchProduct = async (productId: string) => {
        try {
            const data = await api.products.get(productId);
            setFormData(data);
        } catch (error) {
            console.error('Error fetching product:', error);
            alert('Failed to fetch product details');
            navigate('/admin/products');
        } finally {
            setInitialLoading(false);
        }
    };

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
        const { name, value, type } = e.target;
        setFormData(prev => ({
            ...prev,
            [name]: type === 'number' ? parseFloat(value) || 0 : value
        }));
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setLoading(true);

        try {
            // Ensure required fields are present
            if (!formData.title || !formData.price || !formData.category || !formData.image) {
                alert('Please fill in all required fields');
                setLoading(false);
                return;
            }

            const productData = {
                ...formData,
                // Ensure numeric values are numbers
                price: Number(formData.price),
                original_price: formData.original_price ? Number(formData.original_price) : undefined,
                rating: Number(formData.rating) || 0,
                reviews: Number(formData.reviews) || 0,
                images: formData.images || [formData.image]
            };

            if (isEditMode && id) {
                await api.products.update(id, productData);
            } else {
                await api.products.create(productData as Omit<Product, 'id' | 'created_at'>);
            }

            navigate('/admin/products');
        } catch (error) {
            console.error('Error saving product:', error);
            alert('Failed to save product');
        } finally {
            setLoading(false);
        }
    };

    if (initialLoading) return <div className="admin-loading">Loading...</div>;

    return (
        <div className="admin-page">
            <div className="admin-header">
                <div className="header-left">
                    <Link to="/admin/products" className="back-link">
                        <ArrowLeft size={20} />
                    </Link>
                    <div>
                        <h1 className="admin-title">{isEditMode ? 'Edit Product' : 'Add New Product'}</h1>
                        <p className="admin-subtitle">{isEditMode ? 'Update product details' : 'Create a new product'}</p>
                    </div>
                </div>
            </div>

            <div className="form-container">
                <form onSubmit={handleSubmit} className="product-form">
                    <div className="form-section">
                        <h3 className="section-title">Basic Information</h3>

                        <div className="form-group">
                            <label htmlFor="title">Product Title *</label>
                            <input
                                type="text"
                                id="title"
                                name="title"
                                value={formData.title}
                                onChange={handleChange}
                                required
                                placeholder="e.g. Wireless Headphones"
                            />
                        </div>

                        <div className="form-row">
                            <div className="form-group">
                                <label htmlFor="price">Price (Rs.) *</label>
                                <input
                                    type="number"
                                    id="price"
                                    name="price"
                                    value={formData.price}
                                    onChange={handleChange}
                                    required
                                    min="0"
                                />
                            </div>

                            <div className="form-group">
                                <label htmlFor="original_price">Original Price (Rs.)</label>
                                <input
                                    type="number"
                                    id="original_price"
                                    name="original_price"
                                    value={formData.original_price || ''}
                                    onChange={handleChange}
                                    min="0"
                                    placeholder="Optional"
                                />
                            </div>
                        </div>

                        <div className="form-group">
                            <label htmlFor="category">Category *</label>
                            <select
                                id="category"
                                name="category"
                                value={formData.category}
                                onChange={handleChange}
                                required
                            >
                                <option value="">Select Category</option>
                                <option value="Audio">Audio</option>
                                <option value="Wearables">Wearables</option>
                                <option value="Phones">Phones</option>
                                <option value="Accessories">Accessories</option>
                                <option value="Laptops">Laptops</option>
                                <option value="Gaming">Gaming</option>
                            </select>
                        </div>

                        <div className="form-group">
                            <label htmlFor="description">Description</label>
                            <textarea
                                id="description"
                                name="description"
                                value={formData.description || ''}
                                onChange={handleChange}
                                rows={5}
                                placeholder="Product description..."
                            />
                        </div>
                    </div>

                    <div className="form-section">
                        <h3 className="section-title">Media</h3>

                        <div className="form-group">
                            <label htmlFor="image">Image URL *</label>
                            <input
                                type="url"
                                id="image"
                                name="image"
                                value={formData.image}
                                onChange={handleChange}
                                required
                                placeholder="https://example.com/image.jpg"
                            />
                            {formData.image && (
                                <div className="image-preview">
                                    <img src={formData.image} alt="Preview" onError={(e) => (e.currentTarget.style.display = 'none')} />
                                </div>
                            )}
                        </div>
                    </div>

                    <div className="form-actions">
                        <Link to="/admin/products" className="btn btn-secondary">Cancel</Link>
                        <button type="submit" className="btn btn-primary" disabled={loading}>
                            {loading ? (
                                <>
                                    <Loader size={18} className="spin" />
                                    Saving...
                                </>
                            ) : (
                                <>
                                    <Save size={18} />
                                    Save Product
                                </>
                            )}
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
};

export default AdminProductForm;
