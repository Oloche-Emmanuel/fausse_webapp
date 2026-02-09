from flask import Blueprint, request, jsonify, current_app
from database import db
from models import Customer, NewsletterSubscription
from utils.validation import NewsletterValidator, ValidationError
from utils.email_service import EmailService
import uuid
from datetime import datetime

newsletter_bp = Blueprint('newsletter', __name__, url_prefix='/api/newsletter')


@newsletter_bp.route('/subscribe', methods=['POST'])
def subscribe():
    """Subscribe to newsletter"""
    try:
        data = request.get_json()

        # Validate input data
        validator = NewsletterValidator()
        validated_data = validator.validate_subscription_data(data)

        # Check if customer exists
        customer = Customer.query.filter_by(email=validated_data['email']).first()

        if not customer:
            # Create new customer
            customer = Customer(
                email=validated_data['email'],
                name=validated_data.get('name'),
                phone=validated_data.get('phone')
            )
            db.session.add(customer)
            db.session.flush()  # Get the customer ID

        # Check for existing subscription
        existing_sub = NewsletterSubscription.query.filter_by(
            customer_id=customer.id,
            is_active=True
        ).first()

        if existing_sub:
            return jsonify({
                'success': True,
                'message': 'You are already subscribed to our newsletter',
                'customer_id': customer.id,
                'already_subscribed': True
            }), 200

        # Create newsletter subscription
        subscription = NewsletterSubscription(
            customer_id=customer.id,
            preferences=validated_data['preferences'],
            confirmation_token=str(uuid.uuid4()),
            is_confirmed=False
        )

        db.session.add(subscription)
        db.session.commit()

        # Send welcome email
        email_service = EmailService(current_app)
        subscriber_data = {
            'email': validated_data['email'],
            'name': validated_data.get('name'),
            'preferences': validated_data['preferences']
        }

        email_service.send_newsletter_welcome(subscriber_data)

        return jsonify({
            'success': True,
            'message': 'Successfully subscribed to newsletter. Welcome email sent!',
            'customer_id': customer.id,
            'subscription_id': subscription.id,
            'preferences': subscription.preferences
        }), 201

    except ValidationError as e:
        return jsonify({
            'success': False,
            'error': e.message,
            'field': e.field
        }), 400

    except Exception as e:
        db.session.rollback()
        current_app.logger.error(f"Newsletter subscription error: {str(e)}")
        return jsonify({
            'success': False,
            'error': 'Failed to process subscription. Please try again.'
        }), 500


@newsletter_bp.route('/unsubscribe/<string:email>', methods=['POST'])
def unsubscribe(email):
    """Unsubscribe from newsletter"""
    try:
        # Find customer
        customer = Customer.query.filter_by(email=email).first()

        if not customer:
            return jsonify({
                'success': False,
                'error': 'Email not found in our records'
            }), 404

        # Find active subscription
        subscription = NewsletterSubscription.query.filter_by(
            customer_id=customer.id,
            is_active=True
        ).first()

        if not subscription:
            return jsonify({
                'success': True,
                'message': 'You are not currently subscribed'
            }), 200

        # Mark as unsubscribed
        subscription.is_active = False
        subscription.unsubscribed_at = datetime.utcnow()

        db.session.commit()

        return jsonify({
            'success': True,
            'message': 'Successfully unsubscribed from newsletter'
        }), 200

    except Exception as e:
        db.session.rollback()
        current_app.logger.error(f"Unsubscribe error: {str(e)}")
        return jsonify({
            'success': False,
            'error': 'Failed to unsubscribe. Please try again.'
        }), 500


@newsletter_bp.route('/preferences/<int:customer_id>', methods=['GET', 'PUT'])
def manage_preferences(customer_id):
    """Get or update newsletter preferences"""
    try:
        subscription = NewsletterSubscription.query.filter_by(
            customer_id=customer_id,
            is_active=True
        ).first()

        if not subscription:
            return jsonify({
                'success': False,
                'error': 'No active subscription found'
            }), 404

        if request.method == 'GET':
            return jsonify({
                'success': True,
                'preferences': subscription.preferences,
                'email': subscription.customer.email,
                'subscribed_at': subscription.subscribed_at.isoformat() if subscription.subscribed_at else None
            }), 200

        elif request.method == 'PUT':
            data = request.get_json()

            if 'preferences' in data and isinstance(data['preferences'], dict):
                # Update preferences
                subscription.preferences = {
                    **subscription.preferences,
                    **data['preferences']
                }
                db.session.commit()

                return jsonify({
                    'success': True,
                    'message': 'Preferences updated successfully',
                    'preferences': subscription.preferences
                }), 200

            return jsonify({
                'success': False,
                'error': 'Invalid preferences data'
            }), 400

    except Exception as e:
        db.session.rollback()
        current_app.logger.error(f"Preferences error: {str(e)}")
        return jsonify({
            'success': False,
            'error': 'Failed to update preferences'
        }), 500


@newsletter_bp.route('/stats', methods=['GET'])
def get_stats():
    """Get newsletter statistics"""
    try:
        total_subscribers = NewsletterSubscription.query.filter_by(is_active=True).count()
        confirmed_subscribers = NewsletterSubscription.query.filter_by(
            is_active=True,
            is_confirmed=True
        ).count()

        # Group by month
        from sqlalchemy import func
        monthly_stats = db.session.query(
            func.date_trunc('month', NewsletterSubscription.subscribed_at).label('month'),
            func.count().label('count')
        ).filter_by(is_active=True).group_by(
            func.date_trunc('month', NewsletterSubscription.subscribed_at)
        ).order_by('month').all()

        return jsonify({
            'success': True,
            'stats': {
                'total_subscribers': total_subscribers,
                'confirmed_subscribers': confirmed_subscribers,
                'monthly_subscriptions': [
                    {'month': month.strftime('%Y-%m'), 'count': count}
                    for month, count in monthly_stats
                ]
            }
        }), 200

    except Exception as e:
        current_app.logger.error(f"Stats error: {str(e)}")
        return jsonify({
            'success': False,
            'error': 'Failed to fetch statistics'
        }), 500