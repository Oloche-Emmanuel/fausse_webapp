import { Link } from 'react-router-dom';

function About() {
    return (
        <div className="page">
            <h1>About This Project 📖</h1>
            <p>This is a QUANTICU assignment showing how to create a web app.</p>
            <p>This is a React Router demonstration showing how to create multiple pages with navigation.</p>

            <div style={{ margin: '30px 0' }}>
                <h2>Features Implemented:</h2>
                <ul style={{ lineHeight: '2', marginLeft: '20px' }}>
                    <li>✅ React Router for navigation</li>
                    <li>✅ Active link highlighting</li>
                    <li>✅ 404 page for unknown routes</li>
                    <li>✅ Responsive design</li>
                    <li>✅ Smooth transitions</li>
                    <li>✅ Modern UI with gradients</li>
                </ul>
            </div>

            <div style={{ margin: '30px 0', padding: '20px', background: 'linear-gradient(135deg, #f093fb 0%, #f5576c 100%)', borderRadius: '10px', color: 'white' }}>
                <h2>Technology Stack:</h2>
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '20px', marginTop: '20px' }}>
                    <div>
                        <h3>React</h3>
                        <p>For building UI components</p>
                    </div>
                    <div>
                        <h3>React Router</h3>
                        <p>For client-side routing</p>
                    </div>
                    <div>
                        <h3>CSS3</h3>
                        <p>For modern styling</p>
                    </div>
                </div>
            </div>

            <Link to="/" className="btn">← Back to Home</Link>
        </div>
    );
}

export default About;