import smtplib
from email.mime.text import MIMEText
from email.mime.multipart import MIMEMultipart
from datetime import datetime
from typing import Dict, Any, Optional
import os
from database import db
from models import EmailLog


class EmailService:
    def __init__(self, app):
        self.app = app
        self.config = app.config

    def send_email(self, to_email: str, subject: str, html_content: str,
                   text_content: Optional[str] = None, template_name: Optional[str] = None) -> bool:
        """
        Send an email and log the attempt
        """
        msg = MIMEMultipart('alternative')
        msg['Subject'] = subject
        msg['From'] = self.config['MAIL_USERNAME']
        msg['To'] = to_email

        # Attach both HTML and plain text versions
        if text_content:
            msg.attach(MIMEText(text_content, 'plain'))
        msg.attach(MIMEText(html_content, 'html'))

        try:
            with smtplib.SMTP(self.config['MAIL_SERVER'], self.config['MAIL_PORT']) as server:
                if self.config['MAIL_USE_TLS']:
                    server.starttls()
                server.login(self.config['MAIL_USERNAME'], self.config['MAIL_PASSWORD'])
                server.send_message(msg)

            # Log successful email
            self._log_email(to_email, subject, template_name, 'sent')
            return True

        except Exception as e:
            # Log failed email
            self._log_email(to_email, subject, template_name, 'failed', str(e))
            self.app.logger.error(f"Failed to send email to {to_email}: {str(e)}")
            return False

    def _log_email(self, recipient: str, subject: str, template: str,
                   status: str, error_message: Optional[str] = None):
        """Log email sending attempt to database"""
        with self.app.app_context():
            email_log = EmailLog(
                recipient=recipient,
                subject=subject,
                template=template,
                status=status,
                error_message=error_message
            )
            db.session.add(email_log)
            db.session.commit()

    def send_reservation_confirmation(self, reservation_data: Dict[str, Any]) -> bool:
        """Send reservation confirmation email"""
        subject = f"Reservation Confirmed - #{reservation_data['confirmation_number']}"

        html_content = f"""
        <!DOCTYPE html>
        <html>
        <head>
            <style>
                body {{ font-family: Arial, sans-serif; line-height: 1.6; color: #333; }}
                .container {{ max-width: 600px; margin: 0 auto; padding: 20px; }}
                .header {{ background: linear-gradient(135deg, #667eea 0%, #764ba2 100%); 
                         color: white; padding: 20px; text-align: center; border-radius: 10px 10px 0 0; }}
                .content {{ background: #f8f9fa; padding: 30px; border-radius: 0 0 10px 10px; }}
                .details {{ background: white; padding: 20px; border-radius: 8px; margin: 20px 0; }}
                .detail-row {{ display: flex; margin-bottom: 10px; }}
                .detail-label {{ font-weight: bold; width: 150px; }}
                .confirmation-number {{ font-size: 24px; font-weight: bold; color: #667eea; 
                                      text-align: center; margin: 20px 0; }}
                .footer {{ text-align: center; margin-top: 30px; color: #666; font-size: 12px; }}
            </style>
        </head>
        <body>
            <div class="container">
                <div class="header">
                    <h1>Reservation Confirmed!</h1>
                    <p>Thank you for choosing Epicurean Elegance</p>
                </div>
                <div class="content">
                    <div class="confirmation-number">
                        #{reservation_data['confirmation_number']}
                    </div>

                    <div class="details">
                        <div class="detail-row">
                            <div class="detail-label">Name:</div>
                            <div>{reservation_data['contact_name']}</div>
                        </div>
                        <div class="detail-row">
                            <div class="detail-label">Date & Time:</div>
                            <div>{reservation_data['reservation_date']} at {reservation_data['reservation_time']}</div>
                        </div>
                        <div class="detail-row">
                            <div class="detail-label">Guests:</div>
                            <div>{reservation_data['number_of_guests']} people</div>
                        </div>
                        {f'<div class="detail-row"><div class="detail-label">Occasion:</div><div>{reservation_data["occasion"]}</div></div>' if reservation_data.get('occasion') else ''}
                        {f'<div class="detail-row"><div class="detail-label">Special Requests:</div><div>{reservation_data["special_requests"]}</div></div>' if reservation_data.get('special_requests') else ''}
                    </div>

                    <div style="background: #fff3cd; padding: 15px; border-radius: 8px; margin: 20px 0;">
                        <strong>📋 Important Information:</strong>
                        <ul>
                            <li>Please arrive 10 minutes before your reservation time</li>
                            <li>Cancellation policy: 48 hours notice required</li>
                            <li>Dress code: Smart casual</li>
                        </ul>
                    </div>

                    <p style="text-align: center;">
                        Need to make changes? Call us at (555) 123-4567<br>
                        or email reservations@epicureanelegance.com
                    </p>
                </div>
                <div class="footer">
                    <p>Epicurean Elegance | 123 Gourmet Street | (555) 123-4567</p>
                    <p>© 2024 Epicurean Elegance. All rights reserved.</p>
                </div>
            </div>
        </body>
        </html>
        """

        text_content = f"""
        RESERVATION CONFIRMED - #{reservation_data['confirmation_number']}

        Thank you for choosing Epicurean Elegance!

        Reservation Details:
        Name: {reservation_data['contact_name']}
        Date: {reservation_data['reservation_date']}
        Time: {reservation_data['reservation_time']}
        Guests: {reservation_data['number_of_guests']} people
        {f"Occasion: {reservation_data['occasion']}" if reservation_data.get('occasion') else ""}

        Important Information:
        - Please arrive 10 minutes before your reservation time
        - Cancellation policy: 48 hours notice required
        - Dress code: Smart casual

        Need to make changes? Call us at (555) 123-4567
        or email reservations@epicureanelegance.com

        Epicurean Elegance | 123 Gourmet Street
        © 2024 Epicurean Elegance. All rights reserved.
        """

        return self.send_email(
            reservation_data['contact_email'],
            subject,
            html_content,
            text_content,
            'reservation_confirmation'
        )

    def send_newsletter_welcome(self, subscriber_data: Dict[str, Any]) -> bool:
        """Send welcome email to new newsletter subscribers"""
        subject = "Welcome to Epicurean Elegance Newsletter! 🍽️"

        html_content = f"""
        <!DOCTYPE html>
        <html>
        <head>
            <style>
                body {{ font-family: Arial, sans-serif; line-height: 1.6; color: #333; }}
                .container {{ max-width: 600px; margin: 0 auto; padding: 20px; }}
                .header {{ background: linear-gradient(135deg, #667eea 0%, #764ba2 100%); 
                         color: white; padding: 30px; text-align: center; border-radius: 10px 10px 0 0; }}
                .content {{ background: #f8f9fa; padding: 30px; border-radius: 0 0 10px 10px; }}
                .welcome-offer {{ background: white; padding: 25px; border-radius: 8px; margin: 20px 0; 
                                text-align: center; border: 2px dashed #667eea; }}
                .offer-code {{ font-size: 28px; font-weight: bold; color: #764ba2; margin: 15px 0; }}
                .benefits {{ margin: 25px 0; }}
                .benefit-item {{ display: flex; align-items: center; margin-bottom: 10px; }}
                .benefit-icon {{ margin-right: 10px; font-size: 20px; }}
                .footer {{ text-align: center; margin-top: 30px; color: #666; font-size: 12px; }}
            </style>
        </head>
        <body>
            <div class="container">
                <div class="header">
                    <h1>Welcome Aboard! 🎉</h1>
                    <p>Thank you for subscribing to our culinary newsletter</p>
                </div>
                <div class="content">
                    <p>Dear {subscriber_data.get('name', 'Food Enthusiast')},</p>

                    <p>We're thrilled to have you join our community of food lovers! Get ready for:</p>

                    <div class="benefits">
                        <div class="benefit-item">
                            <div class="benefit-icon">🎁</div>
                            <div>Exclusive member discounts and offers</div>
                        </div>
                        <div class="benefit-item">
                            <div class="benefit-icon">✨</div>
                            <div>First access to new menu items and seasonal specials</div>
                        </div>
                        <div class="benefit-item">
                            <div class="benefit-icon">🎉</div>
                            <div>Invites to special events and wine tastings</div>
                        </div>
                        <div class="benefit-item">
                            <div class="benefit-icon">👨‍🍳</div>
                            <div>Chef's recipes and cooking tips</div>
                        </div>
                    </div>

                    <div class="welcome-offer">
                        <h2>Your Welcome Gift!</h2>
                        <p>Enjoy <strong>10% OFF</strong> your first visit to Epicurean Elegance</p>
                        <div class="offer-code">WELCOME10</div>
                        <p>Present this code when making your reservation or at checkout</p>
                        <p style="font-size: 12px; color: #666;">Valid for 30 days. One use per customer.</p>
                    </div>

                    <div style="background: #e7f3ff; padding: 15px; border-radius: 8px; margin: 20px 0;">
                        <strong>📱 Stay Connected:</strong>
                        <p>Follow us on social media for daily updates and behind-the-scenes content!</p>
                    </div>

                    <p>To ensure you receive our emails, please add <strong>newsletter@epicureanelegance.com</strong> to your contacts.</p>

                    <p style="text-align: center;">
                        <a href="{self.config.get('UNSUBSCRIBE_URL', '#')}" style="color: #667eea; text-decoration: none;">
                            Unsubscribe or update preferences
                        </a>
                    </p>
                </div>
                <div class="footer">
                    <p>Epicurean Elegance | 123 Gourmet Street | (555) 123-4567</p>
                    <p>© 2024 Epicurean Elegance. All rights reserved.</p>
                </div>
            </div>
        </body>
        </html>
        """

        text_content = f"""
        WELCOME TO EPICUREAN ELEGANCE NEWSLETTER!

        Dear {subscriber_data.get('name', 'Food Enthusiast')},

        Thank you for subscribing to our culinary newsletter! We're excited to share our passion for fine dining with you.

        As a subscriber, you'll receive:
        - Exclusive member discounts and offers
        - First access to new menu items and seasonal specials
        - Invites to special events and wine tastings
        - Chef's recipes and cooking tips

        YOUR WELCOME GIFT:
        Enjoy 10% OFF your first visit!
        Use code: WELCOME10

        Valid for 30 days. One use per customer.

        Stay Connected:
        Follow us on social media for daily updates!

        To ensure you receive our emails, please add newsletter@epicureanelegance.com to your contacts.

        Unsubscribe or update preferences: {self.config.get('UNSUBSCRIBE_URL', '#')}

        Epicurean Elegance | 123 Gourmet Street | (555) 123-4567
        © 2024 Epicurean Elegance. All rights reserved.
        """

        return self.send_email(
            subscriber_data['email'],
            subject,
            html_content,
            text_content,
            'newsletter_welcome'
        )