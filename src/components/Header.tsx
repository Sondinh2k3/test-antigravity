import React, { useState, useEffect } from 'react';

const Header: React.FC = () => {
    const [scrolled, setScrolled] = useState(false);
    const [activeSection, setActiveSection] = useState('hero');

    useEffect(() => {
        const handleScroll = () => {
            setScrolled(window.scrollY > 50);

            const sections = ['hero', 'about', 'projects', 'contact'];
            const scrollPosition = window.scrollY + window.innerHeight / 2;

            for (const sectionId of sections) {
                const sectionElement = document.getElementById(sectionId);
                if (sectionElement) {
                    if (scrollPosition >= sectionElement.offsetTop && scrollPosition < sectionElement.offsetTop + sectionElement.offsetHeight) {
                        setActiveSection(sectionId);
                        break;
                    }
                }
            }
        };

        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    return (
        <header className={`main-header ${scrolled ? 'scrolled' : ''}`}>
            <div className="container">
                <nav>
                    <a href="#hero" className="logo">Sondinh2k3</a>
                    <ul>
                        <li><a href="#hero" className={activeSection === 'hero' ? 'active' : ''}>Home</a></li>
                        <li><a href="#about" className={activeSection === 'about' ? 'active' : ''}>About</a></li>
                        <li><a href="#projects" className={activeSection === 'projects' ? 'active' : ''}>Projects</a></li>
                        <li><a href="#contact" className={activeSection === 'contact' ? 'active' : ''}>Contact</a></li>
                    </ul>
                </nav>
            </div>
        </header>
    );
};

export default Header;