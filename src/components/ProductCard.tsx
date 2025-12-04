import React from 'react';
import { Link } from 'react-router-dom';
import './ProductCard.css';

interface ProductCardProps {
    id: string;
    title: string;
    price: number;
    originalPrice?: number;
    image: string;
    discount?: number;
}

const ProductCard: React.FC<ProductCardProps> = ({ id, title, price, originalPrice, image, discount }) => {
    return (
        <Link to={`/product/${id}`} className="product-card">
            <div className="product-image-container">
                {discount && <span className="discount-badge">Save {discount}%</span>}
                <img src={image} alt={title} className="product-image" />
            </div>
            <div className="product-info">
                <h3 className="product-title">{title}</h3>
                <div className="product-price-container">
                    <span className="product-price">Rs. {price.toLocaleString()}</span>
                    {originalPrice && <span className="original-price">Rs. {originalPrice.toLocaleString()}</span>}
                </div>
            </div>
        </Link>
    );
};

export default ProductCard;
