import React from 'react';

const Home = () => {
    const handleNavClick = (id) => {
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

    return (
        <section className="home show-animate" id="home">
            <div className="home-content">
                <h1>
                    Hi, I'm <span>Anum Fatima</span>
                </h1>
                <div className="text-animate">
                    <h3>MERN Stack / Full-Stack Web &amp; App Developer</h3>
                </div>
                <p>
                    Fresh BSCS graduate and MERN Stack Web &amp; App Developer with hands-on experience in React.js, React Native, Node.js, Express.js, MongoDB, PHP, and SQL. Completed a Full Stack Web Development internship at Enischyo, building responsive, user-friendly web applications with REST APIs, authentication, and CRUD functionality.
                    <br /><br />
                    Passionate about clean code, modern development workflows, and continuous skill growth through real-world projects.
                </p>

                <div className="btn-box">
                    <a onClick={() => handleNavClick('contact')} className="btn">Hire Me</a>
                    <a onClick={() => handleNavClick('contact')} className="btn">Let's Talk</a>
                    <a href="#contact" onClick={() => handleNavClick('contact')} className="btn">Contact Info</a>
                </div>
            </div>

            <div className="home-sci">
                <a href="https://github.com/Anumfa" target="_blank" rel="noopener noreferrer" title="GitHub"><i className="bx bxl-github"></i></a>
                <a href="mailto:aanumfatima2@gmail.com" title="Email"><i className="bx bx-envelope"></i></a>
                <a href="tel:+923172549016" title="Phone"><i className="bx bx-phone"></i></a>
                <a href="https://www.fiverr.com/s/5r6kBpQ" target="_blank" rel="noopener noreferrer" title="Fiverr">
                    <svg role="img" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg" width="20" height="20" fill="currentColor" style={{ verticalAlign: 'middle' }}>
                        <path d="M23.004 15.588a.995.995 0 1 0 .002-1.99.995.995 0 0 0-.002 1.99zm-.996-3.705h-.85c-.546 0-.84.41-.84 1.092v2.466h-1.61v-3.558h-.684c-.547 0-.84.41-.84 1.092v2.466h-1.61v-4.874h1.61v.74c.264-.574.626-.74 1.163-.74h1.972v.74c.264-.574.625-.74 1.162-.74h.527v1.316zm-6.786 1.501h-3.359c.088.546.43.858 1.006.858.43 0 .732-.175.83-.487l1.425.4c-.351.848-1.22 1.364-2.255 1.364-1.748 0-2.549-1.355-2.549-2.515 0-1.14.703-2.505 2.45-2.505 1.856 0 2.471 1.384 2.471 2.408 0 .224-.01.37-.02.477zm-1.562-.945c-.04-.42-.342-.81-.889-.81-.508 0-.81.225-.908.81h1.797zM7.508 15.44h1.416l1.767-4.874h-1.62l-.86 2.837-.878-2.837H5.72l1.787 4.874zm-6.6 0H2.51v-3.558h1.524v3.558h1.591v-4.874H2.51v-.302c0-.332.235-.536.606-.536h.918V8.412H2.85c-1.162 0-1.943.712-1.943 1.755v.4H0v1.316h.908v3.558z"/>
                    </svg>
                </a>
                <a href="https://www.upwork.com" target="_blank" rel="noopener noreferrer" title="Upwork"><i className="bx bxl-upwork"></i></a>
                <a href="https://github.com/Anumfa" target="_blank" rel="noopener noreferrer" title="Projects"><i className="bx bx-globe"></i></a>
            </div>

            <div className="home-img-wrapper">
                <div className="home-img-inner"></div>
            </div>
        </section>
    );
};

export default Home;
