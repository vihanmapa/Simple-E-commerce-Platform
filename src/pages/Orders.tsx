import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import Header from '../components/Header';
import Footer from '../components/Footer';
import { Package, Clock, CheckCircle } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { api } from '../services/api';
import './Orders.css';

interface OrderItem {
    id: string;
    title: string;
    price: number;
    quantity: number;
    image: string;
}

interface Order {
    id: string;
    created_at: string;
    items: OrderItem[];
    total: number;
    status: string;
}

const Orders: React.FC = () => {
    const [orders, setOrders] = useState<Order[]>([]);
    const { user } = useAuth();

    useEffect(() => {
        const fetchOrders = async () => {
            if (user) {
                try {
                    const data = await api.orders.list(user.id);
                    setOrders(data);
                } catch (error) {
                    console.error('Error fetching orders:', error);
                }
            }
        };

        fetchOrders();
    }, [user]);

    return (
        <>
            <Header />
            <main className="container orders-page">
                <h1 className="page-title">My Orders</h1>

                {orders.length === 0 ? (
                    <div className="no-orders">
                        <Package size={48} />
                        <p>You haven't placed any orders yet.</p>
                        <Link to="/" className="btn btn-primary">Start Shopping</Link>
                    </div>
                ) : (
                    <div className="orders-list">
                        {orders.map(order => (
                            <div key={order.id} className="order-card">
                                <div className="order-header">
                                    <div className="order-info">
                                        <span className="order-id">Order #{order.id.slice(0, 8)}</span>
                                        <span className="order-date">{new Date(order.created_at).toLocaleDateString()}</span>
                                    </div>
                                    <div className="order-status">
                                        {order.status === 'Processing' ? <Clock size={16} /> : <CheckCircle size={16} />}
                                        <span>{order.status}</span>
                                    </div>
                                </div>

                                <div className="order-items">
                                    {order.items.map(item => (
                                        <div key={item.id} className="order-item">
                                            <img src={item.image} alt={item.title} />
                                            <div className="item-details">
                                                <h4>{item.title}</h4>
                                                <p>Qty: {item.quantity} x Rs. {item.price.toLocaleString()}</p>
                                            </div>
                                        </div>
                                    ))}
                                </div>

                                <div className="order-footer">
                                    <span className="order-total-label">Total Amount</span>
                                    <span className="order-total-value">Rs. {order.total.toLocaleString()}</span>
                                </div>
                            </div>
                        ))}
                    </div>
                )}
            </main>
            <Footer />
        </>
    );
};

export default Orders;
