from flask import Blueprint, request, jsonify, current_app
from database import db
from models import MenuItem

menu_bp = Blueprint('menu', __name__, url_prefix='/api/menu')


@menu_bp.route('/items', methods=['GET'])
def get_menu_items():
    """Get all menu items with optional filtering"""
    try:
        # Get query parameters
        category = request.args.get('category')
        available = request.args.get('available', 'true').lower() == 'true'
        vegetarian = request.args.get('vegetarian')
        vegan = request.args.get('vegan')

        # Build query
        query = MenuItem.query

        if category:
            query = query.filter_by(category=category)

        if available:
            query = query.filter_by(is_available=True)

        if vegetarian and vegetarian.lower() == 'true':
            query = query.filter_by(is_vegetarian=True)

        if vegan and vegan.lower() == 'true':
            query = query.filter_by(is_vegan=True)

        # Order by display order and category
        items = query.order_by(
            MenuItem.category,
            MenuItem.display_order,
            MenuItem.name
        ).all()

        # Group by category for frontend
        menu_by_category = {}
        for item in items:
            if item.category not in menu_by_category:
                menu_by_category[item.category] = []
            menu_by_category[item.category].append(item.to_dict())

        return jsonify({
            'success': True,
            'menu_items': menu_by_category,
            'count': len(items),
            'categories': list(menu_by_category.keys())
        }), 200

    except Exception as e:
        current_app.logger.error(f"Menu items error: {str(e)}")
        return jsonify({
            'success': False,
            'error': 'Failed to fetch menu items'
        }), 500


@menu_bp.route('/items/<int:item_id>', methods=['GET'])
def get_menu_item(item_id):
    """Get specific menu item"""
    try:
        item = MenuItem.query.get(item_id)

        if not item:
            return jsonify({
                'success': False,
                'error': 'Menu item not found'
            }), 404

        return jsonify({
            'success': True,
            'menu_item': item.to_dict()
        }), 200

    except Exception as e:
        current_app.logger.error(f"Menu item error: {str(e)}")
        return jsonify({
            'success': False,
            'error': 'Failed to fetch menu item'
        }), 500


@menu_bp.route('/categories', methods=['GET'])
def get_categories():
    """Get all menu categories"""
    try:
        # Get distinct categories
        categories = db.session.query(
            MenuItem.category
        ).distinct().order_by(
            MenuItem.category
        ).all()

        # Count items per category
        category_counts = {}
        for category in categories:
            count = MenuItem.query.filter_by(
                category=category[0],
                is_available=True
            ).count()
            category_counts[category[0]] = count

        return jsonify({
            'success': True,
            'categories': [
                {
                    'name': category[0],
                    'count': category_counts.get(category[0], 0)
                }
                for category in categories
            ]
        }), 200

    except Exception as e:
        current_app.logger.error(f"Categories error: {str(e)}")
        return jsonify({
            'success': False,
            'error': 'Failed to fetch categories'
        }), 500


@menu_bp.route('/popular', methods=['GET'])
def get_popular_items():
    """Get popular menu items"""
    try:
        popular_items = MenuItem.query.filter_by(
            is_popular=True,
            is_available=True
        ).order_by(
            MenuItem.display_order
        ).limit(8).all()

        return jsonify({
            'success': True,
            'popular_items': [item.to_dict() for item in popular_items]
        }), 200

    except Exception as e:
        current_app.logger.error(f"Popular items error: {str(e)}")
        return jsonify({
            'success': False,
            'error': 'Failed to fetch popular items'
        }), 500