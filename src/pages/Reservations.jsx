import { useState } from 'react';
import { Link } from 'react-router-dom';
import ReservationForm from '../components/ReservationForm';

function Reservations() {
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [reservationConfirmed, setReservationConfirmed] = useState(false);
    const [confirmedReservation, setConfirmedReservation] = useState(null);

    const handleReservationSubmit = (reservationData) => {
        setIsSubmitting(true);

        // Simulate API call
        setTimeout(() => {
            const confirmationNumber = `RES-${Math.random().toString(36).substr(2, 9).toUpperCase()}`;
            const updatedReservation = {
                ...reservationData,
                confirmationNumber,
                status: 'confirmed',
                confirmedAt: new Date().toISOString()
            };

            setConfirmedReservation(updatedReservation);
            setReservationConfirmed(true);
            setIsSubmitting(false);

            // In a real app, you would send this to your backend
            console.log('Reservation submitted:', updatedReservation);
        }, 2000);
    };

    const handleNewReservation = () => {
        setReservationConfirmed(false);
        setConfirmedReservation(null);
    };

    // Restaurant information
    const restaurantInfo = {
        name: "Epicurean Elegance",
        phone: "(555) 123-4567",
        email: "reservations@epicureanelegance.com",
        address: "123 Gourmet Street, Culinary City, CC 12345",
        hours: {
            monday_thursday: "5:00 PM - 10:00 PM",
            friday_saturday: "5:00 PM - 11:00 PM",
            sunday: "4:00 PM - 9:00 PM"
        },
        policies: [
            "48-hour cancellation policy",
            "15-minute grace period for late arrivals",
            "Dress code: Smart casual",
            "Valet parking available"
        ]
    };

    // Available time slots
    const popularTimes = [
        { time: '18:00', label: '6:00 PM', availability: 'Limited' },
        { time: '19:00', label: '7:00 PM', availability: 'Busy' },
        { time: '20:00', label: '8:00 PM', availability: 'Available' },
        { time: '21:00', label: '9:00 PM', availability: 'Available' }
    ];

    return (
        <div className="page">
            {/* Hero Section */}
            <div style={styles.hero}>
                <h1 style={styles.heroTitle}>Table Reservations 🍽️</h1>
                <p style={styles.heroSubtitle}>
                    Book your table for an unforgettable dining experience
                </p>
            </div>

            {/* Main Content */}
            <div style={styles.content}>
                {/* Confirmation Message */}
                {reservationConfirmed && confirmedReservation && (
                    <div style={styles.confirmationCard}>
                        <div style={styles.confirmationIcon}>✅</div>
                        <h2 style={styles.confirmationTitle}>Reservation Confirmed!</h2>
                        <p style={styles.confirmationText}>
                            Thank you for your reservation. We've sent a confirmation email to{' '}
                            <strong>{confirmedReservation.email}</strong>
                        </p>

                        <div style={styles.reservationDetails}>
                            <div style={styles.detailCard}>
                                <h3>Reservation Details</h3>
                                <div style={styles.detailGrid}>
                                    <div>
                                        <strong>Confirmation #:</strong>
                                        <p style={styles.confirmationNumber}>
                                            {confirmedReservation.confirmationNumber}
                                        </p>
                                    </div>
                                    <div>
                                        <strong>Name:</strong>
                                        <p>{confirmedReservation.name}</p>
                                    </div>
                                    <div>
                                        <strong>Date & Time:</strong>
                                        <p>
                                            {new Date(confirmedReservation.date).toLocaleDateString('en-US', {
                                                weekday: 'long',
                                                year: 'numeric',
                                                month: 'long',
                                                day: 'numeric'
                                            })} at {confirmedReservation.time}
                                        </p>
                                    </div>
                                    <div>
                                        <strong>Guests:</strong>
                                        <p>{confirmedReservation.guests} people</p>
                                    </div>
                                    {confirmedReservation.occasion !== 'none' && (
                                        <div>
                                            <strong>Occasion:</strong>
                                            <p style={styles.occasion}>
                                                {confirmedReservation.occasion.charAt(0).toUpperCase() +
                                                    confirmedReservation.occasion.slice(1)}
                                            </p>
                                        </div>
                                    )}
                                </div>
                            </div>

                            <div style={styles.instructionsCard}>
                                <h3>What's Next?</h3>
                                <ul style={styles.instructionsList}>
                                    <li>📧 Check your email for confirmation</li>
                                    <li>📱 Save your confirmation number</li>
                                    <li>⏰ Arrive 10 minutes before your reservation</li>
                                    <li>📞 Call us for any changes (48-hour notice required)</li>
                                </ul>

                                <button
                                    onClick={handleNewReservation}
                                    style={styles.newReservationButton}
                                >
                                    Make Another Reservation
                                </button>
                            </div>
                        </div>
                    </div>
                )}

                {/* Reservation Form */}
                {!reservationConfirmed && (
                    <>
                        <div style={styles.formContainer}>
                            <ReservationForm
                                onSubmit={handleReservationSubmit}
                                isSubmitting={isSubmitting}
                            />
                        </div>

                        {/* Restaurant Information Sidebar */}
                        <div style={styles.infoSidebar}>
                            {/* Restaurant Info */}
                            <div style={styles.infoCard}>
                                <h3 style={styles.infoTitle}>📍 Restaurant Info</h3>
                                <div style={styles.infoContent}>
                                    <p><strong>Address:</strong><br />{restaurantInfo.address}</p>
                                    <p><strong>Phone:</strong><br />{restaurantInfo.phone}</p>
                                    <p><strong>Email:</strong><br />{restaurantInfo.email}</p>
                                </div>
                            </div>

                            {/* Hours */}
                            <div style={styles.infoCard}>
                                <h3 style={styles.infoTitle}>🕒 Operating Hours</h3>
                                <div style={styles.hoursGrid}>
                                    <div>
                                        <strong>Mon - Thu:</strong>
                                        <p>{restaurantInfo.hours.monday_thursday}</p>
                                    </div>
                                    <div>
                                        <strong>Fri - Sat:</strong>
                                        <p>{restaurantInfo.hours.friday_saturday}</p>
                                    </div>
                                    <div>
                                        <strong>Sunday:</strong>
                                        <p>{restaurantInfo.hours.sunday}</p>
                                    </div>
                                </div>
                            </div>

                            {/* Popular Times */}
                            <div style={styles.infoCard}>
                                <h3 style={styles.infoTitle}>📊 Popular Times</h3>
                                <div style={styles.timesGrid}>
                                    {popularTimes.map((slot, index) => (
                                        <div key={index} style={styles.timeSlot}>
                                            <span>{slot.label}</span>
                                            <span style={{
                                                ...styles.availability,
                                                ...(slot.availability === 'Limited' && styles.availabilityLimited),
                                                ...(slot.availability === 'Busy' && styles.availabilityBusy),
                                                ...(slot.availability === 'Available' && styles.availabilityAvailable)
                                            }}>
                        {slot.availability}
                      </span>
                                        </div>
                                    ))}
                                </div>
                                <p style={styles.timesNote}>
                                    Times shown are for tonight. Book early for best availability.
                                </p>
                            </div>

                            {/* Policies */}
                            <div style={styles.infoCard}>
                                <h3 style={styles.infoTitle}>📋 Policies</h3>
                                <ul style={styles.policiesList}>
                                    {restaurantInfo.policies.map((policy, index) => (
                                        <li key={index} style={styles.policyItem}>{policy}</li>
                                    ))}
                                </ul>
                            </div>

                            {/* Call to Action */}
                            <div style={{
                                ...styles.infoCard,
                                background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
                                color: 'white'
                            }}>
                                <h3 style={{ ...styles.infoTitle, color: 'white' }}>Need Help?</h3>
                                <p style={{ marginBottom: '15px', opacity: '0.9' }}>
                                    For large parties (8+), special events, or urgent inquiries:
                                </p>
                                <a
                                    href={`tel:${restaurantInfo.phone.replace(/\D/g, '')}`}
                                    style={styles.phoneButton}
                                >
                                    📞 Call Now: {restaurantInfo.phone}
                                </a>
                            </div>
                        </div>
                    </>
                )}

                {/* FAQ Section */}
                {!reservationConfirmed && (
                    <div style={styles.faqSection}>
                        <h2 style={styles.faqTitle}>Frequently Asked Questions</h2>
                        <div style={styles.faqGrid}>
                            <div style={styles.faqItem}>
                                <h3>What's the cancellation policy?</h3>
                                <p>We require 48 hours notice for cancellations. Late cancellations may incur a fee.</p>
                            </div>
                            <div style={styles.faqItem}>
                                <h3>Do you accommodate dietary restrictions?</h3>
                                <p>Yes! Please mention any allergies or dietary needs in the special requests field.</p>
                            </div>
                            <div style={styles.faqItem}>
                                <h3>Is there a dress code?</h3>
                                <p>We recommend smart casual attire. No athletic wear or beachwear, please.</p>
                            </div>
                            <div style={styles.faqItem}>
                                <h3>Can I modify my reservation?</h3>
                                <p>Yes, you can modify your reservation up to 24 hours before your booking time.</p>
                            </div>
                        </div>
                    </div>
                )}
            </div>

            {/* Navigation Links */}
            <div style={styles.navigation}>
                <Link to="/" className="btn" style={styles.navButton}>
                    ← Back to Home
                </Link>
                <Link to="/menu" className="btn" style={styles.navButton}>
                    View Menu →
                </Link>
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
        margin: '0 auto'
    },
    content: {
        display: 'grid',
        gridTemplateColumns: '1fr 350px',
        gap: '40px',
        marginBottom: '40px'
    },
    formContainer: {
        gridColumn: '1'
    },
    infoSidebar: {
        gridColumn: '2'
    },
    infoCard: {
        background: '#fff',
        borderRadius: '15px',
        padding: '25px',
        marginBottom: '20px',
        boxShadow: '0 5px 15px rgba(0,0,0,0.05)',
        border: '1px solid #eaeaea'
    },
    infoTitle: {
        color: '#333',
        marginBottom: '20px',
        fontSize: '1.2em',
        display: 'flex',
        alignItems: 'center',
        gap: '10px'
    },
    infoContent: {
        color: '#555',
        lineHeight: '1.6'
    },
    hoursGrid: {
        display: 'grid',
        gap: '15px'
    },
    timesGrid: {
        display: 'grid',
        gap: '12px'
    },
    timeSlot: {
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        padding: '10px',
        background: '#f8f9fa',
        borderRadius: '8px'
    },
    availability: {
        padding: '4px 12px',
        borderRadius: '15px',
        fontSize: '0.85em',
        fontWeight: '500'
    },
    availabilityLimited: {
        background: '#fff3cd',
        color: '#856404'
    },
    availabilityBusy: {
        background: '#f8d7da',
        color: '#721c24'
    },
    availabilityAvailable: {
        background: '#d4edda',
        color: '#155724'
    },
    timesNote: {
        fontSize: '0.85em',
        color: '#666',
        marginTop: '15px',
        textAlign: 'center'
    },
    policiesList: {
        listStyle: 'none',
        padding: '0'
    },
    policyItem: {
        padding: '8px 0',
        borderBottom: '1px solid #eee',
        color: '#555'
    },
    phoneButton: {
        display: 'block',
        background: 'white',
        color: '#667eea',
        textDecoration: 'none',
        padding: '12px',
        borderRadius: '10px',
        textAlign: 'center',
        fontWeight: 'bold',
        transition: 'all 0.3s ease'
    },
    confirmationCard: {
        background: '#fff',
        borderRadius: '20px',
        padding: '40px',
        gridColumn: '1 / span 2',
        textAlign: 'center',
        boxShadow: '0 10px 40px rgba(0,0,0,0.1)',
        border: '2px solid #28a745'
    },
    confirmationIcon: {
        fontSize: '4em',
        marginBottom: '20px'
    },
    confirmationTitle: {
        color: '#28a745',
        fontSize: '2.5em',
        marginBottom: '15px'
    },
    confirmationText: {
        fontSize: '1.1em',
        color: '#555',
        marginBottom: '30px',
        maxWidth: '600px',
        marginLeft: 'auto',
        marginRight: 'auto'
    },
    reservationDetails: {
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
        gap: '30px',
        marginTop: '30px'
    },
    detailCard: {
        background: '#f8f9fa',
        padding: '25px',
        borderRadius: '15px',
        textAlign: 'left'
    },
    detailGrid: {
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
        gap: '20px',
        marginTop: '15px'
    },
    confirmationNumber: {
        fontSize: '1.3em',
        fontWeight: 'bold',
        color: '#667eea',
        fontFamily: 'monospace',
        letterSpacing: '1px'
    },
    occasion: {
        background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
        color: 'white',
        padding: '4px 12px',
        borderRadius: '15px',
        display: 'inline-block'
    },
    instructionsCard: {
        background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
        color: 'white',
        padding: '25px',
        borderRadius: '15px'
    },
    instructionsList: {
        listStyle: 'none',
        padding: '0',
        marginBottom: '25px'
    },
    instructionsList_li: {
    padding: '10px 0',
        borderBottom: '1px solid rgba(255,255,255,0.1)',
        display: 'flex',
        alignItems: 'center',
        gap: '10px'
},
newReservationButton: {
    background: 'white',
        color: '#667eea',
        border: 'none',
        padding: '12px 30px',
        borderRadius: '10px',
        cursor: 'pointer',
        fontWeight: 'bold',
        fontSize: '1em',
        width: '100%',
        transition: 'all 0.3s ease'
},
faqSection: {
    gridColumn: '1 / span 2',
        marginTop: '40px',
        paddingTop: '40px',
        borderTop: '2px solid #eee'
},
faqTitle: {
    textAlign: 'center',
        marginBottom: '30px',
        color: '#333',
        fontSize: '2em'
},
faqGrid: {
    display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))',
        gap: '25px'
},
faqItem: {
    background: '#f8f9fa',
        padding: '25px',
        borderRadius: '15px'
},
faqItem_h3: {
    color: '#333',
        marginBottom: '10px',
        fontSize: '1.1em'
},
faqItem_p: {
    color: '#666',
        lineHeight: '1.6'
},
navigation: {
    display: 'flex',
        justifyContent: 'center',
        gap: '20px',
        marginTop: '40px'
},
navButton: {
    textDecoration: 'none'
}
};

// Responsive styles
const mediaQueries = `
  @media (max-width: 1024px) {
    .page .content {
      grid-template-columns: 1fr;
    }
    .page .infoSidebar {
      grid-column: 1;
    }
    .page .confirmationCard,
    .page .faqSection {
      grid-column: 1;
    }
  }
  
  @media (max-width: 768px) {
    .page .heroTitle {
      font-size: 2em;
    }
    .page .reservationDetails {
      grid-template-columns: 1fr;
    }
    .page .faqGrid {
      grid-template-columns: 1fr;
    }
    .page .navigation {
      flex-direction: column;
      align-items: center;
    }
  }
`;

// Add media queries to the document
const styleTag = document.createElement('style');
styleTag.textContent = mediaQueries;
document.head.appendChild(styleTag);

export default Reservations;