from flask import Flask, jsonify
from flask_cors import CORS
from config import config
from database import db, init_db
from routes.newsletter_routes import newsletter_bp
from routes.reservation_routes import reservation_bp
from routes.menu_routes import menu_bp
from routes.customer_routes import customer_bp


def create_app():
    app = Flask(__name__)
    app.config.from_object(config)

    # Enable CORS
    CORS(app, origins=config.CORS_ORIGINS)

    # Initialize database
    db.init_app(app)

    # Create tables (in development)
    with app.app_context():
        db.create_all()
        print("Database tables created successfully")

    # Register blueprints
    app.register_blueprint(newsletter_bp)
    app.register_blueprint(reservation_bp)
    app.register_blueprint(menu_bp)
    app.register_blueprint(customer_bp)

    # Health check endpoint
    @app.route('/api/health', methods=['GET'])
    def health_check():
        return jsonify({
            'status': 'healthy',
            'service': 'Restaurant API',
            'version': '1.0.0',
            'database': 'connected' if db.session.bind else 'disconnected'
        }), 200

    # Error handlers
    @app.errorhandler(404)
    def not_found(error):
        return jsonify({
            'success': False,
            'error': 'Resource not found'
        }), 404

    @app.errorhandler(500)
    def internal_error(error):
        return jsonify({
            'success': False,
            'error': 'Internal server error'
        }), 500

    return app


if __name__ == '__main__':
    app = create_app()
    app.run(debug=config.DEBUG, host='0.0.0.0', port=5000)