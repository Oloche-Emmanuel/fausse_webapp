import { useState } from 'react';

function ReservationForm({ onSubmit, isSubmitting }) {
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        phone: '',
        date: '',
        time: '18:00',
        guests: '2',
        occasion: 'none',
        specialRequests: ''
    });

    const [errors, setErrors] = useState({});

    const occasions = [
        { value: 'none', label: 'None' },
        { value: 'birthday', label: 'Birthday' },
        { value: 'anniversary', label: 'Anniversary' },
        { value: 'business', label: 'Business Dinner' },
        { value: 'date', label: 'Romantic Date' },
        { value: 'family', label: 'Family Gathering' }
    ];

    const timeSlots = [
        '17:00', '17:30', '18:00', '18:30', '19:00',
        '19:30', '20:00', '20:30', '21:00', '21:30'
    ];

    const validateForm = () => {
        const newErrors = {};

        if (!formData.name.trim()) newErrors.name = 'Name is required';
        if (!formData.email.trim()) {
            newErrors.email = 'Email is required';
        } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
            newErrors.email = 'Email is invalid';
        }
        if (!formData.phone.trim()) newErrors.phone = 'Phone is required';
        if (!formData.date) newErrors.date = 'Date is required';

        // Validate date is not in the past
        if (formData.date) {
            const selectedDate = new Date(formData.date);
            const today = new Date();
            today.setHours(0, 0, 0, 0);
            if (selectedDate < today) {
                newErrors.date = 'Date cannot be in the past';
            }
        }

        if (!formData.guests || parseInt(formData.guests) < 1 || parseInt(formData.guests) > 20) {
            newErrors.guests = 'Please select 1-20 guests';
        }

        setErrors(newErrors);
        return Object.keys(newErrors).length === 0;
    };

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData(prev => ({
            ...prev,
            [name]: value
        }));
        // Clear error when user starts typing
        if (errors[name]) {
            setErrors(prev => ({ ...prev, [name]: '' }));
        }
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        if (validateForm()) {

            const reservationData = {
                ...formData,
                id: Date.now(),
                status: 'pending',
                createdAt: new Date().toISOString()
            };
            onSubmit(reservationData);

            const response = await fetch('http://localhost:5000/api/reservations/create', {
                method: 'POST',
                headers: {'Content-Type': 'application/json'},
                body: JSON.stringify(reservationData)
            });


        }

    };

    // Get tomorrow's date for min date
    const tomorrow = new Date();
    tomorrow.setDate(tomorrow.getDate() + 1);
    const minDate = tomorrow.toISOString().split('T')[0];

    // Max date: 3 months from now
    const maxDate = new Date();
    maxDate.setMonth(maxDate.getMonth() + 3);
    const maxDateStr = maxDate.toISOString().split('T')[0];

    return (
        <form onSubmit={handleSubmit} style={styles.form}>
            {/* Personal Information */}
            <div style={styles.section}>
                <h3 style={styles.sectionTitle}>👤 Personal Information</h3>
                <div style={styles.grid}>
                    <div style={styles.formGroup}>
                        <label style={styles.label}>
                            Full Name *
                            <input
                                type="text"
                                name="name"
                                value={formData.name}
                                onChange={handleChange}
                                placeholder="John Smith"
                                style={{ ...styles.input, ...(errors.name && styles.inputError) }}
                                disabled={isSubmitting}
                            />
                        </label>
                        {errors.name && <span style={styles.error}>{errors.name}</span>}
                    </div>

                    <div style={styles.formGroup}>
                        <label style={styles.label}>
                            Email Address *
                            <input
                                type="email"
                                name="email"
                                value={formData.email}
                                onChange={handleChange}
                                placeholder="john@example.com"
                                style={{ ...styles.input, ...(errors.email && styles.inputError) }}
                                disabled={isSubmitting}
                            />
                        </label>
                        {errors.email && <span style={styles.error}>{errors.email}</span>}
                    </div>

                    <div style={styles.formGroup}>
                        <label style={styles.label}>
                            Phone Number *
                            <input
                                type="tel"
                                name="phone"
                                value={formData.phone}
                                onChange={handleChange}
                                placeholder="(123) 456-7890"
                                style={{ ...styles.input, ...(errors.phone && styles.inputError) }}
                                disabled={isSubmitting}
                            />
                        </label>
                        {errors.phone && <span style={styles.error}>{errors.phone}</span>}
                    </div>
                </div>
            </div>

            {/* Reservation Details */}
            <div style={styles.section}>
                <h3 style={styles.sectionTitle}>📅 Reservation Details</h3>
                <div style={styles.grid}>
                    <div style={styles.formGroup}>
                        <label style={styles.label}>
                            Date *
                            <input
                                type="date"
                                name="date"
                                value={formData.date}
                                onChange={handleChange}
                                min={minDate}
                                max={maxDateStr}
                                style={{ ...styles.input, ...(errors.date && styles.inputError) }}
                                disabled={isSubmitting}
                            />
                        </label>
                        {errors.date && <span style={styles.error}>{errors.date}</span>}
                    </div>

                    <div style={styles.formGroup}>
                        <label style={styles.label}>
                            Time *
                            <select
                                name="time"
                                value={formData.time}
                                onChange={handleChange}
                                style={styles.input}
                                disabled={isSubmitting}
                            >
                                {timeSlots.map(time => (
                                    <option key={time} value={time}>
                                        {parseInt(time.split(':')[0]) > 12
                                            ? `${parseInt(time.split(':')[0]) - 12}:${time.split(':')[1]} PM`
                                            : `${time} AM`
                                        }
                                    </option>
                                ))}
                            </select>
                        </label>
                    </div>

                    <div style={styles.formGroup}>
                        <label style={styles.label}>
                            Number of Guests *
                            <select
                                name="guests"
                                value={formData.guests}
                                onChange={handleChange}
                                style={{ ...styles.input, ...(errors.guests && styles.inputError) }}
                                disabled={isSubmitting}
                            >
                                {Array.from({ length: 20 }, (_, i) => i + 1).map(num => (
                                    <option key={num} value={num}>
                                        {num} {num === 1 ? 'person' : 'people'}
                                    </option>
                                ))}
                            </select>
                        </label>
                        {errors.guests && <span style={styles.error}>{errors.guests}</span>}
                    </div>

                    <div style={styles.formGroup}>
                        <label style={styles.label}>
                            Special Occasion
                            <select
                                name="occasion"
                                value={formData.occasion}
                                onChange={handleChange}
                                style={styles.input}
                                disabled={isSubmitting}
                            >
                                {occasions.map(occasion => (
                                    <option key={occasion.value} value={occasion.value}>
                                        {occasion.label}
                                    </option>
                                ))}
                            </select>
                        </label>
                    </div>
                </div>
            </div>

            {/* Special Requests */}
            <div style={styles.section}>
                <h3 style={styles.sectionTitle}>💬 Additional Information</h3>
                <div style={styles.formGroup}>
                    <label style={styles.label}>
                        Special Requests (Optional)
                        <textarea
                            name="specialRequests"
                            value={formData.specialRequests}
                            onChange={handleChange}
                            placeholder="Any dietary restrictions, allergies, or special requests..."
                            style={styles.textarea}
                            rows="4"
                            disabled={isSubmitting}
                        />
                    </label>
                </div>
            </div>

            {/* Terms and Submit */}
            <div style={styles.section}>
                <div style={styles.terms}>
                    <label style={styles.checkboxLabel}>
                        <input
                            type="checkbox"
                            required
                            style={styles.checkbox}
                            disabled={isSubmitting}
                        />
                        <span style={styles.checkboxText}>
              I agree to the reservation terms and cancellation policy (48-hour notice required)
            </span>
                    </label>
                </div>

                <button
                    type="submit"
                    disabled={isSubmitting}
                    style={{
                        ...styles.submitButton,
                        ...(isSubmitting && styles.submitButtonDisabled)
                    }}
                >
                    {isSubmitting ? (
                        <>
                            <span style={styles.spinner}></span>
                            Processing...
                        </>
                    ) : (
                        'Confirm Reservation'
                    )}
                </button>

                <p style={styles.note}>
                    * Required fields. You'll receive a confirmation email within 15 minutes.
                    For parties larger than 8, please call us directly.
                </p>
            </div>
        </form>
    );
}



