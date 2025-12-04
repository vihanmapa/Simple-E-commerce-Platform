import React from 'react';
import ProductCard from './ProductCard';
import './ProductGrid.css';

interface Product {
    id: string;
    title: string;
    price: number;
    originalPrice?: number;
    image: string;
    discount?: number;
}

interface ProductGridProps {
    title: string;
    products: Product[];
}

const ProductGrid: React.FC<ProductGridProps> = ({ title, products }) => {
    return (
        <section className="product-section container">
            <h2 className="section-title">{title}</h2>
            <div className="product-grid">
                {products.map((product) => (
                    <ProductCard key={product.id} {...product} />
                ))}
            </div>
        </section>
    );
};

export default ProductGrid;
