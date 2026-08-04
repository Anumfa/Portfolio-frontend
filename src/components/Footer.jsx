import React from 'react';

const Footer = () => {
    const scrollToTop = () => {
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    };

    return (
        <footer className="footer">
            <div className="footer-text">
                <p>
                    Copyright &copy; {new Date().getFullYear()} | Designed & Maintained by Anum Fatima | All Rights Reserved
                </p>
            </div>

            <div className="footer-iconTop">
                <a onClick={scrollToTop} title="Scroll to Top">
                    <i className="bx bx-up-arrow-alt"></i>
                </a>
            </div>
        </footer>
    );
};

export default Footer;