const styles = {
    form: {
        width: '100%',
        maxWidth: '800px',
        margin: '0 auto',
    },
    section: {
        background: '#fff',
        borderRadius: '15px',
        padding: '30px',
        marginBottom: '20px',
        boxShadow: '0 5px 15px rgba(0,0,0,0.05)',
        border: '1px solid #eaeaea',
    },
    sectionTitle: {
        color: '#333',
        marginBottom: '25px',
        fontSize: '1.3em',
        display: 'flex',
        alignItems: 'center',
        gap: '10px',
    },
    grid: {
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))',
        gap: '20px',
    },
    formGroup: {
        marginBottom: '5px',
    },
    label: {
        display: 'block',
        marginBottom: '8px',
        fontWeight: '500',
        color: '#555',
        fontSize: '0.95em',
    },
    input: {
        width: '100%',
        padding: '12px 15px',
        border: '2px solid #e1e1e1',
        borderRadius: '10px',
        fontSize: '1em',
        transition: 'all 0.3s ease',
        backgroundColor: '#fff',
    },
    inputError: {
        borderColor: '#ff4757',
        backgroundColor: '#fff5f5',
    },
    textarea: {
        width: '100%',
        padding: '12px 15px',
        border: '2px solid #e1e1e1',
        borderRadius: '10px',
        fontSize: '1em',
        transition: 'all 0.3s ease',
        fontFamily: 'inherit',
        resize: 'vertical',
        minHeight: '120px',
    },
    error: {
        color: '#ff4757',
        fontSize: '0.85em',
        marginTop: '5px',
        display: 'block',
    },
    terms: {
        marginBottom: '25px',
        padding: '15px',
        background: '#f8f9fa',
        borderRadius: '10px',
    },
    checkboxLabel: {
        display: 'flex',
        alignItems: 'flex-start',
        cursor: 'pointer',
    },
    checkbox: {
        marginRight: '10px',
        marginTop: '4px',
        cursor: 'pointer',
    },
    checkboxText: {
        fontSize: '0.9em',
        color: '#555',
        lineHeight: '1.5',
    },
    submitButton: {
        background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
        color: 'white',
        border: 'none',
        padding: '15px 40px',
        borderRadius: '10px',
        cursor: 'pointer',
        fontWeight: 'bold',
        fontSize: '1.1em',
        transition: 'all 0.3s ease',
        width: '100%',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        gap: '10px',
    },
    submitButtonDisabled: {
        opacity: '0.7',
        cursor: 'not-allowed',
    },
    spinner: {
        width: '20px',
        height: '20px',
        border: '3px solid rgba(255,255,255,0.3)',
        borderTop: '3px solid white',
        borderRadius: '50%',
        animation: 'spin 1s linear infinite',
    },
    note: {
        fontSize: '0.85em',
        color: '#666',
        textAlign: 'center',
        marginTop: '15px',
        lineHeight: '1.5',
    },
};

// Add spinner animation
const styleSheet = document.styleSheets[0];
styleSheet.insertRule(`
  @keyframes spin {
    0% { transform: rotate(0deg); }
    100% { transform: rotate(360deg); }
  }
`, styleSheet.cssRules.length);

export default ReservationForm;