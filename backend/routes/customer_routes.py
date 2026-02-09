from flask import Blueprint, request, jsonify, current_app
from database import db
from models import Customer, NewsletterSubscription, Reservation

customer_bp = Blueprint('customers', __name__, url_prefix='/api/customers')


@customer_bp.route('/<string:email>', methods=['GET'])
def get_customer(email):
    """Get customer details"""
    try:
        customer = Customer.query.filter_by(email=email).first()

        if not customer:
            return jsonify({
                'success': False,
                'error': 'Customer not found'
            }), 404

        # Get subscription status
        subscription = NewsletterSubscription.query.filter_by(
            customer_id=customer.id,
            is_active=True
        ).first()

        # Get reservation count
        reservation_count = Reservation.query.filter_by(
            customer_id=customer.id,
            status='completed'
        ).count()

        customer_data = customer.to_dict()
        customer_data['has_newsletter_subscription'] = subscription is not None
        customer_data['reservation_count'] = reservation_count
        customer_data['newsletter_preferences'] = subscription.preferences if subscription else None

        return jsonify({
            'success': True,
            'customer': customer_data
        }), 200

    except Exception as e:
        current_app.logger.error(f"Customer details error: {str(e)}")
        return jsonify({
            'success': False,
            'error': 'Failed to fetch customer details'
        }), 500


@customer_bp.route('/<string:email>/update', methods=['PUT'])
def update_customer(email):
    """Update customer information"""
    try:
        customer = Customer.query.filter_by(email=email).first()

        if not customer:
            return jsonify({
                'success': False,
                'error': 'Customer not found'
            }), 404

        data = request.get_json()

        # Update allowed fields
        if 'name' in data:
            customer.name = data['name'].strip()

        if 'phone' in data:
            from utils.validation import ReservationValidator
            validator = ReservationValidator()
            customer.phone = validator.validate_phone(data['phone'])

        db.session.commit()

        return jsonify({
            'success': True,
            'message': 'Customer information updated successfully',
            'customer': customer.to_dict()
        }), 200

    except Exception as e:
        db.session.rollback()
        current_app.logger.error(f"Update customer error: {str(e)}")
        return jsonify({
            'success': False,
            'error': 'Failed to update customer information'
        }), 500


@customer_bp.route('/stats', methods=['GET'])
def get_customer_stats():
    """Get customer statistics"""
    try:
        total_customers = Customer.query.count()

        from sqlalchemy import func
        customers_by_month = db.session.query(
            func.date_trunc('month', Customer.created_at).label('month'),
            func.count().label('count')
        ).group_by(
            func.date_trunc('month', Customer.created_at)
        ).order_by('month').all()

        # Get repeat customers (more than 1 reservation)
        from sqlalchemy import func
        repeat_customers = db.session.query(
            Customer.id,
            func.count(Reservation.id).label('reservation_count')
        ).join(Reservation).group_by(Customer.id).having(
            func.count(Reservation.id) > 1
        ).count()

        return jsonify({
            'success': True,
            'stats': {
                'total_customers': total_customers,
                'repeat_customers': repeat_customers,
                'repeat_customer_percentage': round((repeat_customers / total_customers * 100),
                                                    2) if total_customers > 0 else 0,
                'customers_by_month': [
                    {'month': month.strftime('%Y-%m'), 'count': count}
                    for month, count in customers_by_month
                ]
            }
        }), 200

    except Exception as e:
        current_app.logger.error(f"Customer stats error: {str(e)}")
        return jsonify({
            'success': False,
            'error': 'Failed to fetch customer statistics'
        }), 500