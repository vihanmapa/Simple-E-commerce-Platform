import React from 'react';
import Header from '../components/Header';
import Footer from '../components/Footer';
import { MapPin, Phone, Mail, Clock } from 'lucide-react';
import './Contact.css';

const Contact: React.FC = () => {
    return (
        <>
            <Header />
            <main className="container contact-page">
                <h1 className="page-title">Contact Us</h1>

                <div className="contact-content">
                    <div className="contact-info">
                        <div className="info-item">
                            <MapPin className="info-icon" />
                            <div>
                                <h3>Visit Us</h3>
                                <p>123 Tech Street, Colombo 03, Sri Lanka</p>
                            </div>
                        </div>

                        <div className="info-item">
                            <Phone className="info-icon" />
                            <div>
                                <h3>Call Us</h3>
                                <p>+94 11 234 5678</p>
                                <p>+94 77 123 4567</p>
                            </div>
                        </div>

                        <div className="info-item">
                            <Mail className="info-icon" />
                            <div>
                                <h3>Email Us</h3>
                                <p>support@simplytek.lk</p>
                                <p>sales@simplytek.lk</p>
                            </div>
                        </div>

                        <div className="info-item">
                            <Clock className="info-icon" />
                            <div>
                                <h3>Opening Hours</h3>
                                <p>Mon - Fri: 9:00 AM - 6:00 PM</p>
                                <p>Sat: 9:00 AM - 2:00 PM</p>
                                <p>Sun: Closed</p>
                            </div>
                        </div>
                    </div>

                    <form className="contact-form">
                        <h2>Send us a Message</h2>
                        <div className="form-group">
                            <label htmlFor="name">Name</label>
                            <input type="text" id="name" placeholder="Your Name" />
                        </div>
                        <div className="form-group">
                            <label htmlFor="email">Email</label>
                            <input type="email" id="email" placeholder="Your Email" />
                        </div>
                        <div className="form-group">
                            <label htmlFor="subject">Subject</label>
                            <input type="text" id="subject" placeholder="Subject" />
                        </div>
                        <div className="form-group">
                            <label htmlFor="message">Message</label>
                            <textarea id="message" rows={5} placeholder="How can we help you?"></textarea>
                        </div>
                        <button type="submit" className="btn btn-primary">Send Message</button>
                    </form>
                </div>
            </main>
            <Footer />
        </>
    );
};

export default Contact;
