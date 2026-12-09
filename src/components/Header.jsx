import React, { useState, useEffect } from 'react';

const resumeUrl = '/resume/Anum_Fatima_CV.pdf';

const Header = ({ activeSection, currentTheme, onThemeChange }) => {
    const [isMenuOpen, setIsMenuOpen] = useState(false);
    const [isThemeMenuOpen, setIsThemeMenuOpen] = useState(false);
    const [isSticky, setIsSticky] = useState(false);

    useEffect(() => {
        const handleScroll = () => {
            setIsSticky(window.scrollY > 100);
        };
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    const toggleMenu = () => setIsMenuOpen(!isMenuOpen);
    const toggleThemeMenu = () => setIsThemeMenuOpen(!isThemeMenuOpen);

    const handleNavClick = (id) => {
        setIsMenuOpen(false);
        const element = document.getElementById(id);
        if (element) {
            const headerOffset = 80;
            const elementPosition = element.offsetTop;
            const offsetPosition = elementPosition - headerOffset;
            window.scrollTo({
                top: offsetPosition,
                behavior: 'smooth'
            });
        }
    };

    const handleThemeSelect = (theme) => {
        onThemeChange(theme);
        setIsThemeMenuOpen(false);
    };

    return (
        <header className={`header ${isSticky ? 'sticky' : ''}`}>
            <a href="#home" onClick={(e) => { e.preventDefault(); handleNavClick('home'); }} className="logo">
                Anum Fatima
            </a>

            <div className="theme-switcher">
                <i className='bx bx-palette' id="theme-btn" onClick={toggleThemeMenu}></i>
                <div className={`theme-menu ${isThemeMenuOpen ? 'active' : ''}`}>
                    <div
                        className="theme-option"
                        onClick={() => handleThemeSelect('default')}
                        style={{ background: '#14111d', border: '2px solid #CBBBE8' }}
                        title="Lavender & Soft Pink"
                    ></div>
                    <div
                        className="theme-option"
                        onClick={() => handleThemeSelect('light')}
                        style={{ background: '#FDFDFD', border: '2px solid #A1EAFB' }}
                        title="Light Mode (Pastel)"
                    ></div>
                    <div
                        className="theme-option"
                        onClick={() => handleThemeSelect('purple')}
                        style={{ background: '#1a0b2e', border: '2px solid #ff2a7a' }}
                        title="Midnight Purple"
                    ></div>
                    <div
                        className="theme-option"
                        onClick={() => handleThemeSelect('forest')}
                        style={{ background: '#051f0f', border: '2px solid #00ff88' }}
                        title="Forest Green"
                    ></div>
                    <div
                        className="theme-option"
                        onClick={() => handleThemeSelect('sunset')}
                        style={{ background: '#2a0808', border: '2px solid #ffaa00' }}
                        title="Sunset Crimson"
                    ></div>
                </div>
            </div>

            <div className={`bx ${isMenuOpen ? 'bx-x' : 'bx-menu'}`} id="menu-icon" onClick={toggleMenu}></div>

            <nav className={`navbar ${isMenuOpen ? 'active' : ''}`}>
                <a
                    className={activeSection === 'home' ? 'active' : ''}
                    onClick={() => handleNavClick('home')}
                >
                    Home
                </a>
                <a
                    className={activeSection === 'education' ? 'active' : ''}
                    onClick={() => handleNavClick('education')}
                >
                    Education
                </a>
                <a
                    className={activeSection === 'skills' ? 'active' : ''}
                    onClick={() => handleNavClick('skills')}
                >
                    Skills
                </a>
                <a
                    className={activeSection === 'projects' ? 'active' : ''}
                    onClick={() => handleNavClick('projects')}
                >
                    Projects
                </a>
                <a
                    className={activeSection === 'contact' ? 'active' : ''}
                    onClick={() => handleNavClick('contact')}
                >
                    Contact
                </a>
                <a
                    href={resumeUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="resume-nav-btn"
                    onClick={() => setIsMenuOpen(false)}
                    title="Open resume PDF in a new tab"
                >
                    <i className="bx bx-file" aria-hidden="true"></i> Resume
                </a>
                <a
                    href={resumeUrl}
                    download="Anum_Fatima_CV.pdf"
                    className="resume-nav-btn resume-nav-download"
                    onClick={() => setIsMenuOpen(false)}
                    title="Download Resume"
                    aria-label="Download resume PDF"
                >
                    <i className="bx bxs-download" aria-hidden="true"></i>
                </a>
            </nav>
        </header>
    );
};

export default Header;
