import { useState } from 'react';

function NewsletterSignup({ compact = false, showBenefits = true }) {
    const [formData, setFormData] = useState({
        email: '',
        name: '',
        preferences: {
            promotions: true,
            events: true,
            menuUpdates: false,
            specialOffers: true
        }
    });

    const [status, setStatus] = useState({
        submitting: false,
        submitted: false,
        error: null
    });

    const [showPreferences, setShowPreferences] = useState(false);

    const handleChange = (e) => {
        const { name, value, type, checked } = e.target;

        if (name.startsWith('preferences.')) {
            const prefName = name.split('.')[1];
            setFormData(prev => ({
                ...prev,
                preferences: {
                    ...prev.preferences,
                    [prefName]: checked
                }
            }));
        } else {
            setFormData(prev => ({
                ...prev,
                [name]: value
            }));
        }
    };

    const validateEmail = (email) => {
        const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        return re.test(email);
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        if (!formData.email) {
            setStatus({
                submitting: false,
                submitted: false,
                error: 'Please enter your email address'
            });
            return;
        }

        if (!validateEmail(formData.email)) {
            setStatus({
                submitting: false,
                submitted: false,
                error: 'Please enter a valid email address'
            });
            return;
        }

        setStatus({ submitting: true, submitted: false, error: null });

        try {
            // Simulate API call
            await new Promise(resolve => setTimeout(resolve, 1500));

            // In a real app, you would send this to your backend:
            // const response = await fetch('/api/newsletter', {
            //   method: 'POST',
            //   headers: { 'Content-Type': 'application/json' },
            //   body: JSON.stringify(formData)
            // });

            const response = await fetch('http://localhost:5000/api/newsletter/subscribe', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(formData)
            });

            // Simulate successful submission
            setStatus({
                submitting: false,
                submitted: true,
                error: null
            });

            // Reset form after successful submission
            setFormData({
                email: '',
                name: '',
                preferences: {
                    promotions: true,
                    events: true,
                    menuUpdates: false,
                    specialOffers: true
                }
            });

        } catch (error) {
            setStatus({
                submitting: false,
                submitted: false,
                error: 'Something went wrong. Please try again later.'
            });
        }
    };

    const benefits = [
        '🎁 Exclusive member discounts',
        '✨ First access to new menu items',
        '🎉 Invites to special events',
        '🍷 Wine pairing recommendations',
        '👨‍🍳 Chef\'s seasonal recipes',
        '⭐ Priority reservation access'
    ];

    if (status.submitted) {
        return (
            <div style={styles.successContainer}>
                <div style={styles.successIcon}>✅</div>
                <h3 style={styles.successTitle}>You're Subscribed!</h3>
                <p style={styles.successText}>
                    Thank you for joining our newsletter. We've sent a confirmation email to {formData.email}.
                </p>
                <div style={styles.successDetails}>
                    <p style={styles.successDetail}>
                        <strong>What's next?</strong> Check your inbox for:
                    </p>
                    <ul style={styles.successList}>
                        <li>Welcome email with 10% off your first visit</li>
                        <li>Weekly culinary inspiration</li>
                        <li>Exclusive event invitations</li>
                    </ul>
                </div>
                <button
                    onClick={() => setStatus({ submitting: false, submitted: false, error: null })}
                    style={styles.successButton}
                >
                    Subscribe Another Email
                </button>
            </div>
        );
    }

    return (
        <div style={{
            ...styles.container,
            ...(compact && styles.compactContainer)
        }}>
            {/* Header */}
            <div style={styles.header}>
                <h3 style={styles.title}>
                    {compact ? 'Stay Updated!' : 'Join Our Culinary Newsletter'}
                </h3>
                <p style={styles.subtitle}>
                    {compact
                        ? 'Get exclusive offers and updates'
                        : 'Subscribe to receive chef\'s specials, event invites, and culinary inspiration'
                    }
                </p>
            </div>

            {/* Benefits - Only show in non-compact mode */}
            {showBenefits && !compact && (
                <div style={styles.benefitsSection}>
                    <h4 style={styles.benefitsTitle}>As a subscriber, you'll get:</h4>
                    <div style={styles.benefitsGrid}>
                        {benefits.map((benefit, index) => (
                            <div key={index} style={styles.benefitItem}>
                                <span style={styles.benefitIcon}>✓</span>
                                <span style={styles.benefitText}>{benefit}</span>
                            </div>
                        ))}
                    </div>
                </div>
            )}

            {/* Error Message */}
            {status.error && (
                <div style={styles.errorContainer}>
                    <div style={styles.errorIcon}>⚠️</div>
                    <p style={styles.errorText}>{status.error}</p>
                </div>
            )}

            {/* Form */}
            <form onSubmit={handleSubmit} style={styles.form}>
                <div style={styles.inputGroup}>
                    <input
                        type="email"
                        name="email"
                        value={formData.email}
                        onChange={handleChange}
                        placeholder="Your email address"
                        required
                        disabled={status.submitting}
                        style={styles.input}
                    />
                </div>

                {!compact && (
                    <div style={styles.inputGroup}>
                        <input
                            type="text"
                            name="name"
                            value={formData.name}
                            onChange={handleChange}
                            placeholder="Your name (optional)"
                            disabled={status.submitting}
                            style={styles.input}
                        />
                    </div>
                )}

                {/* Preferences Toggle */}
                {!compact && (
                    <div style={styles.preferencesToggle}>
                        <button
                            type="button"
                            onClick={() => setShowPreferences(!showPreferences)}
                            style={styles.preferencesToggleButton}
                        >
              <span style={styles.toggleIcon}>
                {showPreferences ? '▼' : '▶'}
              </span>
                            Customize your preferences
                        </button>
                    </div>
                )}

                {/* Preferences Options */}
                {showPreferences && !compact && (
                    <div style={styles.preferencesContainer}>
                        <h4 style={styles.preferencesTitle}>I'm interested in:</h4>
                        <div style={styles.preferencesGrid}>
                            {Object.entries(formData.preferences).map(([key, value]) => {
                                const labels = {
                                    promotions: 'Promotions & Discounts',
                                    events: 'Event Invitations',
                                    menuUpdates: 'Menu Updates',
                                    specialOffers: 'Special Offers'
                                };
                                return (
                                    <label key={key} style={styles.checkboxLabel}>
                                        <input
                                            type="checkbox"
                                            name={`preferences.${key}`}
                                            checked={value}
                                            onChange={handleChange}
                                            disabled={status.submitting}
                                            style={styles.checkbox}
                                        />
                                        <span style={styles.checkboxText}>{labels[key]}</span>
                                    </label>
                                );
                            })}
                        </div>
                    </div>
                )}

                {/* Submit Button */}
                <button
                    type="submit"
                    disabled={status.submitting}
                    style={{
                        ...styles.submitButton,
                        ...(status.submitting && styles.submitButtonDisabled)
                    }}
                >
                    {status.submitting ? (
                        <>
                            <span style={styles.spinner}></span>
                            Subscribing...
                        </>
                    ) : (
                        'Subscribe Now'
                    )}
                </button>

                {/* Privacy Note */}
                <p style={styles.privacyNote}>
                    We respect your privacy. Unsubscribe anytime. Read our{' '}
                    <a href="/privacy" style={styles.privacyLink}>privacy policy</a>.
                </p>

                {/* Stats */}
                {!compact && (
                    <div style={styles.stats}>
                        <div style={styles.statItem}>
                            <div style={styles.statNumber}>5,000+</div>
                            <div style={styles.statLabel}>Subscribers</div>
                        </div>
                        <div style={styles.statItem}>
                            <div style={styles.statNumber}>Weekly</div>
                            <div style={styles.statLabel}>Updates</div>
                        </div>
                        <div style={styles.statItem}>
                            <div style={styles.statNumber}>99%</div>
                            <div style={styles.statLabel}>Satisfaction</div>
                        </div>
                    </div>
                )}
            </form>

            {/* Compact Mode CTA */}
            {compact && (
                <div style={styles.compactCTA}>
                    <p style={styles.compactCTAText}>
                        Join thousands of food enthusiasts who receive our weekly culinary inspiration!
                    </p>
                </div>
            )}
        </div>
    );
}

