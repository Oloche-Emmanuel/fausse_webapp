from datetime import datetime, timezone
from database import db
from sqlalchemy.dialects.postgresql import JSON


class Customer(db.Model):
    __tablename__ = 'customers'

    id = db.Column(db.Integer, primary_key=True)
    email = db.Column(db.String(120), unique=True, nullable=False, index=True)
    name = db.Column(db.String(100))
    phone = db.Column(db.String(20))
    created_at = db.Column(db.DateTime, default=datetime.now(timezone.utc))
    updated_at = db.Column(db.DateTime, default=datetime.now(timezone.utc),
                           onupdate=datetime.now(timezone.utc))

    # Relationships
    reservations = db.relationship('Reservation', backref='customer', lazy=True)
    newsletter_subscriptions = db.relationship('NewsletterSubscription', backref='customer', lazy=True)

    def to_dict(self):
        return {
            'id': self.id,
            'email': self.email,
            'name': self.name,
            'phone': self.phone,
            'created_at': self.created_at.isoformat() if self.created_at else None,
            'reservation_count': len(self.reservations)
        }


class NewsletterSubscription(db.Model):
    __tablename__ = 'newsletter_subscriptions'

    id = db.Column(db.Integer, primary_key=True)
    customer_id = db.Column(db.Integer, db.ForeignKey('customers.id'), nullable=False)
    preferences = db.Column(JSON, default={
        'promotions': True,
        'events': True,
        'menu_updates': False,
        'special_offers': True
    })
    is_active = db.Column(db.Boolean, default=True)
    subscribed_at = db.Column(db.DateTime, default=datetime.now(timezone.utc))
    unsubscribed_at = db.Column(db.DateTime, nullable=True)
    confirmation_token = db.Column(db.String(100))
    is_confirmed = db.Column(db.Boolean, default=False)

    def to_dict(self):
        return {
            'id': self.id,
            'customer_id': self.customer_id,
            'preferences': self.preferences,
            'is_active': self.is_active,
            'subscribed_at': self.subscribed_at.isoformat() if self.subscribed_at else None,
            'is_confirmed': self.is_confirmed
        }


class Reservation(db.Model):
    __tablename__ = 'reservations'

    id = db.Column(db.Integer, primary_key=True)
    confirmation_number = db.Column(db.String(20), unique=True, nullable=False, index=True)
    customer_id = db.Column(db.Integer, db.ForeignKey('customers.id'), nullable=False)

    # Reservation Details
    reservation_date = db.Column(db.Date, nullable=False, index=True)
    reservation_time = db.Column(db.Time, nullable=False)
    number_of_guests = db.Column(db.Integer, nullable=False)
    table_preference = db.Column(db.String(50))
    occasion = db.Column(db.String(50))
    special_requests = db.Column(db.Text)

    # Status
    status = db.Column(db.String(20), default='pending', index=True)  # pending, confirmed, cancelled, completed
    source = db.Column(db.String(20), default='website')  # website, phone, walk_in

    # Contact Information
    contact_email = db.Column(db.String(120), nullable=False)
    contact_phone = db.Column(db.String(20), nullable=False)
    contact_name = db.Column(db.String(100), nullable=False)

    # Timestamps
    created_at = db.Column(db.DateTime, default=datetime.now(timezone.utc))
    updated_at = db.Column(db.DateTime, default=datetime.now(timezone.utc),
                           onupdate=datetime.now(timezone.utc))
    confirmed_at = db.Column(db.DateTime)
    cancelled_at = db.Column(db.DateTime)

    # Metadata
    notes = db.Column(db.Text)

    __table_args__ = (
        db.Index('idx_reservation_datetime', 'reservation_date', 'reservation_time'),
    )

    def to_dict(self):
        return {
            'id': self.id,
            'confirmation_number': self.confirmation_number,
            'customer_id': self.customer_id,
            'reservation_date': self.reservation_date.isoformat() if self.reservation_date else None,
            'reservation_time': self.reservation_time.strftime('%H:%M') if self.reservation_time else None,
            'number_of_guests': self.number_of_guests,
            'table_preference': self.table_preference,
            'occasion': self.occasion,
            'special_requests': self.special_requests,
            'status': self.status,
            'contact_email': self.contact_email,
            'contact_phone': self.contact_phone,
            'contact_name': self.contact_name,
            'created_at': self.created_at.isoformat() if self.created_at else None,
            'confirmed_at': self.confirmed_at.isoformat() if self.confirmed_at else None
        }


