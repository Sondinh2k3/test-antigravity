import React from 'react';

const About: React.FC = () => {
    const skills = [
        "C/C++", "Python", "Wireless Communication", "Embedded Systems", "Reinforcement Learning", "Git", "Microprocessors", "IoT"
    ];

    return (
        <section id="about" className="section">
            <div className="container">
                <h2 className="section-title">About Me</h2>
                <div className="about-content">
                    <div className="about-text">
                        <p>
                            Hello! I'm <span className="highlight">Sondinh2k3</span>, a dedicated Solutions Engineer with a passion for building smart IoT systems and applying Machine Learning to solve real-world problems. 
                            I have a strong background in connected technologies and a deep interest in Reinforcement Learning.
                        </p>
                        <p>
                            My journey in tech started with curiosity about automation and has grown into a full-blown career. 
                            I enjoy bridging the gap between hardware and intelligent algorithms, ensuring efficient and scalable solutions from edge devices to the cloud.
                        </p>
                    </div>
                    <div className="skills-container">
                        <h3>My Skills</h3>
                        <div className="skills-grid">
                            {skills.map((skill, index) => (
                                <span key={index} className="skill-tag">{skill}</span>
                            ))}
                        </div>
                    </div>
                </div>
            </div>
            <style>{`
                .about-content {
                    display: grid;
                    grid-template-columns: 1fr 1fr;
                    gap: var(--spacing-xl);
                    align-items: center;
                }
                
                .about-text p {
                    margin-bottom: var(--spacing-md);
                    font-size: 1.1rem;
                    color: var(--text-secondary);
                }
                
                .skills-container h3 {
                    font-size: 1.5rem;
                    margin-bottom: var(--spacing-md);
                }
                
                .skills-grid {
                    display: flex;
                    flex-wrap: wrap;
                    gap: var(--spacing-sm);
                }
                
                .skill-tag {
                    background: var(--bg-secondary);
                    color: var(--accent-primary);
                    padding: 0.5rem 1rem;
                    border-radius: 20px;
                    font-size: 0.9rem;
                    font-weight: 500;
                    border: 1px solid rgba(56, 189, 248, 0.2);
                }
                
                @media (max-width: 768px) {
                    .about-content {
                        grid-template-columns: 1fr;
                    }
                }
            `}</style>
        </section>
    );
};

export default About;