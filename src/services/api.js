const API_BASE_URL = process.env.REACT_APP_API_URL || 'http://localhost:5000';

export const apiService = {
    // Newsletter
    async subscribeToNewsletter(data) {
        const response = await fetch(`${API_BASE_URL}/api/newsletter/subscribe`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(data)
        });
        return response.json();
    },

    // Reservations
    async checkAvailability(date, time, guests) {
        const response = await fetch(`${API_BASE_URL}/api/reservations/check-availability`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ date, time, guests })
        });
        return response.json();
    },

    async createReservation(data) {
        const response = await fetch(`${API_BASE_URL}/api/reservations/create`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(data)
        });
        return response.json();
    },

    async getReservation(confirmationNumber) {
        const response = await fetch(`${API_BASE_URL}/api/reservations/${confirmationNumber}`);
        return response.json();
    },

    async getCustomerReservations(email) {
        const response = await fetch(`${API_BASE_URL}/api/reservations/customer/${email}`);
        return response.json();
    },

    // Menu
    async getMenuItems(filters = {}) {
        const params = new URLSearchParams(filters).toString();
        const response = await fetch(`${API_BASE_URL}/api/menu/items?${params}`);
        return response.json();
    },

    async getPopularItems() {
        const response = await fetch(`${API_BASE_URL}/api/menu/popular`);
        return response.json();
    },

    async getMenuCategories() {
        const response = await fetch(`${API_BASE_URL}/api/menu/categories`);
        return response.json();
    },

    // Customers
    async getCustomer(email) {
        const response = await fetch(`${API_BASE_URL}/api/customers/${email}`);
        return response.json();
    },

    async updateCustomer(email, data) {
        const response = await fetch(`${API_BASE_URL}/api/customers/${email}/update`, {
            method: 'PUT',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(data)
        });
        return response.json();
    },

    // Health check
    async checkHealth() {
        const response = await fetch(`${API_BASE_URL}/api/health`);
        return response.json();
    }
};

// Then update components to use this service:
import {apiService } from '../services/api';

// In NewsletterSignup.jsx:
const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus({ submitting: true, submitted: false, error: null });

    try {
        const result = await apiService.subscribeToNewsletter({
            email: formData.email,
            name: formData.name,
            preferences: formData.preferences
        });

        if (!result.success) {
            throw new Error(result.error);
        }

        setStatus({ submitting: false, submitted: true, error: null });
        // ... rest of success handling
    } catch (error) {
        setStatus({
            submitting: false,
            submitted: false,
            error: error.message
        });
    }
};