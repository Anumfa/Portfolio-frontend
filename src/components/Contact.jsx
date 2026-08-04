import React, { useState, useEffect } from 'react';
import emailjs from '@emailjs/browser';

const SERVICE_ID = import.meta.env.VITE_EMAILJS_SERVICE_ID || '';
const TEMPLATE_ID = import.meta.env.VITE_EMAILJS_TEMPLATE_ID || '';
const PUBLIC_KEY = import.meta.env.VITE_EMAILJS_PUBLIC_KEY || '';

const Contact = () => {
    const [formData, setFormData] = useState({
        fullName: '',
        email: '',
        mobileNumber: '',
        subject: '',
        message: ''
    });
    const [statusMessage, setStatusMessage] = useState(null);
    const [loading, setLoading] = useState(false);

    // Auto-dismiss the success message after a few seconds (dynamic UX)
    useEffect(() => {
        if (statusMessage && statusMessage.type === 'success') {
            const timer = setTimeout(() => setStatusMessage(null), 6000);
            return () => clearTimeout(timer);
        }
    }, [statusMessage]);

    const handleChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value
        });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);
        setStatusMessage(null);

        // Guard: show a clear message if EmailJS is not configured yet
        if (!SERVICE_ID || !TEMPLATE_ID || !PUBLIC_KEY ||
            SERVICE_ID === 'YOUR_SERVICE_ID' ||
            TEMPLATE_ID === 'YOUR_TEMPLATE_ID' ||
            PUBLIC_KEY === 'YOUR_PUBLIC_KEY') {
            setStatusMessage({
                type: 'error',
                text: 'EmailJS configuration is missing. Please add your Service ID, Template ID, and Public Key in the frontend/.env file.'
            });
            setLoading(false);
            return;
        }

        try {
            await emailjs.send(
                SERVICE_ID,
                TEMPLATE_ID,
                {
                    from_name: formData.fullName,
                    from_email: formData.email,
                    mobile_number: formData.mobileNumber,
                    subject: formData.subject,
                    message: formData.message,
                },
                { publicKey: PUBLIC_KEY }
            );
            setStatusMessage({
                type: 'success',
                text: 'Message sent successfully! I will get back to you soon.'
            });
            setFormData({ fullName: '', email: '', mobileNumber: '', subject: '', message: '' });
        } catch (err) {
            setStatusMessage({
                type: 'error',
                text: 'Failed to send your message. Please try again later.'
            });
        } finally {
            setLoading(false);
        }
    };

    return (
        <section className="contact" id="contact">
            <h2 className="heading">
                Contact <span>Me</span>
            </h2>

            {statusMessage && (
                <div className={`contact-alert ${statusMessage.type === 'error' ? 'contact-alert-error' : ''}`}>
                    {statusMessage.text}
                </div>
            )}

            <form onSubmit={handleSubmit}>
                <div className="input-box">
                    <div className="input-field">
                        <input
                            type="text"
                            name="fullName"
                            placeholder="Full Name"
                            value={formData.fullName}
                            onChange={handleChange}
                            required
                        />
                    </div>
                    <div className="input-field">
                        <input
                            type="email"
                            name="email"
                            placeholder="Email"
                            value={formData.email}
                            onChange={handleChange}
                            required
                        />
                    </div>
                </div>

                <div className="input-box">
                    <div className="input-field">
                        <input
                            type="text"
                            name="mobileNumber"
                            placeholder="Mobile Number"
                            value={formData.mobileNumber}
                            onChange={handleChange}
                        />
                    </div>
                    <div className="input-field">
                        <input
                            type="text"
                            name="subject"
                            placeholder="Email Subject"
                            value={formData.subject}
                            onChange={handleChange}
                        />
                    </div>
                </div>

                <div className="textarea-field">
                    <textarea
                        name="message"
                        cols="30"
                        rows="10"
                        placeholder="Your Message"
                        value={formData.message}
                        onChange={handleChange}
                        required
                    ></textarea>
                </div>

                <div className="btn-box btns">
                    <button type="submit" className="btn" disabled={loading}>
                        {loading ? 'Sending...' : 'Submit'}
                    </button>
                </div>
            </form>
        </section>
    );
};

export default Contact;
