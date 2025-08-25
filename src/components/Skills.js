import React from 'react';
import './Skills.css';

const Skills = () => {
    const skills = [
        { name: 'JavaScript', level: 'Expert' },
        { name: 'React', level: 'Intermediate' },
        { name: 'Node.js', level: 'Intermediate' },
        { name: 'AWS', level: 'Intermediate' },
        { name: 'Docker', level: 'Intermediate' },
        { name: 'Terraform', level: 'Intermediate' },
        { name: 'Git', level: 'Expert' },
        { name: 'CI/CD', level: 'Intermediate' },
    ];

    return (
        <section id="skills" className="skills">
            <div className="container">
                <div className="section-header">
                    <h2 className="section-title">Technical Skills</h2>
                    <p className="section-subtitle">Technologies and tools I work with</p>
                </div>
                <div className="skills-grid">
                    {skills.map((skill, index) => (
                        <div className="skill-card" key={index}>
                            <h3>{skill.name}</h3>
                            <p>{skill.level}</p>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Skills;