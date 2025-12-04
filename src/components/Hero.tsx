import React from 'react';
import './Hero.css';

const Hero: React.FC = () => {
    return (
        <section className="hero">
            <div className="hero-content">
                <h1 className="hero-title">Next Gen Tech <br /> Is Here</h1>
                <p className="hero-subtitle">Discover the latest gadgets and accessories.</p>
                <button className="btn btn-primary hero-btn">Explore Now</button>
            </div>
        </section>
    );
};

export default Hero;
