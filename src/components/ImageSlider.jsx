import { useState, useEffect } from 'react';

// Stock restaurant images from Pexels
const galleryImages = [
    {
        id: 1,
        url: 'https://images.pexels.com/photos/262978/pexels-photo-262978.jpeg',
        title: 'Fine Dining Experience',
        description: 'Elegant dining room with ambient lighting',
        category: 'interior'
    },
    {
        id: 2,
        url: 'https://images.pexels.com/photos/941861/pexels-photo-941861.jpeg',
        title: 'Chef\'s Special Dish',
        description: 'Our signature truffle risotto',
        category: 'food'
    },
    {
        id: 3,
        url: 'https://images.pexels.com/photos/67468/pexels-photo-67468.jpeg',
        title: 'Wine Collection',
        description: 'Extensive selection of fine wines',
        category: 'drinks'
    },
    {
        id: 4,
        url: 'https://images.pexels.com/photos/1267320/pexels-photo-1267320.jpeg',
        title: 'Dessert Selection',
        description: 'Homemade desserts and pastries',
        category: 'food'
    },
    {
        id: 5,
        url: 'https://images.pexels.com/photos/2253643/pexels-photo-2253643.jpeg',
        title: 'Private Dining Room',
        description: 'Perfect for special occasions',
        category: 'interior'
    },
    {
        id: 6,
        url: 'https://images.pexels.com/photos/3186654/pexels-photo-3186654.jpeg',
        title: 'Cocktail Bar',
        description: 'Expertly crafted cocktails',
        category: 'drinks'
    },
    {
        id: 7,
        url: 'https://images.pexels.com/photos/691114/pexels-photo-691114.jpeg',
        title: 'Outdoor Terrace',
        description: 'Al fresco dining with city views',
        category: 'exterior'
    },
    {
        id: 8,
        url: 'https://images.pexels.com/photos/3679601/pexels-photo-3679601.jpeg',
        title: 'Fresh Ingredients',
        description: 'Locally sourced produce',
        category: 'ingredients'
    },
    {
        id: 9,
        url: 'https://images.pexels.com/photos/1108117/pexels-photo-1108117.jpeg',
        title: 'Sushi Bar',
        description: 'Fresh sushi and sashimi',
        category: 'food'
    },
    {
        id: 10,
        url: 'https://images.pexels.com/photos/1581384/pexels-photo-1581384.jpeg',
        title: 'Modern Kitchen',
        description: 'State-of-the-art culinary space',
        category: 'kitchen'
    },
    {
        id: 11,
        url: 'https://images.pexels.com/photos/3184183/pexels-photo-3184183.jpeg',
        title: 'Wine Tasting',
        description: 'Guided wine tasting sessions',
        category: 'events'
    },
    {
        id: 12,
        url: 'https://images.pexels.com/photos/3184192/pexels-photo-3184192.jpeg',
        title: 'Chef\'s Table',
        description: 'Interactive dining experience',
        category: 'experience'
    }
];

