import React, { useState, useEffect } from 'react';
import { apiUrl } from '../config/api';

const velmora = {
    _id: "velmora",
    title: "Velmora",
    description: "Developed a full-stack mobile application using React Native, seamlessly integrating a dynamic frontend with robust backend functionality. Implemented user authentication, login and registration, an interactive chatbot, a dedicated user dashboard, and a comprehensive admin panel. Demonstrates strong expertise in frontend-backend integration, data management, scalable application architecture, and responsive UI/UX development.",
    image: "images/velmora.png",
    liveUrl: "https://expo.dev/accounts/anumfatima/projects/ecommerce/builds/0a83410a-8e6e-461d-a113-9aebfc6b0ab6"
};

const uhClothings = {
    _id: "uh-clothings",
    title: "UH Clothings",
    description: "Architected, developed, and deployed UH Clothings, a full-stack e-commerce platform powered by the MERN stack (MongoDB, Express.js, React.js, and Node.js). Leveraging RESTful APIs, dynamic database integration, and modern responsive UI/UX, the platform is engineered for scalability, performance, and a seamless shopping experience.",
    image: "images/uh-clothings.png",
    liveUrl: "https://www.uhclothings.com/"
};

const Projects = () => {
    const [projects, setProjects] = useState([
        uhClothings,
        velmora,
        {
            _id: "1",
            title: "CareerGlow",
            description: "CareerGlow is a MERN stack job portal where job seekers upload resumes and find jobs, employers and companies post jobs, and admins manage users, companies, and listings with approve, pending, decline, and delete features using MongoDB.",
            image: "images/career_glow.png",
            liveUrl: "https://career-glow-fronted.vercel.app/",
            githubUrl: "https://github.com/Anumfa/CareerGlow-Fronted"
        },
        {
            _id: "2",
            title: "Brew UI",
            description: "Brew UI is a modern, responsive coffee shop frontend website featuring a clean UI, smooth navigation, interactive sections, and a premium user experience. Built to showcase modern frontend design without backend functionality.",
            image: "images/brew_ui.png",
            liveUrl: "https://brew-ui-pi.vercel.app/",
            githubUrl: "https://github.com/Anumfa/brew-ui"
        },
        {
            _id: "3",
            title: "Portfolio",
            description: "A modern frontend portfolio website featuring responsive design, project showcase, skills section, experience timeline, and contact page. Built to present professional work with a clean UI, smooth interactions, and an optimized user experience across all devices.",
            image: "images/portfolio_anum.png",
            liveUrl: "https://a-portfolio-fontend.vercel.app/",
            githubUrl: "https://github.com/Anumfa/APortfolioFontend"
        },
        {
            _id: "4",
            title: "Eco-Vibe",
            description: "A modern and responsive e-commerce website featuring product listings, shopping cart, checkout, and a debit card payment interface. The project includes a secure admin panel with sign-in and sign-up functionality, order management, and user access control using static data. Built with a clean UI and responsive design to demonstrate core e-commerce features and dashboard functionality.",
            image: "images/eco-vibe.png",
            liveUrl: "https://e-commerce-frontend-alpha-ashen.vercel.app/",
            githubUrl: "https://github.com/Anumfa/E-commerce-frontend"
        },
        {
            _id: "5",
            title: "School System",
            description: "A full-stack MERN school management system designed to streamline school operations with dedicated Admin, Teacher, and Student portals. The system includes student admissions, user management, academic administration, and role-based access for an organized and efficient school experience.",
            image: "images/school-system.svg",
            liveUrl: "https://school-system-frontend-beta.vercel.app/",
            githubUrl: "https://github.com/Anumfa/SchoolSystem-frontend"
        },
        {
            _id: "6",
            title: "Daily Qawat-e-Qaum",
            description: "A full-stack MERN newspaper platform featuring Urdu and English news content with translation support. The website includes an admin panel for managing news and content, providing a clean, responsive, and user-friendly experience for readers to browse the latest news and updates.",
            image: "images/newspaper.png",
            liveUrl: "https://newspaper-frontend-taupe.vercel.app/",
            githubUrl: "https://github.com/Anumfa/Newspaper-frontend-"
        }
    ]);

    useEffect(() => {
        fetch(apiUrl('/api/projects'))
            .then(res => res.json())
            .then(data => {
                if (Array.isArray(data) && data.length > 0) {
                    const uhClothingsEntry = data.find(project => project.title === uhClothings.title) ?? uhClothings;
                    const velmoraEntry = data.find(project => project.title === velmora.title) ?? velmora;
                    const otherProjects = data.filter(project =>
                        project.title !== uhClothings.title && project.title !== velmora.title
                    );
                    setProjects([
                        { ...uhClothingsEntry, description: uhClothings.description },
                        { ...velmoraEntry, liveUrl: velmora.liveUrl },
                        ...otherProjects
                    ]);
                }
            })
            .catch(err => console.log('Using default projects fallback:', err));
    }, []);

    return (
        <section className="projects" id="projects">
            <h2 className="heading">
                My <span>Projects</span>
            </h2>

            <div className="projects-container">
                {projects.map((project, idx) => (
                    <div className="project-card" key={project._id || idx}>
                        <div className="project-img">
                            <img
                                className={project.title === velmora.title ? 'project-img-portrait' : undefined}
                                src={project.image.startsWith('/') ? project.image : `/${project.image}`}
                                alt={project.title}
                            />
                            <div className="project-links">
                                {project.liveUrl && (
                                    <a href={project.liveUrl} target="_blank" rel="noopener noreferrer" title="View Live">
                                        <i className="bx bx-link-external"></i>
                                    </a>
                                )}
                                {project.githubUrl && (
                                    <a href={project.githubUrl} target="_blank" rel="noopener noreferrer" title="Source Code">
                                        <i className="bx bxl-github"></i>
                                    </a>
                                )}
                            </div>
                        </div>
                        <div className="project-content">
                            <h3>{project.title}</h3>
                            <p>{project.description}</p>
                        </div>
                    </div>
                ))}
            </div>
        </section>
    );
};

export default Projects;
