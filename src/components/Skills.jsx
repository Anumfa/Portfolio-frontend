import React, { useState, useEffect } from 'react';
import { apiUrl } from '../config/api';

const reactNativeSkill = { name: "React Native", percentage: 75 };

const Skills = () => {
    const [skillsData, setSkillsData] = useState({
        coding: [
            { name: "HTML5 & CSS3", percentage: 92 },
            { name: "JavaScript", percentage: 88 },
            { name: "TypeScript", percentage: 75 },
            { name: "React.js", percentage: 85 },
            reactNativeSkill,
            { name: "Bootstrap", percentage: 88 },
            { name: "MERN Stack", percentage: 82 },
            { name: "Node.js", percentage: 82 },
            { name: "Express.js", percentage: 80 },
            { name: "PHP", percentage: 78 },
            { name: "ASP.NET", percentage: 70 }
        ],
        professional: [
            { name: "MongoDB", percentage: 80 },
            { name: "MySQL", percentage: 82 },
            { name: "SQL", percentage: 78 },
            { name: "REST APIs", percentage: 85 },
            { name: "Web Design", percentage: 90 },
            { name: "Web Development", percentage: 92 },
            { name: "UI/UX Design", percentage: 80 },
            { name: "Responsive Web Design", percentage: 90 }
        ],
        languages: [
            { name: "Git & GitHub", percentage: 85 },
            { name: "Problem Solving", percentage: 88 },
            { name: "Debugging", percentage: 82 },
            { name: "Teamwork & Collaboration", percentage: 90 },
            { name: "Communication", percentage: 85 },
            { name: "Freelancing", percentage: 75 }
        ]
    });

    useEffect(() => {
        fetch(apiUrl('/api/skills'))
            .then(res => res.json())
            .then(data => {
                if (data && (data.coding || data.professional)) {
                    const coding = data.coding ?? [];
                    setSkillsData({
                        ...data,
                        coding: coding.some(skill => skill.name === reactNativeSkill.name)
                            ? coding
                            : [...coding, reactNativeSkill]
                    });
                }
            })
            .catch(err => console.log('Using default skills fallback:', err));
    }, []);

    return (
        <section className="skills" id="skills">
            <h2 className="heading">
                My <span>Skills</span>
            </h2>

            <div className="skills-row">
                <div className="skills-column">
                    <h3 className="title">Technical Skills</h3>
                    <div className="skills-box">
                        <div className="skills-content">
                            {skillsData.coding && skillsData.coding.map((skill, idx) => (
                                <div className="progress" key={idx}>
                                    <h3>{skill.name} <span>{skill.percentage}%</span></h3>
                                    <div className="bar">
                                        <span style={{ width: skill.percentage + '%' }}></span>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>

                <div className="skills-column">
                    <h3 className="title">Database and Design</h3>
                    <div className="skills-box">
                        <div className="skills-content">
                            {skillsData.professional && skillsData.professional.map((skill, idx) => (
                                <div className="progress" key={idx}>
                                    <h3>{skill.name} <span>{skill.percentage}%</span></h3>
                                    <div className="bar">
                                        <span style={{ width: skill.percentage + '%' }}></span>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>

                <div className="skills-column">
                    <h3 className="title">Tools and Professional</h3>
                    <div className="skills-box">
                        <div className="skills-content">
                            {skillsData.languages && skillsData.languages.map((skill, idx) => (
                                <div className="progress" key={idx}>
                                    <h3>{skill.name} <span>{skill.percentage}%</span></h3>
                                    <div className="bar">
                                        <span style={{ width: skill.percentage + '%' }}></span>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Skills;