function ImageSlider() {
    const [currentIndex, setCurrentIndex] = useState(0);
    const [isPlaying, setIsPlaying] = useState(true);
    const [selectedCategory, setSelectedCategory] = useState('all');
    const [isFullscreen, setIsFullscreen] = useState(false);

    // Filter images by category
    const filteredImages = selectedCategory === 'all'
        ? galleryImages
        : galleryImages.filter(img => img.category === selectedCategory);

    // Categories for filtering
    const categories = [
        { id: 'all', name: 'All Photos', icon: '📸' },
        { id: 'food', name: 'Food', icon: '🍽️' },
        { id: 'interior', name: 'Interior', icon: '🏠' },
        { id: 'exterior', name: 'Exterior', icon: '🌳' },
        { id: 'drinks', name: 'Drinks', icon: '🍷' },
        { id: 'kitchen', name: 'Kitchen', icon: '👨‍🍳' },
        { id: 'experience', name: 'Experience', icon: '⭐' }
    ];

    // Auto-advance slideshow
    useEffect(() => {
        let interval;
        if (isPlaying && filteredImages.length > 0) {
            interval = setInterval(() => {
                setCurrentIndex((prevIndex) =>
                    prevIndex === filteredImages.length - 1 ? 0 : prevIndex + 1
                );
            }, 4000);
        }
        return () => clearInterval(interval);
    }, [isPlaying, filteredImages.length]);

    // Reset to first image when category changes
    useEffect(() => {
        setCurrentIndex(0);
    }, [selectedCategory]);

    const goToSlide = (index) => {
        setCurrentIndex(index);
        setIsPlaying(false);
        setTimeout(() => setIsPlaying(true), 5000); // Resume autoplay after 5 seconds
    };

    const nextSlide = () => {
        setCurrentIndex((prevIndex) =>
            prevIndex === filteredImages.length - 1 ? 0 : prevIndex + 1
        );
        setIsPlaying(false);
        setTimeout(() => setIsPlaying(true), 5000);
    };

    const prevSlide = () => {
        setCurrentIndex((prevIndex) =>
            prevIndex === 0 ? filteredImages.length - 1 : prevIndex - 1
        );
        setIsPlaying(false);
        setTimeout(() => setIsPlaying(true), 5000);
    };

    const togglePlayPause = () => {
        setIsPlaying(!isPlaying);
    };

    const toggleFullscreen = () => {
        setIsFullscreen(!isFullscreen);
        if (!isFullscreen) {
            document.documentElement.requestFullscreen().catch(console.log);
        } else {
            document.exitFullscreen();
        }
    };

    // Handle keyboard navigation
    useEffect(() => {
        const handleKeyDown = (e) => {
            if (isFullscreen) {
                switch(e.key) {
                    case 'ArrowLeft':
                        prevSlide();
                        break;
                    case 'ArrowRight':
                        nextSlide();
                        break;
                    case ' ':
                        e.preventDefault();
                        togglePlayPause();
                        break;
                    case 'Escape':
                        if (document.fullscreenElement) {
                            document.exitFullscreen();
                            setIsFullscreen(false);
                        }
                        break;
                    default:
                        break;
                }
            }
        };

        document.addEventListener('keydown', handleKeyDown);
        return () => document.removeEventListener('keydown', handleKeyDown);
    }, [isFullscreen]);

    if (filteredImages.length === 0) {
        return (
            <div style={styles.noImages}>
                <p>No images found for this category.</p>
            </div>
        );
    }

    const currentImage = filteredImages[currentIndex];

    return (
        <div style={styles.container}>
            {/* Main Slideshow */}
            <div style={{
                ...styles.slideshowContainer,
                ...(isFullscreen && styles.fullscreen)
            }}>
                <div style={styles.slideWrapper}>
                    {/* Main Image */}
                    <div style={styles.imageContainer}>
                        <img
                            src={currentImage.url}
                            alt={currentImage.title}
                            style={styles.mainImage}
                            onClick={toggleFullscreen}
                        />

                        {/* Image Info Overlay */}
                        <div style={styles.imageInfo}>
                            <h3 style={styles.imageTitle}>{currentImage.title}</h3>
                            <p style={styles.imageDescription}>{currentImage.description}</p>
                            <div style={styles.imageCounter}>
                                {currentIndex + 1} / {filteredImages.length}
                            </div>
                        </div>
                    </div>

                    {/* Navigation Arrows */}
                    <button
                        onClick={prevSlide}
                        style={styles.navButton}
                        className="nav-button left"
                        aria-label="Previous image"
                    >
                        ◀
                    </button>
                    <button
                        onClick={nextSlide}
                        style={styles.navButton}
                        className="nav-button right"
                        aria-label="Next image"
                    >
                        ▶
                    </button>

                    {/* Controls */}
                    <div style={styles.controls}>
                        <button
                            onClick={togglePlayPause}
                            style={styles.controlButton}
                            aria-label={isPlaying ? 'Pause slideshow' : 'Play slideshow'}
                        >
                            {isPlaying ? '⏸️' : '▶️'}
                        </button>
                        <button
                            onClick={toggleFullscreen}
                            style={styles.controlButton}
                            aria-label={isFullscreen ? 'Exit fullscreen' : 'Enter fullscreen'}
                        >
                            {isFullscreen ? '⤓' : '⤢'}
                        </button>
                    </div>
                </div>
            </div>

            {/* Category Filter */}
            <div style={styles.categoryContainer}>
                <div style={styles.categoryScroll}>
                    {categories.map(category => (
                        <button
                            key={category.id}
                            onClick={() => setSelectedCategory(category.id)}
                            style={{
                                ...styles.categoryButton,
                                ...(selectedCategory === category.id && styles.categoryButtonActive)
                            }}
                        >
                            <span style={styles.categoryIcon}>{category.icon}</span>
                            <span style={styles.categoryName}>{category.name}</span>
                        </button>
                    ))}
                </div>
            </div>

            {/* Thumbnail Gallery */}
            <div style={styles.thumbnailContainer}>
                {filteredImages.map((image, index) => (
                    <div
                        key={image.id}
                        onClick={() => goToSlide(index)}
                        style={{
                            ...styles.thumbnail,
                            ...(index === currentIndex && styles.thumbnailActive)
                        }}
                    >
                        <img
                            src={image.url}
                            alt={image.title}
                            style={styles.thumbnailImage}
                            loading="lazy"
                        />
                        <div style={styles.thumbnailOverlay}>
                            <span style={styles.thumbnailNumber}>{index + 1}</span>
                        </div>
                    </div>
                ))}
            </div>

            {/* Image Details */}
            <div style={styles.detailsPanel}>
                <div style={styles.detailItem}>
                    <span style={styles.detailLabel}>Category:</span>
                    <span style={styles.detailValue}>
            {categories.find(c => c.id === currentImage.category)?.name || currentImage.category}
          </span>
                </div>
                <div style={styles.detailItem}>
                    <span style={styles.detailLabel}>Total in Category:</span>
                    <span style={styles.detailValue}>
            {filteredImages.length} images
          </span>
                </div>
                <div style={styles.detailItem}>
                    <span style={styles.detailLabel}>Auto-play:</span>
                    <span style={styles.detailValue}>
            {isPlaying ? 'ON' : 'OFF'}
          </span>
                </div>
            </div>

            {/* Instructions */}
            {!isFullscreen && (
                <div style={styles.instructions}>
                    <p style={styles.instructionText}>
                        <strong>Tip:</strong> Click on images to view fullscreen • Use arrow keys for navigation •
                        Spacebar to pause/play • Click thumbnails to jump to specific images
                    </p>
                </div>
            )}
        </div>
    );
}

