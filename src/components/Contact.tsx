import React from 'react';

const Contact: React.FC = () => {
    return (
        <section id="contact" className="section">
            <div className="container">
                <h2 className="section-title">Get In Touch</h2>
                <div className="contact-content">
                    <p className="contact-text">
                        I'm currently open to new opportunities and collaborations.
                        Whether you have a question or just want to say hi, I'll try my best to get back to you!
                    </p>
                    <form className="contact-form">
                        <div className="form-group">
                            <label htmlFor="name">Name</label>
                            <input type="text" id="name" name="name" placeholder="Your Name" required />
                        </div>
                        <div className="form-group">
                            <label htmlFor="email">Email</label>
                            <input type="email" id="email" name="email" placeholder="your.email@example.com" required />
                        </div>
                        <div className="form-group">
                            <label htmlFor="message">Message</label>
                            <textarea id="message" name="message" rows={5} placeholder="Your message..." required></textarea>
                        </div>
                        <button type="submit" className="btn btn-primary">Send Message</button>
                    </form>
                </div>
            </div>
            <style>{`
                .contact-content {
                    max-width: 600px;
                    margin: 0 auto;
                    text-align: center;
                }
                
                .contact-text {
                    margin-bottom: var(--spacing-lg);
                    color: var(--text-secondary);
                    font-size: 1.1rem;
                }
                
                .contact-form {
                    text-align: left;
                    background: var(--bg-secondary);
                    padding: var(--spacing-lg);
                    border-radius: 12px;
                    border: 1px solid rgba(255, 255, 255, 0.05);
                }
                
                .form-group {
                    margin-bottom: var(--spacing-md);
                }
                
                .form-group label {
                    display: block;
                    margin-bottom: 0.5rem;
                    font-weight: 500;
                    color: var(--text-primary);
                }
                
                .form-group input,
                .form-group textarea {
                    width: 100%;
                    padding: 0.75rem;
                    border-radius: 8px;
                    border: 1px solid rgba(255, 255, 255, 0.1);
                    background: var(--bg-primary);
                    color: var(--text-primary);
                    font-family: inherit;
                    transition: border-color var(--transition-fast);
                }
                
                .form-group input:focus,
                .form-group textarea:focus {
                    outline: none;
                    border-color: var(--accent-primary);
                }
                
                .contact-form button {
                    width: 100%;
                    margin-top: var(--spacing-sm);
                }
            `}</style>
        </section>
    );
};

export default Contact;