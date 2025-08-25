import React from 'react';
import './Experience.css'; // Importing CSS for styling

const Experience = () => {
    const experiences = [
        {
            title: "Cloud Engineer",
            company: "NullClass Edutech Pvt Ltd",
            duration: "May 2025 – Present",
            description: [
                "Deployed scalable EC2 instances within a custom VPC using public and private subnets for enhanced network segmentation.",
                "Established secured EC2 access via Bastion Host and strict security groups, reducing unauthorized attempts by 90% within the VPC.",
                "Automated S3 static website deployment using GitHub Actions, integrated with CloudFront for optimized content delivery, improving efficiency by 65%.",
                "Securely managed IAM roles and secrets to ensure controlled access to AWS resources."
            ],
            technologies: ["CI/CD", "GitHub Actions", "Terraform", "CloudWatch"]
        },
        // Add more experience entries as needed
    ];

    return (
        <section id="experience" className="experience">
            <div className="container">
                <div className="section-header">
                    <h2 className="section-title">Professional Experience</h2>
                    <p className="section-subtitle">My journey in DevOps and cloud technologies</p>
                </div>
                <div className="experience-timeline">
                    {experiences.map((exp, index) => (
                        <div className="timeline-item" key={index}>
                            <div className="timeline-marker">
                                <div className="timeline-icon">
                                    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                                        <path d="M20 6L9 17L4 12" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                                    </svg>
                                </div>
                            </div>
                            <div className="timeline-content">
                                <div className="experience-card">
                                    <div className="experience-header">
                                        <h3>{exp.title}</h3>
                                        <div className="company-info">
                                            <span className="company">{exp.company}</span>
                                            <span className="duration">{exp.duration}</span>
                                        </div>
                                    </div>
                                    <div className="experience-description">
                                        <ul className="achievements">
                                            {exp.description.map((item, idx) => (
                                                <li key={idx}>{item}</li>
                                            ))}
                                        </ul>
                                    </div>
                                    <div className="experience-technologies">
                                        {exp.technologies.map((tech, idx) => (
                                            <span className="tech-tag" key={idx}>{tech}</span>
                                        ))}
                                    </div>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Experience;