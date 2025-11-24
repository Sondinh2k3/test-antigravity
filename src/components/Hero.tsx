import React from 'react';

const Hero: React.FC = () => {
    return (
        <section id="hero" className="hero section">
            <div className="container hero-content">
                <h1 className="hero-title">
                    Hello, I'm <span className="highlight">Sondinh2k3</span>
                </h1>
                <p className="hero-subtitle">
                    A passionate <span className="highlight">IoT and Machine Learning Engineer</span> with a focus on Reinforcement Learning.
                </p>
                <div className="hero-cta">
                    <a href="#projects" className="btn btn-primary">View My Work</a>
                    <a href="#contact" className="btn btn-outline" style={{ marginLeft: '1rem' }}>Contact Me</a>
                </div>
            </div>
            <style>{`
                .hero {
                    min-height: 80vh;
                    display: flex;
                    align-items: center;
                    justify-content: center;
                    text-align: center;
                    background: radial-gradient(circle at center, var(--bg-secondary) 0%, var(--bg-primary) 100%);
                }
                
                .hero-title {
                    font-size: 3.5rem;
                    font-weight: 800;
                    margin-bottom: var(--spacing-md);
                    line-height: 1.2;
                }
                
                .hero-subtitle {
                    font-size: 1.25rem;
                    color: var(--text-secondary);
                    margin-bottom: var(--spacing-lg);
                    max-width: 600px;
                    margin-left: auto;
                    margin-right: auto;
                }
                
                .highlight {
                    color: var(--accent-primary);
                }
            `}</style>
        </section>
    );
};

export default Hero;