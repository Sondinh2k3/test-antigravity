import React from 'react';

const Footer: React.FC = () => {
    return (
        <footer className="footer">
            <div className="container footer-content">
                <p>&copy; {new Date().getFullYear()} Sondinh2k3. All rights reserved.</p>
                <div className="social-links">
                    <a href="https://github.com/sondinh2k3" target="_blank" rel="noopener noreferrer" className="social-link">GitHub</a>
                    <a href="#" className="social-link">LinkedIn</a>
                    <a href="https://web.facebook.com/sondinh.2003" target="_blank" rel="noopener noreferrer" className="social-link">Facebook</a>
                </div>
            </div>
            <style>{`
                .footer {
                    background: var(--bg-secondary);
                    padding: var(--spacing-lg) 0;
                    margin-top: var(--spacing-xl);
                    border-top: 1px solid rgba(255, 255, 255, 0.05);
                }
                
                .footer-content {
                    display: flex;
                    justify-content: space-between;
                    align-items: center;
                    flex-wrap: wrap;
                    gap: var(--spacing-md);
                }
                
                .footer p {
                    color: var(--text-secondary);
                    font-size: 0.9rem;
                }
                
                .social-links {
                    display: flex;
                    gap: var(--spacing-md);
                }
                
                .social-link {
                    color: var(--text-secondary);
                    transition: color var(--transition-fast);
                }
                
                .social-link:hover {
                    color: var(--accent-primary);
                }
                
                @media (max-width: 600px) {
                    .footer-content {
                        flex-direction: column;
                        text-align: center;
                    }
                }
            `}</style>
        </footer>
    );
};

export default Footer;