const styles = {
    container: {
        maxWidth: '1200px',
        margin: '0 auto',
        padding: '20px',
    },
    slideshowContainer: {
        position: 'relative',
        width: '100%',
        height: '500px',
        borderRadius: '20px',
        overflow: 'hidden',
        boxShadow: '0 20px 60px rgba(0,0,0,0.3)',
        marginBottom: '30px',
        backgroundColor: '#000',
    },
    fullscreen: {
        position: 'fixed',
        top: '0',
        left: '0',
        width: '100vw',
        height: '100vh',
        zIndex: '9999',
        borderRadius: '0',
        margin: '0',
    },
    slideWrapper: {
        position: 'relative',
        width: '100%',
        height: '100%',
    },
    imageContainer: {
        width: '100%',
        height: '100%',
        position: 'relative',
    },
    mainImage: {
        width: '100%',
        height: '100%',
        objectFit: 'cover',
        transition: 'opacity 0.5s ease',
        cursor: 'pointer',
    },
    imageInfo: {
        position: 'absolute',
        bottom: '0',
        left: '0',
        right: '0',
        background: 'linear-gradient(transparent, rgba(0,0,0,0.8))',
        color: 'white',
        padding: '30px',
        paddingTop: '60px',
    },
    imageTitle: {
        fontSize: '2em',
        margin: '0 0 10px 0',
        fontWeight: 'bold',
    },
    imageDescription: {
        fontSize: '1.1em',
        margin: '0',
        opacity: '0.9',
    },
    imageCounter: {
        position: 'absolute',
        top: '20px',
        right: '20px',
        background: 'rgba(0,0,0,0.7)',
        color: 'white',
        padding: '8px 15px',
        borderRadius: '20px',
        fontSize: '0.9em',
    },
    navButton: {
        position: 'absolute',
        top: '50%',
        transform: 'translateY(-50%)',
        background: 'rgba(0,0,0,0.5)',
        color: 'white',
        border: 'none',
        width: '60px',
        height: '60px',
        borderRadius: '50%',
        fontSize: '1.5em',
        cursor: 'pointer',
        transition: 'all 0.3s ease',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        zIndex: '10',
    },
    controls: {
        position: 'absolute',
        bottom: '20px',
        left: '50%',
        transform: 'translateX(-50%)',
        display: 'flex',
        gap: '10px',
        background: 'rgba(0,0,0,0.7)',
        padding: '10px',
        borderRadius: '30px',
    },
    controlButton: {
        background: 'rgba(255,255,255,0.2)',
        color: 'white',
        border: 'none',
        width: '40px',
        height: '40px',
        borderRadius: '50%',
        cursor: 'pointer',
        fontSize: '1.2em',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        transition: 'all 0.3s ease',
    },
    categoryContainer: {
        marginBottom: '30px',
        overflowX: 'auto',
        paddingBottom: '10px',
    },
    categoryScroll: {
        display: 'flex',
        gap: '10px',
        padding: '10px 0',
    },
    categoryButton: {
        display: 'flex',
        alignItems: 'center',
        gap: '8px',
        padding: '12px 20px',
        background: 'white',
        border: '2px solid #e1e1e1',
        borderRadius: '25px',
        cursor: 'pointer',
        transition: 'all 0.3s ease',
        whiteSpace: 'nowrap',
        fontSize: '0.95em',
    },
    categoryButtonActive: {
        background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
        color: 'white',
        borderColor: 'transparent',
    },
    categoryIcon: {
        fontSize: '1.2em',
    },
    categoryName: {
        fontWeight: '500',
    },
    thumbnailContainer: {
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fill, minmax(150px, 1fr))',
        gap: '15px',
        marginBottom: '30px',
    },
    thumbnail: {
        position: 'relative',
        borderRadius: '10px',
        overflow: 'hidden',
        cursor: 'pointer',
        transition: 'all 0.3s ease',
        aspectRatio: '1',
        opacity: '0.7',
    },
    thumbnailActive: {
        opacity: '1',
        transform: 'scale(1.05)',
        boxShadow: '0 10px 30px rgba(102, 126, 234, 0.4)',
    },
    thumbnailImage: {
        width: '100%',
        height: '100%',
        objectFit: 'cover',
        transition: 'transform 0.3s ease',
    },
    thumbnailOverlay: {
        position: 'absolute',
        bottom: '0',
        left: '0',
        right: '0',
        background: 'linear-gradient(transparent, rgba(0,0,0,0.7))',
        padding: '10px',
        display: 'flex',
        justifyContent: 'center',
    },
    thumbnailNumber: {
        color: 'white',
        fontWeight: 'bold',
        fontSize: '0.9em',
    },
    detailsPanel: {
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
        gap: '20px',
        background: '#f8f9fa',
        padding: '25px',
        borderRadius: '15px',
        marginBottom: '30px',
    },
    detailItem: {
        display: 'flex',
        flexDirection: 'column',
        gap: '5px',
    },
    detailLabel: {
        fontSize: '0.9em',
        color: '#666',
        fontWeight: '500',
    },
    detailValue: {
        fontSize: '1.1em',
        color: '#333',
        fontWeight: 'bold',
    },
    instructions: {
        textAlign: 'center',
        padding: '15px',
        background: 'linear-gradient(135deg, rgba(102, 126, 234, 0.1) 0%, rgba(118, 75, 162, 0.1) 100%)',
        borderRadius: '10px',
        marginBottom: '20px',
    },
    instructionText: {
        color: '#555',
        fontSize: '0.9em',
        margin: '0',
    },
    noImages: {
        textAlign: 'center',
        padding: '50px',
        color: '#666',
        fontSize: '1.1em',
    },
};

