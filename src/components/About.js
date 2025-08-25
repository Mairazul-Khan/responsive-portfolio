import React from 'react';
import './About.css'; // Assuming you will create a corresponding CSS file for styling

const About = () => {
    return (
        <section id="about" className="about">
            <div className="container">
                <div className="section-header">
                    <h2 className="section-title">About Me</h2>
                    <p className="section-subtitle">Get to know me better</p>
                </div>
                <div className="about-content">
                    <div className="about-text">
                        <p>
                            I am a passionate DevOps enthusiast with a strong focus on automation, cloud services, and CI/CD pipelines. 
                            My journey in the tech world has been driven by a desire to streamline workflows and enhance efficiency through collaboration and continuous improvement.
                        </p>
                        <p>
                            With a background in software development and a keen interest in infrastructure management, I strive to bridge the gap between development and operations. 
                            I am constantly exploring new tools and technologies to improve my skills and contribute to impactful projects.
                        </p>
                    </div>
                    <div className="skills-grid">
                        <div className="skill-category">
                            <h3>Technical Skills</h3>
                            <ul className="skills-list">
                                <li>Cloud Computing (AWS, Azure)</li>
                                <li>Containerization (Docker, Kubernetes)</li>
                                <li>CI/CD Tools (Jenkins, GitHub Actions)</li>
                                <li>Infrastructure as Code (Terraform, Ansible)</li>
                            </ul>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default About;