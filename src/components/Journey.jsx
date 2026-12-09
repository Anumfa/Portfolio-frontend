import React, { useState, useEffect } from 'react';
import { apiUrl } from '../config/api';

const Journey = () => {
    const [journeyData, setJourneyData] = useState({
        education: [
            {
                year: "Present",
                title: "3-Year Diploma in Software Engineering",
                subtitle: "Aptech, Karachi, Pakistan",
                description: "Pursuing a comprehensive 3-Year Diploma in Software Engineering at Aptech, covering full-stack web development, software design principles, databases, and modern programming technologies including MERN Stack, PHP, and SQL."
            },
            {
                year: "Completed",
                title: "Associate Degree in Science, Part II",
                subtitle: "Nawabshah Board",
                description: "Completed Associate Degree in Science Part II with focus on science and technology subjects."
            },
            {
                year: "Completed",
                title: "Associate Degree in Science, Part I",
                subtitle: "Nawabshah Board",
                description: "Successfully completed Associate Degree in Science Part I from Nawabshah Board, building a strong foundation in science and analytical skills."
            },
            {
                year: "Completed",
                title: "Intermediate",
                subtitle: "Nawabshah Board",
                description: "Completed Intermediate level education from Nawabshah Board with strong academic performance, developing foundational knowledge in core subjects."
            },
            {
                year: "Completed",
                title: "Matriculation",
                subtitle: "Hyderabad Board",
                description: "Completed Matriculation from Hyderabad Board, achieving strong academic results and building essential foundational knowledge."
            }
        ],
        experience: [
            {
                year: "June 2026 – July 2026 (1 Month)",
                title: "Web Development Intern — Enischyo",
                subtitle: "Full Stack Development Internship",
                description: "Developed responsive and user-friendly web applications using modern web technologies. Worked on both frontend and backend development tasks across the project lifecycle. Built and integrated REST APIs and managed database operations. Implemented user authentication and CRUD functionality. Collaborated with the development team using Git and GitHub for version control. Fixed bugs, improved application performance, and wrote clean, maintainable code.",
                certificateImage: "images/internship.jpeg",
                verifyLink: "https://interns.enischyo.com/verify/EI-2026-9303"
            }
        ],
        certifications: [
            {
                year: "November 2024",
                title: "TechWiz 5 - Competition Certificate",
                subtitle: "Aptech Institute",
                description: "Participated in the global TechWiz 5 competition, gaining exposure to programming, problem-solving, and web development challenges.",
                certificateImage: "images/techwiz.jpeg"
            },
            {
                year: "22 September 2023",
                title: "Graphic Designing",
                subtitle: "NS Training (SMC-Private Limited)",
                description: "Completed a Graphic Designing course, gaining hands-on experience in Adobe Photoshop, Illustrator, logo design, branding, and social media graphics. Developed creative and practical design skills through real-world projects.",
                certificateImage: "images/graphic.jpeg"
            },
            {
                year: "22 September 2023",
                title: "Freelancing",
                subtitle: "NS Training (SMC-Private Limited)",
                description: "Completed a Freelancing course focused on building a successful freelance career, including profile creation, client communication, proposal writing, project bidding, and online earning strategies through freelance platforms.",
                certificateImage: "images/freelancing.jpeg"
            }
        ]
    });

    const [selectedCert, setSelectedCert] = useState(null);

    const openCertificate = (item) => setSelectedCert(item);
    const closeCertificate = () => setSelectedCert(null);

    useEffect(() => {
        const handleEsc = (e) => {
            if (e.key === 'Escape') closeCertificate();
        };
        if (selectedCert) {
            document.addEventListener('keydown', handleEsc);
            document.body.style.overflow = 'hidden';
        }
        return () => {
            document.removeEventListener('keydown', handleEsc);
            document.body.style.overflow = '';
        };
    }, [selectedCert]);

    useEffect(() => {
        fetch(apiUrl('/api/education'))
            .then(res => res.json())
            .then(data => {
                if (data && (data.education || data.experience)) {
                    setJourneyData({
                        ...data,
                        education: data.education?.map(item =>
                            item.title === "Associate Degree in Science, Part II"
                                ? {
                                    ...item,
                                    year: "Completed",
                                    description: item.description?.replace(" Result awaited from Nawabshah Board.", "")
                                }
                                : item
                        )
                    });
                }
            })
            .catch(err => console.log('Using default education data fallback:', err));
    }, []);

    return (
        <section className="education" id="education">
            <h2 className="heading">
                My <span>Journey</span>
            </h2>

            <div className="education-row">
                {/* Education Column */}
                <div className="education-column">
                    <h3 className="title">Education</h3>
                    <div className="education-box">
                        {journeyData.education && journeyData.education.map((item, idx) => (
                            <div className="education-content" key={idx}>
                                <div className="content">
                                    <div className="year">
                                        <i className="bx bxs-calendar"></i> {item.year}
                                    </div>
                                    <h3>{item.title}</h3>
                                    {item.subtitle && <h4>{item.subtitle}</h4>}
                                    <p>{item.description}</p>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>

                {/* Experience Column */}
                <div className="education-column">
                    <h3 className="title">Experience</h3>
                    <div className="education-box">
                        {journeyData.experience && journeyData.experience.map((item, idx) => (
                            <div className="education-content" key={idx}>
                                <div className="content">
                                    <div className="year">
                                        <i className="bx bxs-calendar"></i> {item.year}
                                    </div>
                                    <h3>{item.title}</h3>
                                    {item.subtitle && <h4>{item.subtitle}</h4>}
                                    <p>{item.description}</p>
                                    {item.certificateImage && (
                                        <button className="certificate-btn" onClick={() => openCertificate(item)}>
                                            <i className="bx bxs-certification"></i> View Certificate
                                        </button>
                                    )}
                                    {item.verifyLink && (
                                        <a href={item.verifyLink} target="_blank" rel="noopener noreferrer" className="certificate-btn verify-btn">
                                            <i className="bx bx-link-external"></i> Verify
                                        </a>
                                    )}
                                </div>
                            </div>
                        ))}
                    </div>
                </div>

                {/* Certifications Column */}
                <div className="education-column">
                    <h3 className="title">Certifications</h3>
                    <div className="education-box">
                        {journeyData.certifications && journeyData.certifications.map((item, idx) => (
                            <div className="education-content" key={idx}>
                                <div className="content">
                                    <div className="year">
                                        <i className={idx === 0 ? "bx bxs-award" : "bx bxs-trophy"}></i> {item.year}
                                    </div>
                                    <h3>{item.title}</h3>
                                    {item.subtitle && <h4>{item.subtitle}</h4>}
                                    <p>{item.description}</p>
                                    {item.certificateImage && (
                                        <button className="certificate-btn" onClick={() => openCertificate(item)}>
                                            <i className="bx bxs-certification"></i> View Certificate
                                        </button>
                                    )}
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </div>

            {selectedCert && selectedCert.certificateImage && (
                <div className="certificate-modal" onClick={closeCertificate}>
                    <div className="certificate-modal-content" onClick={(e) => e.stopPropagation()}>
                        <button className="certificate-modal-close" onClick={closeCertificate} aria-label="Close">
                            <i className="bx bx-x"></i>
                        </button>
                        <h3>{selectedCert.title}</h3>
                        <img
                            src={selectedCert.certificateImage.startsWith('/') ? selectedCert.certificateImage : `/${selectedCert.certificateImage}`}
                            alt={selectedCert.title}
                        />
                    </div>
                </div>
            )}
        </section>
    );
};

export default Journey;
