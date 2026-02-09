import { useState } from 'react';
import { Link } from 'react-router-dom';
import ImageSlider from '../components/ImageSlider';

function Gallery() {
    const [viewMode, setViewMode] = useState('slideshow'); // 'slideshow' or 'grid'

    // Additional gallery sections
    const gallerySections = [
        {
            id: 'food',
            title: 'Culinary Masterpieces',
            description: 'Explore our award-winning dishes',
            icon: '🍽️',
            count: 5
        },
        {
            id: 'ambiance',
            title: 'Restaurant Ambiance',
            description: 'Experience our elegant atmosphere',
            icon: '✨',
            count: 4
        },
        {
            id: 'events',
            title: 'Special Events',
            description: 'Private dining and celebrations',
            icon: '🎉',
            count: 3
        },
        {
            id: 'team',
            title: 'Our Team',
            description: 'Meet our talented chefs and staff',
            icon: '👨‍🍳',
            count: 2
        }
    ];

    return (
        <div className="page">
            {/* Hero Section */}
            <div style={styles.hero}>
                <h1 style={styles.heroTitle}>Photo Gallery 📷</h1>
                <p style={styles.heroSubtitle}>
                    A visual journey through our culinary world
                </p>
                <div style={styles.heroStats}>
                    <div style={styles.stat}>
                        <span style={styles.statNumber}>50+</span>
                        <span style={styles.statLabel}>Professional Photos</span>
                    </div>
                    <div style={styles.stat}>
                        <span style={styles.statNumber}>12</span>
                        <span style={styles.statLabel}>Categories</span>
                    </div>
                    <div style={styles.stat}>
                        <span style={styles.statNumber}>4K</span>
                        <span style={styles.statLabel}>High Resolution</span>
                    </div>
                </div>
            </div>

            {/* View Mode Toggle */}
            <div style={styles.viewToggle}>
                <div style={styles.toggleButtons}>
                    <button
                        onClick={() => setViewMode('slideshow')}
                        style={{
                            ...styles.toggleButton,
                            ...(viewMode === 'slideshow' && styles.toggleButtonActive)
                        }}
                    >
                        🎬 Slideshow View
                    </button>
                    <button
                        onClick={() => setViewMode('grid')}
                        style={{
                            ...styles.toggleButton,
                            ...(viewMode === 'grid' && styles.toggleButtonActive)
                        }}
                    >
                        🏞️ Grid View
                    </button>
                </div>
                <p style={styles.toggleHint}>
                    {viewMode === 'slideshow'
                        ? 'Sit back and enjoy the slideshow'
                        : 'Browse through all photos at once'}
                </p>
            </div>

            {/* Main Gallery Content */}
            <div style={styles.galleryContent}>
                {viewMode === 'slideshow' ? (
                    <div style={styles.slideshowSection}>
                        <ImageSlider />
                    </div>
                ) : (
                    <div style={styles.gridSection}>
                        {/* Grid View */}
                        <div style={styles.gridContainer}>
                            {gallerySections.map(section => (
                                <div key={section.id} style={styles.gridCard}>
                                    <div style={styles.gridCardHeader}>
                                        <span style={styles.gridCardIcon}>{section.icon}</span>
                                        <h3 style={styles.gridCardTitle}>{section.title}</h3>
                                    </div>
                                    <p style={styles.gridCardDescription}>{section.description}</p>
                                    <div style={styles.gridCardFooter}>
                                        <span style={styles.gridCardCount}>{section.count} albums</span>
                                        <button
                                            onClick={() => {
                                                setViewMode('slideshow');
                                                // In a real app, you would filter by section
                                            }}
                                            style={styles.gridCardButton}
                                        >
                                            View Photos →
                                        </button>
                                    </div>
                                </div>
                            ))}
                        </div>

                        {/* Photo Grid */}
                        <div style={styles.photoGrid}>
                            {Array.from({ length: 12 }).map((_, index) => {
                                const image = ImageSlider.galleryImages?.[index] || {
                                    url: `https://images.pexels.com/photos/26${index}978/pexels-photo-26${index}978.jpeg`,
                                    title: `Gallery Image ${index + 1}`
                                };
                                return (
                                    <div key={index} style={styles.photoCard}>
                                        <img
                                            src={image.url}
                                            alt={image.title}
                                            style={styles.photoImage}
                                            loading="lazy"
                                        />
                                        <div style={styles.photoOverlay}>
                                            <h4 style={styles.photoTitle}>{image.title}</h4>
                                            <button
                                                onClick={() => {
                                                    setViewMode('slideshow');
                                                    // In a real app, you would set the current index
                                                }}
                                                style={styles.photoButton}
                                            >
                                                View Details
                                            </button>
                                        </div>
                                    </div>
                                );
                            })}
                        </div>
                    </div>
                )}

                {/* Gallery Sections */}
                <div style={styles.sections}>
                    <h2 style={styles.sectionsTitle}>Explore Our Gallery</h2>
                    <div style={styles.sectionsGrid}>
                        {gallerySections.map(section => (
                            <div key={section.id} style={styles.sectionCard}>
                                <div style={styles.sectionIcon}>{section.icon}</div>
                                <h3 style={styles.sectionCardTitle}>{section.title}</h3>
                                <p style={styles.sectionCardDescription}>{section.description}</p>
                                <div style={styles.sectionBadge}>
                                    {section.count} albums
                                </div>
                            </div>
                        ))}
                    </div>
                </div>

                {/* Instagram Feed Preview */}
                <div style={styles.instagramSection}>
                    <div style={styles.instagramHeader}>
                        <h2 style={styles.instagramTitle}>
                            📱 Follow Us on Instagram
                        </h2>
                        <a
                            href="https://instagram.com"
                            target="_blank"
                            rel="noopener noreferrer"
                            style={styles.instagramButton}
                        >
                            @EpicureanElegance →
                        </a>
                    </div>
                    <div style={styles.instagramGrid}>
                        {[1, 2, 3, 4, 5, 6].map(item => (
                            <div key={item} style={styles.instagramItem}>
                                <div style={styles.instagramImage}>
                                    <div style={styles.instagramPlaceholder}>
                                        📸
                                    </div>
                                </div>
                                <div style={styles.instagramLikes}>
                                    <span>❤️ 1.2k</span>
                                    <span>💬 45</span>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>

                {/* Photo Tips */}
                <div style={styles.tipsSection}>
                    <h2 style={styles.tipsTitle}>📸 Photography Tips</h2>
                    <div style={styles.tipsGrid}>
                        <div style={styles.tipCard}>
                            <h3>Best Lighting</h3>
                            <p>Visit during golden hour (5-7 PM) for perfect natural lighting on our terrace.</p>
                        </div>
                        <div style={styles.tipCard}>
                            <h3>Popular Spots</h3>
                            <p>Don't miss the wine wall and chef's table for iconic restaurant photos.</p>
                        </div>
                        <div style={styles.tipCard}>
                            <h3>Food Photography</h3>
                            <p>Our signature dishes are specially plated for beautiful photographs.</p>
                        </div>
                        <div style={styles.tipCard}>
                            <h3>Tag Us</h3>
                            <p>Share your photos with #EpicureanElegance for a chance to be featured!</p>
                        </div>
                    </div>
                </div>
            </div>

            {/* Call to Action */}
            <div style={styles.ctaSection}>
                <h2 style={styles.ctaTitle}>Ready to Experience It Yourself?</h2>
                <p style={styles.ctaText}>
                    Book a table and see our restaurant through your own lens
                </p>
                <div style={styles.ctaButtons}>
                    <Link to="/reservations" style={styles.ctaButton}>
                        🗓️ Make a Reservation
                    </Link>
                    <Link to="/menu" style={{...styles.ctaButton, background: '#6c757d'}}>
                        📋 View Menu
                    </Link>
                </div>
            </div>

            {/* Navigation */}
            <div style={styles.navigation}>
                <Link to="/" className="btn" style={styles.navButton}>
                    ← Back to Home
                </Link>
                <button
                    onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
                    className="btn"
                    style={{...styles.navButton, background: '#6c757d'}}
                >
                    ↑ Back to Top
                </button>
            </div>
        </div>
    );
}

const styles = {
    hero: {
        textAlign: 'center',
        marginBottom: '40px',
        padding: '40px',
        background: 'linear-gradient(135deg, rgba(102, 126, 234, 0.1) 0%, rgba(118, 75, 162, 0.1) 100%)',
        borderRadius: '20px'
    },
    heroTitle: {
        fontSize: '3em',
        marginBottom: '10px',
        background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
        WebkitBackgroundClip: 'text',
        WebkitTextFillColor: 'transparent'
    },
    heroSubtitle: {
        fontSize: '1.2em',
        color: '#666',
        maxWidth: '600px',
        margin: '0 auto 30px'
    },
    heroStats: {
        display: 'flex',
        justifyContent: 'center',
        gap: '40px',
        flexWrap: 'wrap'
    },
    stat: {
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center'
    },
    statNumber: {
        fontSize: '2em',
        fontWeight: 'bold',
        color: '#667eea',
        marginBottom: '5px'
    },
    statLabel: {
        fontSize: '0.9em',
        color: '#666'
    },
    viewToggle: {
        background: '#fff',
        borderRadius: '15px',
        padding: '25px',
        marginBottom: '30px',
        boxShadow: '0 5px 15px rgba(0,0,0,0.05)',
        textAlign: 'center'
    },
    toggleButtons: {
        display: 'flex',
        justifyContent: 'center',
        gap: '15px',
        marginBottom: '15px',
        flexWrap: 'wrap'
    },
    toggleButton: {
        padding: '12px 25px',
        background: '#f8f9fa',
        border: '2px solid #e1e1e1',
        borderRadius: '25px',
        cursor: 'pointer',
        fontSize: '1em',
        transition: 'all 0.3s ease',
        display: 'flex',
        alignItems: 'center',
        gap: '10px'
    },
    toggleButtonActive: {
        background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
        color: 'white',
        borderColor: 'transparent'
    },
    toggleHint: {
        color: '#666',
        fontSize: '0.9em',
        margin: '0'
    },
    galleryContent: {
        marginBottom: '40px'
    },
    slideshowSection: {
        marginBottom: '40px'
    },
    gridSection: {
        marginBottom: '40px'
    },
    gridContainer: {
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))',
        gap: '25px',
        marginBottom: '40px'
    },
    gridCard: {
        background: '#fff',
        borderRadius: '15px',
        padding: '25px',
        boxShadow: '0 5px 15px rgba(0,0,0,0.05)',
        border: '1px solid #eaeaea',
        transition: 'all 0.3s ease'
    },
    gridCardHeader: {
        display: 'flex',
        alignItems: 'center',
        gap: '15px',
        marginBottom: '15px'
    },
    gridCardIcon: {
        fontSize: '2em'
    },
    gridCardTitle: {
        fontSize: '1.2em',
        margin: '0',
        color: '#333'
    },
    gridCardDescription: {
        color: '#666',
        marginBottom: '20px',
        lineHeight: '1.6'
    },
    gridCardFooter: {
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center'
    },
    gridCardCount: {
        fontSize: '0.9em',
        color: '#667eea',
        fontWeight: '500'
    },
    gridCardButton: {
        background: 'transparent',
        color: '#667eea',
        border: 'none',
        cursor: 'pointer',
        fontWeight: '500',
        fontSize: '0.9em',
        transition: 'all 0.3s ease'
    },
    photoGrid: {
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fill, minmax(250px, 1fr))',
        gap: '20px',
        marginBottom: '40px'
    },
    photoCard: {
        position: 'relative',
        borderRadius: '15px',
        overflow: 'hidden',
        aspectRatio: '1',
        cursor: 'pointer'
    },
    photoImage: {
        width: '100%',
        height: '100%',
        objectFit: 'cover',
        transition: 'transform 0.3s ease'
    },
    photoOverlay: {
        position: 'absolute',
        bottom: '0',
        left: '0',
        right: '0',
        background: 'linear-gradient(transparent, rgba(0,0,0,0.8))',
        color: 'white',
        padding: '20px',
        transform: 'translateY(100%)',
        transition: 'transform 0.3s ease'
    },
    photoTitle: {
        margin: '0 0 10px 0',
        fontSize: '1.1em'
    },
    photoButton: {
        background: 'white',
        color: '#333',
        border: 'none',
        padding: '8px 15px',
        borderRadius: '20px',
        cursor: 'pointer',
        fontSize: '0.9em',
        fontWeight: '500'
    },
    sections: {
        marginBottom: '50px'
    },
    sectionsTitle: {
        textAlign: 'center',
        fontSize: '2em',
        marginBottom: '30px',
        color: '#333'
    },
    sectionsGrid: {
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
        gap: '25px'
    },
    sectionCard: {
        background: '#fff',
        borderRadius: '15px',
        padding: '25px',
        textAlign: 'center',
        boxShadow: '0 5px 15px rgba(0,0,0,0.05)',
        border: '1px solid #eaeaea',
        transition: 'all 0.3s ease'
    },
    sectionIcon: {
        fontSize: '2.5em',
        marginBottom: '15px'
    },
    sectionCardTitle: {
        fontSize: '1.2em',
        margin: '0 0 10px 0',
        color: '#333'
    },
    sectionCardDescription: {
        color: '#666',
        fontSize: '0.9em',
        marginBottom: '15px',
        lineHeight: '1.5'
    },
    sectionBadge: {
        display: 'inline-block',
        background: 'linear-gradient(135deg, rgba(102, 126, 234, 0.1) 0%, rgba(118, 75, 162, 0.1) 100%)',
        color: '#667eea',
        padding: '5px 15px',
        borderRadius: '15px',
        fontSize: '0.85em',
        fontWeight: '500'
    },
    instagramSection: {
        background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
        color: 'white',
        borderRadius: '20px',
        padding: '40px',
        marginBottom: '40px'
    },
    instagramHeader: {
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: '30px',
        flexWrap: 'wrap',
        gap: '20px'
    },
    instagramTitle: {
        fontSize: '1.8em',
        margin: '0'
    },
    instagramButton: {
        background: 'white',
        color: '#667eea',
        padding: '12px 25px',
        borderRadius: '25px',
        textDecoration: 'none',
        fontWeight: 'bold',
        transition: 'all 0.3s ease'
    },
    instagramGrid: {
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fill, minmax(150px, 1fr))',
        gap: '15px'
    },
    instagramItem: {
        background: 'rgba(255,255,255,0.1)',
        borderRadius: '10px',
        overflow: 'hidden'
    },
    instagramImage: {
        aspectRatio: '1',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center'
    },
    instagramPlaceholder: {
        fontSize: '2em',
        opacity: '0.7'
    },
    instagramLikes: {
        display: 'flex',
        justifyContent: 'space-around',
        padding: '10px',
        fontSize: '0.9em',
        opacity: '0.9'
    },
    tipsSection: {
        marginBottom: '40px'
    },
    tipsTitle: {
        textAlign: 'center',
        fontSize: '2em',
        marginBottom: '30px',
        color: '#333'
    },
    tipsGrid: {
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))',
        gap: '25px'
    },

    tipCard: {
        background: '#fff',
        borderRadius: '15px',
        padding: '25px',
        boxShadow: '0 5px 15px rgba(0,0,0,0.05)',
        border: '1px solid #eaeaea'
    },
    tipCard_h3: {
    color: '#333',
        marginBottom: '10px',
        fontSize: '1.1em'
},
tipCard_p: {
    color: '#666',
        lineHeight: '1.6',
        margin: '0'
},
ctaSection: {
    textAlign: 'center',
        background: '#f8f9fa',
        borderRadius: '20px',
        padding: '50px',
        marginBottom: '40px'
},
ctaTitle: {
    fontSize: '2.2em',
        marginBottom: '15px',
        color: '#333'
},
ctaText: {
    fontSize: '1.1em',
        color: '#666',
        marginBottom: '30px',
        maxWidth: '600px',
        marginLeft: 'auto',
        marginRight: 'auto'
},
ctaButtons: {
    display: 'flex',
        justifyContent: 'center',
        gap: '20px',
        flexWrap: 'wrap'
},
ctaButton: {
    background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
        color: 'white',
        padding: '15px 35px',
        borderRadius: '10px',
        textDecoration: 'none',
        fontWeight: 'bold',
        fontSize: '1.1em',
        transition: 'all 0.3s ease',
        display: 'inline-block'
},
navigation: {
    display: 'flex',
        justifyContent: 'center',
        gap: '20px'
},
navButton: {
    textDecoration: 'none'
}
};

// Add hover effects for photo cards
const photoHoverStyles = `
  .photo-card:hover .photo-overlay {
    transform: translateY(0);
  }
  .photo-card:hover .photo-image {
    transform: scale(1.1);
  }
  .section-card:hover {
    transform: translateY(-5px);
    box-shadow: 0 15px 30px rgba(0,0,0,0.1);
  }
  .instagram-button:hover {
    transform: translateY(-2px);
    box-shadow: 0 10px 20px rgba(0,0,0,0.2);
  }
  .cta-button:hover {
    transform: translateY(-2px);
    box-shadow: 0 10px 20px rgba(0,0,0,0.2);
  }
  
  @media (max-width: 768px) {
    .hero-title {
      font-size: 2em;
    }
    .hero-stats {
      gap: 20px;
    }
    .stat-number {
      font-size: 1.5em;
    }
    .instagram-header {
      flex-direction: column;
      text-align: center;
    }
    .cta-buttons {
      flex-direction: column;
      align-items: center;
    }
    .cta-button {
      width: 100%;
      max-width: 300px;
    }
  }
`;

const styleTag2 = document.createElement('style');
styleTag2.textContent = photoHoverStyles;
document.head.appendChild(styleTag2);

export default Gallery;