class MenuItem(db.Model):
    __tablename__ = 'menu_items'

    id = db.Column(db.Integer, primary_key=True)
    name = db.Column(db.String(200), nullable=False)
    description = db.Column(db.Text)
    price = db.Column(db.Numeric(10, 2), nullable=False)
    category = db.Column(db.String(50), nullable=False, index=True)  # appetizers, mains, desserts, drinks
    subcategory = db.Column(db.String(50))  # vegetarian, seafood, etc.

    # Dietary Information
    is_vegetarian = db.Column(db.Boolean, default=False)
    is_vegan = db.Column(db.Boolean, default=False)
    is_gluten_free = db.Column(db.Boolean, default=False)
    is_spicy = db.Column(db.Boolean, default=False)

    # Display Properties
    is_available = db.Column(db.Boolean, default=True)
    is_popular = db.Column(db.Boolean, default=False)
    display_order = db.Column(db.Integer, default=0)
    image_url = db.Column(db.String(500))

    # Timestamps
    created_at = db.Column(db.DateTime, default=datetime.now(timezone.utc))
    updated_at = db.Column(db.DateTime, default=datetime.now(timezone.utc),
                           onupdate=datetime.now(timezone.utc))

    def to_dict(self):
        return {
            'id': self.id,
            'name': self.name,
            'description': self.description,
            'price': float(self.price) if self.price else None,
            'category': self.category,
            'subcategory': self.subcategory,
            'is_vegetarian': self.is_vegetarian,
            'is_vegan': self.is_vegan,
            'is_gluten_free': self.is_gluten_free,
            'is_spicy': self.is_spicy,
            'is_available': self.is_available,
            'is_popular': self.is_popular,
            'image_url': self.image_url
        }


class ReservationSlot(db.Model):
    __tablename__ = 'reservation_slots'

    id = db.Column(db.Integer, primary_key=True)
    date = db.Column(db.Date, nullable=False, index=True)
    time_slot = db.Column(db.Time, nullable=False)
    max_capacity = db.Column(db.Integer, default=100)
    reserved_count = db.Column(db.Integer, default=0)
    is_available = db.Column(db.Boolean, default=True)

    __table_args__ = (
        db.UniqueConstraint('date', 'time_slot', name='unique_slot'),
        db.Index('idx_slot_availability', 'date', 'time_slot', 'is_available'),
    )

    def to_dict(self):
        return {
            'id': self.id,
            'date': self.date.isoformat() if self.date else None,
            'time_slot': self.time_slot.strftime('%H:%M') if self.time_slot else None,
            'max_capacity': self.max_capacity,
            'reserved_count': self.reserved_count,
            'available_capacity': self.max_capacity - self.reserved_count,
            'is_available': self.is_available
        }


class EmailLog(db.Model):
    __tablename__ = 'email_logs'

    id = db.Column(db.Integer, primary_key=True)
    recipient = db.Column(db.String(120), nullable=False)
    subject = db.Column(db.String(200), nullable=False)
    template = db.Column(db.String(50))  # reservation_confirmation, newsletter_welcome, etc.
    status = db.Column(db.String(20), default='sent')  # sent, failed, bounced
    sent_at = db.Column(db.DateTime, default=datetime.now(timezone.utc))
    error_message = db.Column(db.Text)

    def to_dict(self):
        return {
            'id': self.id,
            'recipient': self.recipient,
            'subject': self.subject,
            'template': self.template,
            'status': self.status,
            'sent_at': self.sent_at.isoformat() if self.sent_at else None
        }