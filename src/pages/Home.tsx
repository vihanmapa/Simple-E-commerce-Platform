import React, { useEffect, useState } from 'react';
import Header from '../components/Header';
import Hero from '../components/Hero';
import ProductGrid from '../components/ProductGrid';
import Footer from '../components/Footer';
import { api, type Product } from '../services/api';

const Home: React.FC = () => {
    const [products, setProducts] = useState<Product[]>([]);
    const [loading, setLoading] = useState(true);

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

    const featuredProducts = products.slice(0, 4);
    const newArrivals = products.slice(4, 8);

    return (
        <>
            <Header />
            <main>
                <Hero />
                {loading ? (
                    <div className="container" style={{ padding: '4rem 0', textAlign: 'center' }}>Loading...</div>
                ) : (
                    <>
                        <ProductGrid title="Featured Collections" products={featuredProducts} />
                        <ProductGrid title="New Arrivals" products={newArrivals} />
                    </>
                )}
            </main>
            <Footer />
        </>
    );
};

export default Home;
