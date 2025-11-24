import React from 'react';

const Projects: React.FC = () => {
    const projectList = [
        {
            title: 'E-commerce Dashboard',
            description: 'A comprehensive dashboard for managing online stores, featuring real-time analytics and inventory management.',
            tags: ['React', 'Redux', 'Chart.js'],
            link: '#'
        },
        {
            title: 'Social Media App',
            description: 'A full-featured social platform with real-time messaging, post sharing, and user profiles.',
            tags: ['TypeScript', 'Node.js', 'Socket.io'],
            link: '#'
        },
        {
            title: 'Task Management Tool',
            description: 'A productivity app for teams to organize tasks, track progress, and collaborate effectively.',
            tags: ['Vue.js', 'Firebase', 'Tailwind'],
            link: '#'
        }
    ];

    return (
        <section id="projects" className="section">
            <div className="container">
                <h2 className="section-title">Featured Projects</h2>
                <div className="projects-grid">
                    {projectList.map((project, index) => (
                        <div key={index} className="project-card">
                            <div className="project-content">
                                <h3>{project.title}</h3>
                                <p>{project.description}</p>
                                <div className="project-tags">
                                    {project.tags.map((tag, i) => (
                                        <span key={i} className="tag">{tag}</span>
                                    ))}
                                </div>
                                <a href={project.link} className="project-link">View Project &rarr;</a>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
            <style>{`
                .projects-grid {
                    display: grid;
                    grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
                    gap: var(--spacing-lg);
                }
                
                .project-card {
                    background: var(--bg-secondary);
                    border-radius: 12px;
                    overflow: hidden;
                    transition: transform var(--transition-fast), box-shadow var(--transition-fast);
                    border: 1px solid rgba(255, 255, 255, 0.05);
                }
                
                .project-card:hover {
                    transform: translateY(-5px);
                    box-shadow: 0 10px 30px -10px rgba(0, 0, 0, 0.5);
                }
                
                .project-content {
                    padding: var(--spacing-lg);
                }
                
                .project-content h3 {
                    font-size: 1.5rem;
                    margin-bottom: var(--spacing-sm);
                    color: var(--text-primary);
                }
                
                .project-content p {
                    color: var(--text-secondary);
                    margin-bottom: var(--spacing-md);
                    font-size: 1rem;
                }
                
                .project-tags {
                    display: flex;
                    flex-wrap: wrap;
                    gap: 0.5rem;
                    margin-bottom: var(--spacing-lg);
                }
                
                .tag {
                    font-size: 0.8rem;
                    color: var(--accent-secondary);
                    background: rgba(129, 140, 248, 0.1);
                    padding: 0.25rem 0.75rem;
                    border-radius: 15px;
                }
                
                .project-link {
                    display: inline-block;
                    color: var(--accent-primary);
                    font-weight: 600;
                    font-size: 0.95rem;
                }
                
                .project-link:hover {
                    text-decoration: underline;
                }
            `}</style>
        </section>
    );
};

export default Projects;