const styles = {
    container: {
        background: 'linear-gradient(135deg, rgba(102, 126, 234, 0.1) 0%, rgba(118, 75, 162, 0.1) 100%)',
        borderRadius: '20px',
        padding: '40px',
        margin: '30px 0',
        border: '1px solid rgba(102, 126, 234, 0.2)'
    },
    compactContainer: {
        padding: '25px',
        margin: '20px 0'
    },
    header: {
        textAlign: 'center',
        marginBottom: '30px'
    },
    title: {
        fontSize: '1.8em',
        margin: '0 0 10px 0',
        background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
        WebkitBackgroundClip: 'text',
        WebkitTextFillColor: 'transparent'
    },
    subtitle: {
        fontSize: '1.1em',
        color: '#666',
        margin: '0',
        lineHeight: '1.5'
    },
    benefitsSection: {
        background: 'white',
        borderRadius: '15px',
        padding: '25px',
        marginBottom: '25px',
        boxShadow: '0 5px 15px rgba(0,0,0,0.05)'
    },
    benefitsTitle: {
        fontSize: '1.1em',
        margin: '0 0 15px 0',
        color: '#333',
        textAlign: 'center'
    },
    benefitsGrid: {
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))',
        gap: '12px'
    },
    benefitItem: {
        display: 'flex',
        alignItems: 'center',
        gap: '10px'
    },
    benefitIcon: {
        color: '#28a745',
        fontWeight: 'bold'
    },
    benefitText: {
        color: '#555',
        fontSize: '0.95em'
    },
    errorContainer: {
        display: 'flex',
        alignItems: 'center',
        gap: '10px',
        background: '#ffeaea',
        padding: '15px',
        borderRadius: '10px',
        marginBottom: '20px',
        border: '1px solid #ffcccc'
    },
    errorIcon: {
        fontSize: '1.2em'
    },
    errorText: {
        color: '#d63031',
        margin: '0',
        fontSize: '0.95em'
    },
    form: {
        maxWidth: '500px',
        margin: '0 auto'
    },
    inputGroup: {
        marginBottom: '15px'
    },
    input: {
        width: '100%',
        padding: '15px 20px',
        border: '2px solid #e1e1e1',
        borderRadius: '12px',
        fontSize: '1em',
        transition: 'all 0.3s ease',
        backgroundColor: 'white'
    },
    preferencesToggle: {
        marginBottom: '15px',
        textAlign: 'center'
    },
    preferencesToggleButton: {
        background: 'transparent',
        border: 'none',
        color: '#667eea',
        cursor: 'pointer',
        fontSize: '0.9em',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        gap: '8px',
        margin: '0 auto'
    },
    toggleIcon: {
        fontSize: '0.8em'
    },
    preferencesContainer: {
        background: 'white',
        borderRadius: '15px',
        padding: '20px',
        marginBottom: '20px',
        boxShadow: '0 5px 15px rgba(0,0,0,0.05)'
    },
    preferencesTitle: {
        fontSize: '1em',
        margin: '0 0 15px 0',
        color: '#333'
    },
    preferencesGrid: {
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
        gap: '12px'
    },
    checkboxLabel: {
        display: 'flex',
        alignItems: 'center',
        gap: '10px',
        cursor: 'pointer',
        fontSize: '0.95em'
    },
    checkbox: {
        width: '18px',
        height: '18px',
        cursor: 'pointer'
    },
    checkboxText: {
        color: '#555'
    },
    submitButton: {
        width: '100%',
        padding: '16px',
        background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
        color: 'white',
        border: 'none',
        borderRadius: '12px',
        fontSize: '1.1em',
        fontWeight: 'bold',
        cursor: 'pointer',
        transition: 'all 0.3s ease',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        gap: '10px'
    },
    submitButtonDisabled: {
        opacity: '0.7',
        cursor: 'not-allowed'
    },
    spinner: {
        width: '20px',
        height: '20px',
        border: '3px solid rgba(255,255,255,0.3)',
        borderTop: '3px solid white',
        borderRadius: '50%',
        animation: 'spin 1s linear infinite'
    },
    privacyNote: {
        fontSize: '0.85em',
        color: '#666',
        textAlign: 'center',
        margin: '15px 0 0 0',
        lineHeight: '1.5'
    },
    privacyLink: {
        color: '#667eea',
        textDecoration: 'none',
        fontWeight: '500'
    },
    stats: {
        display: 'flex',
        justifyContent: 'center',
        gap: '30px',
        marginTop: '25px',
        flexWrap: 'wrap'
    },
    statItem: {
        textAlign: 'center'
    },
    statNumber: {
        fontSize: '1.5em',
        fontWeight: 'bold',
        color: '#667eea',
        marginBottom: '5px'
    },
    statLabel: {
        fontSize: '0.85em',
        color: '#666'
    },
    successContainer: {
        background: 'white',
        borderRadius: '20px',
        padding: '40px',
        textAlign: 'center',
        boxShadow: '0 10px 40px rgba(0,0,0,0.1)',
        border: '2px solid #28a745'
    },
    successIcon: {
        fontSize: '4em',
        marginBottom: '20px'
    },
    successTitle: {
        fontSize: '1.8em',
        color: '#28a745',
        margin: '0 0 15px 0'
    },
    successText: {
        fontSize: '1.1em',
        color: '#555',
        marginBottom: '25px',
        lineHeight: '1.6'
    },
    successDetails: {
        background: '#f8f9fa',
        borderRadius: '15px',
        padding: '20px',
        marginBottom: '25px',
        textAlign: 'left'
    },
    successDetail: {
        margin: '0 0 15px 0',
        color: '#333'
    },
    successList: {
        listStyle: 'none',
        padding: '0',
        margin: '0'
    },
    successList_li: {
    padding: '8px 0',
        color: '#555',
        display: 'flex',
        alignItems: 'center',
        gap: '10px'
},
successList_li_before: {
    content: '✓',
    color: '#28a745',
        fontWeight: 'bold'
},
successButton: {
    background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
        color: 'white',
        border: 'none',
        padding: '12px 30px',
        borderRadius: '10px',
        cursor: 'pointer',
        fontWeight: 'bold',
        fontSize: '1em'
},
compactCTA: {
    marginTop: '20px',
        textAlign: 'center'
},
compactCTAText: {
    fontSize: '0.9em',
        color: '#666',
        margin: '0',
        lineHeight: '1.5'
}
};

// Add spinner animation
const styleSheet = document.styleSheets[0];
styleSheet.insertRule(`
  @keyframes spin {
    0% { transform: rotate(0deg); }
    100% { transform: rotate(360deg); }
  }
`, styleSheet.cssRules.length);

export default NewsletterSignup;