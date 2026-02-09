import re
from datetime import datetime, date, time
from dateutil.parser import parse
from typing import Optional, Dict, Any
from email_validator import validate_email, EmailNotValidError


class ValidationError(Exception):
    def __init__(self, message, field=None):
        self.message = message
        self.field = field
        super().__init__(self.message)


class ReservationValidator:
    @staticmethod
    def validate_email(email: str) -> str:
        try:
            validated = validate_email(email, check_deliverability=False)
            return validated.email
        except EmailNotValidError as e:
            raise ValidationError(str(e), 'email')

    @staticmethod
    def validate_phone(phone: str) -> str:
        # Remove all non-digit characters
        digits = re.sub(r'\D', '', phone)

        if len(digits) < 10:
            raise ValidationError('Phone number must have at least 10 digits', 'phone')

        # Format as (XXX) XXX-XXXX
        formatted = f"({digits[:3]}) {digits[3:6]}-{digits[6:]}"
        return formatted

    @staticmethod
    def validate_date(reservation_date: str) -> date:
        try:
            parsed_date = parse(reservation_date).date()

            # Check if date is in the past
            if parsed_date < date.today():
                raise ValidationError('Reservation date cannot be in the past', 'reservation_date')

            # Check if date is within 3 months
            max_date = date.today().replace(month=date.today().month + 3)
            if parsed_date > max_date:
                raise ValidationError('Reservations can only be made up to 3 months in advance', 'reservation_date')

            return parsed_date
        except ValueError as e:
            raise ValidationError('Invalid date format', 'reservation_date')

    @staticmethod
    def validate_time(reservation_time: str) -> time:
        try:
            # Parse time in HH:MM format
            if ':' not in reservation_time:
                raise ValidationError('Invalid time format. Use HH:MM', 'reservation_time')

            hours, minutes = map(int, reservation_time.split(':'))

            if not (0 <= hours <= 23):
                raise ValidationError('Hours must be between 0 and 23', 'reservation_time')
            if not (0 <= minutes <= 59):
                raise ValidationError('Minutes must be between 0 and 59', 'reservation_time')

            # Check if time is within business hours
            parsed_time = time(hours, minutes)

            # Business hours: 17:00 to 22:00
            opening_time = time(17, 0)
            closing_time = time(22, 0)

            if not (opening_time <= parsed_time <= closing_time):
                raise ValidationError(
                    f'Reservations are available between {opening_time.strftime("%H:%M")} and {closing_time.strftime("%H:%M")}',
                    'reservation_time')

            return parsed_time
        except ValueError as e:
            raise ValidationError('Invalid time format. Use HH:MM', 'reservation_time')

    @staticmethod
    def validate_reservation_data(data: Dict[str, Any]) -> Dict[str, Any]:
        validated_data = {}

        # Required fields
        required_fields = ['email', 'phone', 'name', 'reservation_date', 'reservation_time', 'guests']
        for field in required_fields:
            if field not in data or not str(data[field]).strip():
                raise ValidationError(f'{field.replace("_", " ").title()} is required', field)

        # Validate email
        validated_data['email'] = ReservationValidator.validate_email(data['email'])

        # Validate phone
        validated_data['phone'] = ReservationValidator.validate_phone(data['phone'])

        # Validate name
        name = str(data['name']).strip()
        if len(name) < 2:
            raise ValidationError('Name must be at least 2 characters long', 'name')
        validated_data['name'] = name

        # Validate date
        validated_data['reservation_date'] = ReservationValidator.validate_date(data['reservation_date'])

        # Validate time
        validated_data['reservation_time'] = ReservationValidator.validate_time(data['reservation_time'])

        # Validate number of guests
        try:
            guests = int(data['guests'])
            if guests < 1:
                raise ValidationError('Number of guests must be at least 1', 'guests')
            if guests > 20:
                raise ValidationError('Maximum 20 guests per reservation. For larger parties, please call us.',
                                      'guests')
            validated_data['guests'] = guests
        except ValueError:
            raise ValidationError('Invalid number of guests', 'guests')

        # Optional fields
        optional_fields = ['occasion', 'special_requests', 'table_preference']
        for field in optional_fields:
            if field in data:
                validated_data[field] = str(data[field]).strip()

        return validated_data


class NewsletterValidator:
    @staticmethod
    def validate_subscription_data(data: Dict[str, Any]) -> Dict[str, Any]:
        validated_data = {}

        # Validate email
        if 'email' not in data or not data['email']:
            raise ValidationError('Email is required', 'email')

        validated_data['email'] = ReservationValidator.validate_email(data['email'])

        # Validate name (optional)
        if 'name' in data and data['name']:
            name = str(data['name']).strip()
            if len(name) >= 2:
                validated_data['name'] = name

        # Validate preferences
        default_preferences = {
            'promotions': True,
            'events': True,
            'menu_updates': False,
            'special_offers': True
        }

        if 'preferences' in data and isinstance(data['preferences'], dict):
            validated_preferences = default_preferences.copy()
            for key in default_preferences.keys():
                if key in data['preferences']:
                    validated_preferences[key] = bool(data['preferences'][key])
            validated_data['preferences'] = validated_preferences
        else:
            validated_data['preferences'] = default_preferences

        return validated_data