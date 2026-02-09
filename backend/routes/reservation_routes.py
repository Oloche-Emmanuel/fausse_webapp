from flask import Blueprint, request, jsonify, current_app
from database import db
from models import Customer, Reservation, ReservationSlot
from utils.validation import ReservationValidator, ValidationError
from utils.email_service import EmailService
from datetime import datetime, date, time
import random
import string

reservation_bp = Blueprint('reservations', __name__, url_prefix='/api/reservations')


def generate_confirmation_number():
    """Generate unique confirmation number"""
    letters = ''.join(random.choices(string.ascii_uppercase, k=3))
    numbers = ''.join(random.choices(string.digits, k=6))
    return f"RES-{letters}{numbers}"


@reservation_bp.route('/check-availability', methods=['POST'])
def check_availability():
    """Check availability for a specific date and time"""
    try:
        data = request.get_json()

        if not data.get('date') or not data.get('time'):
            return jsonify({
                'success': False,
                'error': 'Date and time are required'
            }), 400

        validator = ReservationValidator()
        reservation_date = validator.validate_date(data['date'])
        reservation_time = validator.validate_time(data['time'])

        # Check reservation slot
        slot = ReservationSlot.query.filter_by(
            date=reservation_date,
            time_slot=reservation_time
        ).first()

        # If slot doesn't exist, create it (default capacity: 100)
        if not slot:
            slot = ReservationSlot(
                date=reservation_date,
                time_slot=reservation_time,
                max_capacity=100,
                reserved_count=0,
                is_available=True
            )
            db.session.add(slot)
            db.session.commit()

        guests = int(data.get('guests', 2))

        # Check capacity
        available_capacity = slot.max_capacity - slot.reserved_count
        is_available = slot.is_available and available_capacity >= guests

        # Get other available times for the same date
        available_slots = ReservationSlot.query.filter_by(
            date=reservation_date,
            is_available=True
        ).filter(
            ReservationSlot.max_capacity - ReservationSlot.reserved_count >= guests
        ).order_by(ReservationSlot.time_slot).all()

        return jsonify({
            'success': True,
            'is_available': is_available,
            'slot': slot.to_dict(),
            'requested_guests': guests,
            'available_capacity': available_capacity,
            'alternative_slots': [s.to_dict() for s in available_slots]
        }), 200

    except ValidationError as e:
        return jsonify({
            'success': False,
            'error': e.message,
            'field': e.field
        }), 400
    except Exception as e:
        current_app.logger.error(f"Availability check error: {str(e)}")
        return jsonify({
            'success': False,
            'error': 'Failed to check availability'
        }), 500


@reservation_bp.route('/create', methods=['POST'])
def create_reservation():
    """Create a new reservation"""
    try:
        data = request.get_json()

        # Validate input data
        validator = ReservationValidator()
        validated_data = validator.validate_reservation_data(data)

        # Check availability
        slot = ReservationSlot.query.filter_by(
            date=validated_data['reservation_date'],
            time_slot=validated_data['reservation_time']
        ).first()

        if not slot or not slot.is_available:
            return jsonify({
                'success': False,
                'error': 'This time slot is no longer available'
            }), 400

        # Check capacity
        if (slot.max_capacity - slot.reserved_count) < validated_data['guests']:
            return jsonify({
                'success': False,
                'error': 'Not enough capacity for this time slot'
            }), 400

        # Find or create customer
        customer = Customer.query.filter_by(email=validated_data['email']).first()

        if not customer:
            customer = Customer(
                email=validated_data['email'],
                name=validated_data['name'],
                phone=validated_data['phone']
            )
            db.session.add(customer)
            db.session.flush()

        # Generate confirmation number
        confirmation_number = generate_confirmation_number()

        # Create reservation
        reservation = Reservation(
            confirmation_number=confirmation_number,
            customer_id=customer.id,
            reservation_date=validated_data['reservation_date'],
            reservation_time=validated_data['reservation_time'],
            number_of_guests=validated_data['guests'],
            table_preference=validated_data.get('table_preference'),
            occasion=validated_data.get('occasion'),
            special_requests=validated_data.get('special_requests'),
            contact_email=validated_data['email'],
            contact_phone=validated_data['phone'],
            contact_name=validated_data['name'],
            status='confirmed',
            confirmed_at=datetime.utcnow()
        )

        # Update slot capacity
        slot.reserved_count += validated_data['guests']

        db.session.add(reservation)
        db.session.commit()

        # Send confirmation email
        email_service = EmailService(current_app)
        reservation_data = reservation.to_dict()
        reservation_data['reservation_date'] = validated_data['reservation_date'].isoformat()
        reservation_data['reservation_time'] = validated_data['reservation_time'].strftime('%H:%M')

        email_service.send_reservation_confirmation(reservation_data)

        return jsonify({
            'success': True,
            'message': 'Reservation created successfully',
            'reservation': reservation.to_dict(),
            'customer': customer.to_dict()
        }), 201

    except ValidationError as e:
        return jsonify({
            'success': False,
            'error': e.message,
            'field': e.field
        }), 400
    except Exception as e:
        db.session.rollback()
        current_app.logger.error(f"Reservation creation error: {str(e)}")
        return jsonify({
            'success': False,
            'error': 'Failed to create reservation. Please try again.'
        }), 500


