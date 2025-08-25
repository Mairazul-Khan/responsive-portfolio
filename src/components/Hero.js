import React from 'react';
import './Hero.css'; // Assuming you will create a Hero.css for specific styles

const Hero = () => {
    return (
        <section className="hero">
            <div className="hero-content">
                <h1 className="hero-title">Welcome to My Portfolio</h1>
                <p className="hero-description">
                    I'm a passionate developer with a focus on creating dynamic and responsive web applications.
                </p>
                <div className="hero-buttons">
                    <a href="#projects" className="btn btn-primary">View Projects</a>
                    <a href="#contact" className="btn btn-secondary">Get In Touch</a>
                </div>
            </div>
            <div className="hero-image">
                <img src="/img/hero-image.png" alt="Hero" /> {/* Replace with your actual image path */}
            </div>
        </section>
    );
};

export default Hero;