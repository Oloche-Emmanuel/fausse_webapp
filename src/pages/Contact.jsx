import { useState } from 'react';
import { Link } from 'react-router-dom';

function Contact() {
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        message: ''
    });

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData(prev => ({
            ...prev,
            [name]: value
        }));
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        alert(`Thank you for your message, ${formData.name}! We'll contact you at ${formData.email}.`);
        setFormData({ name: '', email: '', message: '' });
    };

    return (
        <div className="page">
            <h1>Contact Us 📧</h1>
            <p>We'd love to hear from you! Send us a message and we'll respond as soon as possible.</p>

            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '40px', margin: '40px 0' }}>
                <div>
                    <h2>Contact Form</h2>
                    <form onSubmit={handleSubmit}>
                        <div className="form-group">
                            <label htmlFor="name">Name:</label>
                            <input
                                type="text"
                                id="name"
                                name="name"
                                value={formData.name}
                                onChange={handleChange}
                                required
                                placeholder="Your name"
                            />
                        </div>

                        <div className="form-group">
                            <label htmlFor="email">Email:</label>
                            <input
                                type="email"
                                id="email"
                                name="email"
                                value={formData.email}
                                onChange={handleChange}
                                required
                                placeholder="Your email"
                            />
                        </div>

                        <div className="form-group">
                            <label htmlFor="message">Message:</label>
                            <textarea
                                id="message"
                                name="message"
                                value={formData.message}
                                onChange={handleChange}
                                required
                                rows="5"
                                placeholder="Your message here..."
                            />
                        </div>

                        <button type="submit">Send Message</button>
                    </form>
                </div>

                <div>
                    <h2>Contact Information</h2>
                    <div style={{ background: '#f5f5f5', padding: '20px', borderRadius: '10px' }}>
                        <h3>📞 Phone</h3>
                        <p>+1 (555) 123-4567</p>

                        <h3>📍 Address</h3>
                        <p>123 React Street<br />JavaScript City, JS 12345</p>

                        <h3>🕒 Hours</h3>
                        <p>Monday - Friday: 9am - 6pm<br />Saturday: 10am - 4pm</p>
                    </div>
                </div>
            </div>

            <div style={{ display: 'flex', gap: '20px', marginTop: '40px' }}>
                <Link to="/" className="btn">← Back to Home</Link>
                <Link to="/about" className="btn">Learn More About Us →</Link>
            </div>
        </div>
    );
}

export default Contact;