// Add hover effects via style tag
const styleTag = document.createElement('style');
styleTag.textContent = `
  .nav-button.left {
    left: 20px;
  }
  .nav-button.right {
    right: 20px;
  }
  .nav-button:hover {
    background: rgba(0,0,0,0.8);
    transform: translateY(-50%) scale(1.1);
  }
  .control-button:hover {
    background: rgba(255,255,255,0.3);
    transform: scale(1.1);
  }
  .category-button:hover {
    transform: translateY(-2px);
    box-shadow: 0 5px 15px rgba(0,0,0,0.1);
  }
  .thumbnail:hover {
    opacity: 1;
    transform: translateY(-5px);
  }
  .thumbnail:hover .thumbnail-image {
    transform: scale(1.1);
  }
  
  /* Responsive styles */
  @media (max-width: 768px) {
    .slideshow-container {
      height: 300px;
    }
    .image-title {
      font-size: 1.5em;
    }
    .image-description {
      font-size: 1em;
    }
    .nav-button {
      width: 50px;
      height: 50px;
      font-size: 1.2em;
    }
    .thumbnail-container {
      grid-template-columns: repeat(auto-fill, minmax(100px, 1fr));
    }
    .category-scroll {
      padding-bottom: 15px;
      -webkit-overflow-scrolling: touch;
    }
  }
  
  @media (max-width: 480px) {
    .slideshow-container {
      height: 250px;
    }
    .image-info {
      padding: 15px;
      padding-top: 40px;
    }
    .image-title {
      font-size: 1.2em;
    }
    .category-button {
      padding: 8px 15px;
      font-size: 0.85em;
    }
  }
  
  /* Fullscreen styles */
  :fullscreen .fullscreen {
    border-radius: 0;
  }
  
  /* Loading animation */
  @keyframes fadeIn {
    from { opacity: 0; }
    to { opacity: 1; }
  }
  
  .main-image {
    animation: fadeIn 0.5s ease;
  }
`;

document.head.appendChild(styleTag);

export default ImageSlider;