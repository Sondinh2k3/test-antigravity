import React from 'react';

const Hero: React.FC = () => {
    return (
        <section className="hero">
            <div className="hero-content">
                <h1>Welcome to My Portfolio</h1>
                <p>Hi, I'm [Your Name], a [Your Profession].</p>
                <a href="#projects" className="cta-button">View My Work</a>
            </div>
        </section>
    );
};

export default Hero;