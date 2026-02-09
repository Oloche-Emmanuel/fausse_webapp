-- Create database
CREATE DATABASE restaurant_db;

-- Connect to database
\c restaurant_db;

-- Enable UUID extension if needed
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- Customers table
CREATE TABLE customers (
    id SERIAL PRIMARY KEY,
    email VARCHAR(120) UNIQUE NOT NULL,
    name VARCHAR(100),
    phone VARCHAR(20),
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

CREATE INDEX idx_customers_email ON customers(email);

-- Newsletter subscriptions table
CREATE TABLE newsletter_subscriptions (
    id SERIAL PRIMARY KEY,
    customer_id INTEGER NOT NULL REFERENCES customers(id) ON DELETE CASCADE,
    preferences JSONB DEFAULT '{
        "promotions": true,
        "events": true,
        "menu_updates": false,
        "special_offers": true
    }',
    is_active BOOLEAN DEFAULT TRUE,
    subscribed_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
    unsubscribed_at TIMESTAMP WITH TIME ZONE,
    confirmation_token VARCHAR(100),
    is_confirmed BOOLEAN DEFAULT FALSE
);

CREATE INDEX idx_newsletter_active ON newsletter_subscriptions(is_active);
CREATE INDEX idx_newsletter_customer ON newsletter_subscriptions(customer_id);

-- Reservations table
CREATE TABLE reservations (
    id SERIAL PRIMARY KEY,
    confirmation_number VARCHAR(20) UNIQUE NOT NULL,
    customer_id INTEGER NOT NULL REFERENCES customers(id) ON DELETE CASCADE,

    -- Reservation Details
    reservation_date DATE NOT NULL,
    reservation_time TIME NOT NULL,
    number_of_guests INTEGER NOT NULL,
    table_preference VARCHAR(50),
    occasion VARCHAR(50),
    special_requests TEXT,

    -- Status
    status VARCHAR(20) DEFAULT 'pending',
    source VARCHAR(20) DEFAULT 'website',

    -- Contact Information
    contact_email VARCHAR(120) NOT NULL,
    contact_phone VARCHAR(20) NOT NULL,
    contact_name VARCHAR(100) NOT NULL,

    -- Timestamps
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
    confirmed_at TIMESTAMP WITH TIME ZONE,
    cancelled_at TIMESTAMP WITH TIME ZONE,

    -- Metadata
    notes TEXT
);

CREATE INDEX idx_reservation_confirmation ON reservations(confirmation_number);
CREATE INDEX idx_reservation_status ON reservations(status);
CREATE INDEX idx_reservation_datetime ON reservations(reservation_date, reservation_time);
CREATE INDEX idx_reservation_customer ON reservations(customer_id);

-- Menu items table
CREATE TABLE menu_items (
    id SERIAL PRIMARY KEY,
    name VARCHAR(200) NOT NULL,
    description TEXT,
    price DECIMAL(10,2) NOT NULL,
    category VARCHAR(50) NOT NULL,
    subcategory VARCHAR(50),

    -- Dietary Information
    is_vegetarian BOOLEAN DEFAULT FALSE,
    is_vegan BOOLEAN DEFAULT FALSE,
    is_gluten_free BOOLEAN DEFAULT FALSE,
    is_spicy BOOLEAN DEFAULT FALSE,

    -- Display Properties
    is_available BOOLEAN DEFAULT TRUE,
    is_popular BOOLEAN DEFAULT FALSE,
    display_order INTEGER DEFAULT 0,
    image_url VARCHAR(500),

    -- Timestamps
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

CREATE INDEX idx_menu_category ON menu_items(category);
CREATE INDEX idx_menu_available ON menu_items(is_available);
CREATE INDEX idx_menu_popular ON menu_items(is_popular);

-- Reservation slots table
CREATE TABLE reservation_slots (
    id SERIAL PRIMARY KEY,
    date DATE NOT NULL,
    time_slot TIME NOT NULL,
    max_capacity INTEGER DEFAULT 100,
    reserved_count INTEGER DEFAULT 0,
    is_available BOOLEAN DEFAULT TRUE
);

CREATE UNIQUE INDEX unique_slot ON reservation_slots(date, time_slot);
CREATE INDEX idx_slot_availability ON reservation_slots(date, time_slot, is_available);

-- Email logs table
CREATE TABLE email_logs (
    id SERIAL PRIMARY KEY,
    recipient VARCHAR(120) NOT NULL,
    subject VARCHAR(200) NOT NULL,
    template VARCHAR(50),
    status VARCHAR(20) DEFAULT 'sent',
    sent_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
    error_message TEXT
);

CREATE INDEX idx_email_recipient ON email_logs(recipient);
CREATE INDEX idx_email_sent_at ON email_logs(sent_at);

-- Sample data
INSERT INTO menu_items (name, description, price, category, is_vegetarian, is_popular) VALUES
('Truffle Arancini', 'Crispy risotto balls with black truffle and mozzarella', 14.00, 'appetizers', TRUE, TRUE),
('Burrata & Heirloom Tomatoes', 'Fresh burrata with seasonal heirloom tomatoes', 16.00, 'appetizers', TRUE, FALSE),
('Black Truffle Risotto', 'Arborio rice with black truffle and parmesan', 28.00, 'mains', TRUE, TRUE),
('Wagyu Beef Tenderloin', '8oz A5 Wagyu with potato purée', 95.00, 'mains', FALSE, FALSE),
('Tiramisu', 'Classic Italian dessert', 12.00, 'desserts', TRUE, TRUE);

-- Create sample reservation slots for next 7 days
INSERT INTO reservation_slots (date, time_slot, max_capacity)
SELECT
    CURRENT_DATE + i as date,
    time_slot,
    100
FROM generate_series(1, 7) as i,
     (VALUES ('17:00'), ('17:30'), ('18:00'), ('18:30'), ('19:00'), ('19:30'), ('20:00'), ('20:30'), ('21:00')) as slots(time_slot);

-- Create function to update reservation slot capacity
CREATE OR REPLACE FUNCTION update_reservation_slot_count()
RETURNS TRIGGER AS $$
BEGIN
    IF TG_OP = 'INSERT' AND NEW.status = 'confirmed' THEN
        UPDATE reservation_slots
        SET reserved_count = reserved_count + NEW.number_of_guests
        WHERE date = NEW.reservation_date
        AND time_slot = NEW.reservation_time;
    ELSIF TG_OP = 'UPDATE' THEN
        IF OLD.status != 'cancelled' AND NEW.status = 'cancelled' THEN
            UPDATE reservation_slots
            SET reserved_count = reserved_count - NEW.number_of_guests
            WHERE date = NEW.reservation_date
            AND time_slot = NEW.reservation_time;
        ELSIF OLD.status = 'cancelled' AND NEW.status = 'confirmed' THEN
            UPDATE reservation_slots
            SET reserved_count = reserved_count + NEW.number_of_guests
            WHERE date = NEW.reservation_date
            AND time_slot = NEW.reservation_time;
        END IF;
    END IF;
    RETURN NEW;
END;
$$ LANGUAGE plpgsql;

-- Create trigger for reservation updates
CREATE TRIGGER reservation_slot_update
AFTER INSERT OR UPDATE ON reservations
FOR EACH ROW
EXECUTE FUNCTION update_reservation_slot_count();