@reservation_bp.route('/<string:confirmation_number>', methods=['GET'])
def get_reservation(confirmation_number):
    """Get reservation details"""
    try:
        reservation = Reservation.query.filter_by(
            confirmation_number=confirmation_number
        ).first()

        if not reservation:
            return jsonify({
                'success': False,
                'error': 'Reservation not found'
            }), 404

        return jsonify({
            'success': True,
            'reservation': reservation.to_dict(),
            'customer': reservation.customer.to_dict() if reservation.customer else None
        }), 200

    except Exception as e:
        current_app.logger.error(f"Get reservation error: {str(e)}")
        return jsonify({
            'success': False,
            'error': 'Failed to fetch reservation details'
        }), 500


@reservation_bp.route('/<string:confirmation_number>/cancel', methods=['POST'])
def cancel_reservation(confirmation_number):
    """Cancel a reservation"""
    try:
        reservation = Reservation.query.filter_by(
            confirmation_number=confirmation_number
        ).first()

        if not reservation:
            return jsonify({
                'success': False,
                'error': 'Reservation not found'
            }), 404

        if reservation.status == 'cancelled':
            return jsonify({
                'success': False,
                'error': 'Reservation is already cancelled'
            }), 400

        # Update slot capacity
        slot = ReservationSlot.query.filter_by(
            date=reservation.reservation_date,
            time_slot=reservation.reservation_time
        ).first()

        if slot:
            slot.reserved_count = max(0, slot.reserved_count - reservation.number_of_guests)

        # Update reservation status
        reservation.status = 'cancelled'
        reservation.cancelled_at = datetime.utcnow()

        db.session.commit()

        return jsonify({
            'success': True,
            'message': 'Reservation cancelled successfully',
            'reservation': reservation.to_dict()
        }), 200

    except Exception as e:
        db.session.rollback()
        current_app.logger.error(f"Cancel reservation error: {str(e)}")
        return jsonify({
            'success': False,
            'error': 'Failed to cancel reservation'
        }), 500


@reservation_bp.route('/customer/<string:email>', methods=['GET'])
def get_customer_reservations(email):
    """Get all reservations for a customer"""
    try:
        customer = Customer.query.filter_by(email=email).first()

        if not customer:
            return jsonify({
                'success': False,
                'error': 'Customer not found'
            }), 404

        reservations = Reservation.query.filter_by(
            customer_id=customer.id
        ).order_by(
            Reservation.reservation_date.desc(),
            Reservation.reservation_time.desc()
        ).all()

        return jsonify({
            'success': True,
            'customer': customer.to_dict(),
            'reservations': [r.to_dict() for r in reservations],
            'total_count': len(reservations)
        }), 200

    except Exception as e:
        current_app.logger.error(f"Customer reservations error: {str(e)}")
        return jsonify({
            'success': False,
            'error': 'Failed to fetch reservations'
        }), 500


@reservation_bp.route('/upcoming', methods=['GET'])
def get_upcoming_reservations():
    """Get upcoming reservations for today"""
    try:
        today = date.today()

        reservations = Reservation.query.filter(
            Reservation.reservation_date >= today,
            Reservation.status == 'confirmed'
        ).order_by(
            Reservation.reservation_date,
            Reservation.reservation_time
        ).limit(20).all()

        return jsonify({
            'success': True,
            'reservations': [r.to_dict() for r in reservations],
            'count': len(reservations)
        }), 200

    except Exception as e:
        current_app.logger.error(f"Upcoming reservations error: {str(e)}")
        return jsonify({
            'success': False,
            'error': 'Failed to fetch upcoming reservations'
        }), 500