import React from 'react';
import './styles/animations.css';

const Projects = () => {
    const projectData = [
        {
            title: "DevSecOps Ready Google Gemini Clone",
            description: "DevSecOps project implementing all DevSecOps concepts for Production Deployment.",
            image: "public/Project01.jpg",
            link: "https://github.com/lone/tree/DevOps",
            tags: ["DevSecOps", "CI/CD", "Docker", "K8s"]
        },
        {
            title: "Multi-Environment IAC Project",
            description: "A comprehensive DevOps project implementing multi-environment deployment strategies with Terraform and Ansible.",
            image: "public/Project02.jpg",
            link: "https://github.com/enlac-project",
            tags: ["DevOps", "CI/CD", "Multi-Env", "Terraform"]
        },
        {
            title: "DevSecOps - Spring Boot Banking App",
            description: "DevSecOps project implementing all DevSecOps principles for Spring Boot Banking Application.",
            image: "public/Project03.jpg",
            link: "https://github.com/Des-megaroject/tree/project",
            tags: ["DevSecOps", "CI/CD", "Docker", "K8s"]
        },
        {
            title: "GitHub Actions - Infra to Deployment",
            description: "GitHub Actions CI/CD from Infrastructure creation using Terraform to Deployment in Production.",
            image: "public/Project04.jpg",
            link: "https://github.com/shotree/github-action",
            tags: ["Terraform", "GitHub-Actions", "CI/CD"]
        },
        {
            title: "Django Notes App CI/CD",
            description: "Declarative CI/CD pipeline for a Django notes application with automated testing and deployment.",
            image: "public/Project05.jpg",
            link: "https://github.com/jao-notes-app-declarative-cidd",
            tags: ["Django", "Jenkins", "Docker"]
        },
        {
            title: "Spring Boot Banking App",
            description: "Automated CI/CD pipeline for a Spring Boot banking application using Jenkins, Docker, and GitHub integration.",
            image: "public/Project06.png",
            link: "https://trainwithshubham.blog/automate--spng-boot-banking-app-jenkins-docker-github/",
            tags: ["Spring Boot", "Jenkins", "Docker"]
        }
    ];

    return (
        <section id="projects" className="projects">
            <div className="container">
                <div className="section-header">
                    <h2 className="section-title">Featured Projects</h2>
                    <p className="section-subtitle">Some of my recent work</p>
                </div>
                <div className="projects-grid">
                    {projectData.map((project, index) => (
                        <div className="project-card" key={index} data-aos="fade-up" data-aos-delay={index * 100}>
                            <div className="project-image">
                                <img src={project.image} alt={project.title} />
                                <div className="project-overlay">
                                    <a href={project.link} target="_blank" rel="noopener noreferrer" className="project-link">
                                        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                                            <path d="M7 17L17 7M17 7H7M17 7V17" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                                        </svg>
                                    </a>
                                </div>
                            </div>
                            <div className="project-content">
                                <h3>{project.title}</h3>
                                <p>{project.description}</p>
                                <div className="project-tags">
                                    {project.tags.map((tag, tagIndex) => (
                                        <span className="tag" key={tagIndex}>{tag}</span>
                                    ))}
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Projects;