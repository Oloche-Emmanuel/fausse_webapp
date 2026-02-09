import { useState } from 'react';
import { Link } from 'react-router-dom';
import NewsletterSignup from '../components/NewsletterSignup'; // Add this import

function Home() {
    const [count, setCount] = useState(0);

    return (
        <div className="page">
            <h1>Welcome to Café Fausse! 🍽️</h1>
            <p>Experience fine dining at its best.</p>

            <div style={{ margin: '30px 0' }}>
                <h2>Interactive Counter</h2>
                <p>Count: {count}</p>
                <button onClick={() => setCount(count + 1)}>Increase</button>
                <button onClick={() => setCount(count - 1)}>Decrease</button>
                <button onClick={() => setCount(0)}>Reset</button>
            </div>

            {/* Add Newsletter Section */}
            <div style={{ margin: '50px 0' }}>
                <NewsletterSignup compact={true} showBenefits={false} />
            </div>

            {/* Quick Navigation */}
            <div style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))',
                gap: '25px',
                margin: '50px 0'
            }}>
                <div style={styles.featureCard}>
                    <div style={styles.featureIcon}>📋</div>
                    <h3 style={styles.featureTitle}>Explore Our Menu</h3>
                    <p style={styles.featureText}>
                        Discover our carefully crafted dishes made with locally sourced ingredients.
                    </p>
                    <Link to="/menu" style={styles.featureLink}>
                        View Full Menu →
                    </Link>
                </div>

                <div style={styles.featureCard}>
                    <div style={styles.featureIcon}>🗓️</div>
                    <h3 style={styles.featureTitle}>Make a Reservation</h3>
                    <p style={styles.featureText}>
                        Book your table for an unforgettable dining experience with us.
                    </p>
                    <Link to="/reservations" style={styles.featureLink}>
                        Reserve Now →
                    </Link>
                </div>

                <div style={styles.featureCard}>
                    <div style={styles.featureIcon}>📸</div>
                    <h3 style={styles.featureTitle}>View Gallery</h3>
                    <p style={styles.featureText}>
                        Take a visual journey through our restaurant and culinary creations.
                    </p>
                    <Link to="/gallery" style={styles.featureLink}>
                        Browse Photos →
                    </Link>
                </div>
            </div>

            {/* Full Newsletter Section */}
            <div style={{
                background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
                color: 'white',
                borderRadius: '20px',
                padding: '50px',
                margin: '50px 0',
                textAlign: 'center'
            }}>
                <h2 style={{ fontSize: '2em', marginBottom: '15px' }}>
                    Join Our Culinary Community
                </h2>
                <p style={{ fontSize: '1.1em', marginBottom: '30px', opacity: '0.9' }}>
                    Subscribe to our newsletter for exclusive offers, chef's secrets, and event invites
                </p>
                <NewsletterSignup compact={false} showBenefits={true} />
            </div>

            {/* Restaurant Highlights */}
            <div style={styles.highlights}>
                <h2 style={styles.highlightsTitle}>Why Choose Us?</h2>
                <div style={styles.highlightsGrid}>
                    <div style={styles.highlight}>
                        <div style={styles.highlightIcon}>⭐</div>
                        <h3>Michelin-Star Quality</h3>
                        <p>Exceptional culinary craftsmanship</p>
                    </div>
                    <div style={styles.highlight}>
                        <div style={styles.highlightIcon}>🍷</div>
                        <h3>Extensive Wine List</h3>
                        <p>Curated selection from around the world</p>
                    </div>
                    <div style={styles.highlight}>
                        <div style={styles.highlightIcon}>🌿</div>
                        <h3>Fresh Ingredients</h3>
                        <p>Locally sourced, sustainable produce</p>
                    </div>
                    <div style={styles.highlight}>
                        <div style={styles.highlightIcon}>👨‍🍳</div>
                        <h3>Expert Chefs</h3>
                        <p>Years of international experience</p>
                    </div>
                </div>
            </div>

            {/* Quick Links */}
            <div style={{ display: 'flex', gap: '20px', justifyContent: 'center', marginTop: '40px' }}>
                <Link to="/menu" className="btn">View Menu</Link>
                <Link to="/reservations" className="btn">Make Reservation</Link>
                <Link to="/gallery" className="btn">Photo Gallery</Link>
            </div>
        </div>
    );
}

// Add styles object
const styles = {
    featureCard: {
        background: 'white',
        borderRadius: '15px',
        padding: '30px',
        textAlign: 'center',
        boxShadow: '0 10px 30px rgba(0,0,0,0.1)',
        transition: 'transform 0.3s ease',
        border: '1px solid #eaeaea'
    },
    featureIcon: {
        fontSize: '3em',
        marginBottom: '15px'
    },
    featureTitle: {
        fontSize: '1.3em',
        margin: '0 0 10px 0',
        color: '#333'
    },
    featureText: {
        color: '#666',
        lineHeight: '1.6',
        marginBottom: '20px'
    },
    featureLink: {
        display: 'inline-block',
        color: '#667eea',
        textDecoration: 'none',
        fontWeight: 'bold',
        fontSize: '0.95em',
        transition: 'all 0.3s ease'
    },
    highlights: {
        margin: '50px 0'
    },
    highlightsTitle: {
        textAlign: 'center',
        fontSize: '2em',
        marginBottom: '40px',
        color: '#333'
    },
    highlightsGrid: {
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
        gap: '30px'
    },
    highlight: {
        textAlign: 'center',
        padding: '25px',
        background: '#f8f9fa',
        borderRadius: '15px'
    },
    highlightIcon: {
        fontSize: '2.5em',
        marginBottom: '15px'
    },
    highlight_h3: {
    margin: '0 0 10px 0',
        color: '#333',
        fontSize: '1.1em'
},
highlight_p: {
    color: '#666',
        margin: '0',
        fontSize: '0.9em'
}
};

// Add hover effects
const homeStyles = `
  .feature-card:hover {
    transform: translateY(-10px);
    box-shadow: 0 20px 40px rgba(0,0,0,0.15);
  }
  
  .feature-link:hover {
    color: #764ba2;
    transform: translateX(5px);
  }
  
  .highlight:hover {
    background: linear-gradient(135deg, rgba(102, 126, 234, 0.1) 0%, rgba(118, 75, 162, 0.1) 100%);
    transform: translateY(-5px);
  }
  
  @media (max-width: 768px) {
    .highlights-grid {
      grid-template-columns: repeat(2, 1fr);
      gap: 20px;
    }
  }
  
  @media (max-width: 480px) {
    .highlights-grid {
      grid-template-columns: 1fr;
    }
  }
`;

const styleTag = document.createElement('style');
styleTag.textContent = homeStyles;
document.head.appendChild(styleTag);

export default Home;