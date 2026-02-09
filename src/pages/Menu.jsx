import { useState } from 'react';
import { Link } from 'react-router-dom';

function Menu() {
    // State for active category
    const [activeCategory, setActiveCategory] = useState('all');
    // State for cart (simplified)
    const [cartItems, setCartItems] = useState([]);

    // Menu data
    const menuItems = [
        {
            id: 1,
            name: "Truffle Arancini",
            description: "Crispy risotto balls with black truffle and mozzarella, served with truffle aioli",
            price: "$14",
            category: "appetizers",
            spicy: false,
            vegetarian: true,
            popular: true
        },
        {
            id: 2,
            name: "Burrata & Heirloom Tomatoes",
            description: "Fresh burrata cheese with seasonal heirloom tomatoes, basil oil, and balsamic reduction",
            price: "$16",
            category: "appetizers",
            spicy: false,
            vegetarian: true,
            popular: false
        },
        {
            id: 3,
            name: "Spicy Tuna Tartare",
            description: "Fresh ahi tuna with avocado, cucumber, chili oil, and wonton crisps",
            price: "$18",
            category: "appetizers",
            spicy: true,
            vegetarian: false,
            popular: true
        },
        {
            id: 4,
            name: "Black Truffle Risotto",
            description: "Arborio rice cooked with black truffle, parmesan, and white wine",
            price: "$28",
            category: "mains",
            spicy: false,
            vegetarian: true,
            popular: true
        },
        {
            id: 5,
            name: "Wagyu Beef Tenderloin",
            description: "8oz A5 Wagyu with potato purée, seasonal vegetables, and red wine reduction",
            price: "$95",
            category: "mains",
            spicy: false,
            vegetarian: false,
            popular: false
        },
        {
            id: 6,
            name: "Pan-Seared Chilean Sea Bass",
            description: "With saffron broth, baby potatoes, and grilled asparagus",
            price: "$42",
            category: "mains",
            spicy: false,
            vegetarian: false,
            popular: true
        },
        {
            id: 7,
            name: "Spicy Lobster Pasta",
            description: "Homemade tagliatelle with lobster, cherry tomatoes, and Calabrian chili",
            price: "$38",
            category: "mains",
            spicy: true,
            vegetarian: false,
            popular: false
        },
        {
            id: 8,
            name: "Tiramisu",
            description: "Classic Italian dessert with espresso-soaked ladyfingers and mascarpone cream",
            price: "$12",
            category: "desserts",
            spicy: false,
            vegetarian: true,
            popular: true
        },
        {
            id: 9,
            name: "Chocolate Lava Cake",
            description: "Warm chocolate cake with molten center, served with vanilla bean ice cream",
            price: "$14",
            category: "desserts",
            spicy: false,
            vegetarian: true,
            popular: false
        },
        {
            id: 10,
            name: "Seasonal Sorbet Trio",
            description: "Three scoops of house-made seasonal sorbets",
            price: "$10",
            category: "desserts",
            spicy: false,
            vegetarian: true,
            popular: false
        }
    ];

    // Filter items by category
    const filteredItems = activeCategory === 'all'
        ? menuItems
        : menuItems.filter(item => item.category === activeCategory);

    // Add to cart function
    const addToCart = (item) => {
        setCartItems(prev => [...prev, item]);
        alert(`Added ${item.name} to cart!`);
    };

    // Calculate cart total
    const cartTotal = cartItems.reduce((total, item) => {
        const price = parseFloat(item.price.replace('$', ''));
        return total + price;
    }, 0);

    return (
        <div className="page">
            {/* Hero Section */}
            <div style={{
                textAlign: 'center',
                marginBottom: '40px',
                padding: '30px',
                background: 'linear-gradient(135deg, rgba(102, 126, 234, 0.1) 0%, rgba(118, 75, 162, 0.1) 100%)',
                borderRadius: '20px'
            }}>
                <h1 style={{
                    fontSize: '3em',
                    marginBottom: '10px',
                    background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
                    WebkitBackgroundClip: 'text',
                    WebkitTextFillColor: 'transparent'
                }}>
                    Our Menu 🍽️
                </h1>
                <p style={{ fontSize: '1.2em', color: '#666', maxWidth: '600px', margin: '0 auto' }}>
                    Discover our carefully crafted dishes made with the finest ingredients
                </p>
            </div>

            {/* Category Filter */}
            <div style={{ marginBottom: '30px' }}>
                <div style={{
                    display: 'flex',
                    flexWrap: 'wrap',
                    gap: '10px',
                    justifyContent: 'center',
                    marginBottom: '20px'
                }}>
                    {['all', 'appetizers', 'mains', 'desserts'].map(category => (
                        <button
                            key={category}
                            onClick={() => setActiveCategory(category)}
                            style={{
                                background: activeCategory === category
                                    ? 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)'
                                    : 'white',
                                color: activeCategory === category ? 'white' : '#667eea',
                                border: `2px solid ${activeCategory === category ? 'transparent' : '#667eea'}`,
                                padding: '10px 20px',
                                borderRadius: '25px',
                                cursor: 'pointer',
                                transition: 'all 0.3s ease',
                                textTransform: 'capitalize',
                                fontWeight: '500'
                            }}
                        >
                            {category === 'all' ? 'All Items' : category}
                        </button>
                    ))}
                </div>

                {/* Cart Summary */}
                <div style={{
                    background: '#f8f9fa',
                    padding: '15px 25px',
                    borderRadius: '15px',
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                    marginBottom: '20px'
                }}>
                    <div>
                        <span style={{ fontWeight: 'bold', color: '#333' }}>🛒 Your Order:</span>
                        <span style={{ marginLeft: '10px', color: '#666' }}>
              {cartItems.length} item{cartItems.length !== 1 ? 's' : ''}
            </span>
                    </div>
                    <div style={{ fontWeight: 'bold', color: '#667eea', fontSize: '1.2em' }}>
                        Total: ${cartTotal.toFixed(2)}
                    </div>
                    {cartItems.length > 0 && (
                        <button
                            onClick={() => alert('Order placed! Your food will be ready in 20 minutes.')}
                            style={{
                                background: '#28a745',
                                color: 'white',
                                border: 'none',
                                padding: '8px 20px',
                                borderRadius: '25px',
                                cursor: 'pointer',
                                fontWeight: 'bold'
                            }}
                        >
                            Place Order
                        </button>
                    )}
                </div>
            </div>

            {/* Menu Items Grid */}
            <div style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fill, minmax(350px, 1fr))',
                gap: '30px',
                marginBottom: '40px'
            }}>
                {filteredItems.map(item => (
                    <div key={item.id} style={{
                        background: 'white',
                        borderRadius: '15px',
                        padding: '25px',
                        boxShadow: '0 5px 15px rgba(0,0,0,0.1)',
                        transition: 'transform 0.3s ease',
                        border: item.popular ? '2px solid #ffd700' : '1px solid #eaeaea',
                        position: 'relative',
                        display: 'flex',
                        flexDirection: 'column'
                    }}>
                        {/* Popular badge */}
                        {item.popular && (
                            <div style={{
                                position: 'absolute',
                                top: '-10px',
                                right: '20px',
                                background: '#ffd700',
                                color: '#333',
                                padding: '5px 15px',
                                borderRadius: '15px',
                                fontSize: '0.8em',
                                fontWeight: 'bold'
                            }}>
                                🔥 Popular
                            </div>
                        )}

                        {/* Item header */}
                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '15px' }}>
                            <h3 style={{
                                fontSize: '1.3em',
                                color: '#333',
                                margin: 0,
                                flex: 1
                            }}>
                                {item.name}
                            </h3>
                            <span style={{
                                fontSize: '1.4em',
                                fontWeight: 'bold',
                                color: '#667eea',
                                marginLeft: '15px'
                            }}>
                {item.price}
              </span>
                        </div>

                        {/* Description */}
                        <p style={{
                            color: '#666',
                            lineHeight: '1.6',
                            marginBottom: '20px',
                            flex: 1
                        }}>
                            {item.description}
                        </p>

                        {/* Tags */}
                        <div style={{ display: 'flex', gap: '10px', marginBottom: '20px' }}>
                            {item.spicy && (
                                <span style={{
                                    background: '#ffeaea',
                                    color: '#d63031',
                                    padding: '5px 12px',
                                    borderRadius: '15px',
                                    fontSize: '0.85em',
                                    display: 'flex',
                                    alignItems: 'center',
                                    gap: '5px'
                                }}>
                  🌶️ Spicy
                </span>
                            )}
                            {item.vegetarian && (
                                <span style={{
                                    background: '#eaffea',
                                    color: '#27ae60',
                                    padding: '5px 12px',
                                    borderRadius: '15px',
                                    fontSize: '0.85em',
                                    display: 'flex',
                                    alignItems: 'center',
                                    gap: '5px'
                                }}>
                  🌿 Vegetarian
                </span>
                            )}
                            <span style={{
                                background: '#eaf2ff',
                                color: '#667eea',
                                padding: '5px 12px',
                                borderRadius: '15px',
                                fontSize: '0.85em',
                                textTransform: 'capitalize'
                            }}>
                {item.category}
              </span>
                        </div>

                        {/* Add to cart button */}
                        <button
                            onClick={() => addToCart(item)}
                            style={{
                                background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
                                color: 'white',
                                border: 'none',
                                padding: '12px',
                                borderRadius: '10px',
                                cursor: 'pointer',
                                fontWeight: 'bold',
                                fontSize: '1em',
                                transition: 'all 0.3s ease',
                                display: 'flex',
                                alignItems: 'center',
                                justifyContent: 'center',
                                gap: '10px'
                            }}
                        >
                            <span>+ Add to Order</span>
                        </button>
                    </div>
                ))}
            </div>

            {/* Specials Section */}
            <div style={{
                background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
                color: 'white',
                padding: '30px',
                borderRadius: '20px',
                marginBottom: '30px'
            }}>
                <h2 style={{ textAlign: 'center', marginBottom: '20px' }}>🎉 Daily Special</h2>
                <div style={{ textAlign: 'center' }}>
                    <h3 style={{ fontSize: '1.5em', marginBottom: '10px' }}>Chef's Tasting Menu</h3>
                    <p style={{ marginBottom: '15px', opacity: '0.9' }}>
                        5-course culinary journey featuring seasonal ingredients
                    </p>
                    <div style={{ fontSize: '1.3em', fontWeight: 'bold' }}>
                        $85 per person
                    </div>
                    <button
                        onClick={() => alert('Reservation made for Chef\'s Tasting Menu!')}
                        style={{
                            background: 'white',
                            color: '#667eea',
                            border: 'none',
                            padding: '12px 30px',
                            borderRadius: '25px',
                            cursor: 'pointer',
                            fontWeight: 'bold',
                            marginTop: '20px',
                            transition: 'all 0.3s ease'
                        }}
                    >
                        Reserve Now
                    </button>
                </div>
            </div>

            {/* Additional Info */}
            <div style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))',
                gap: '20px',
                marginBottom: '30px'
            }}>
                <div style={{
                    background: '#f8f9fa',
                    padding: '20px',
                    borderRadius: '15px',
                    textAlign: 'center'
                }}>
                    <div style={{ fontSize: '2em', marginBottom: '10px' }}>🥗</div>
                    <h4>Dietary Options</h4>
                    <p style={{ fontSize: '0.9em', color: '#666' }}>
                        Vegetarian, vegan, and gluten-free options available
                    </p>
                </div>
                <div style={{
                    background: '#f8f9fa',
                    padding: '20px',
                    borderRadius: '15px',
                    textAlign: 'center'
                }}>
                    <div style={{ fontSize: '2em', marginBottom: '10px' }}>👨‍🍳</div>
                    <h4>Chef's Recommendations</h4>
                    <p style={{ fontSize: '0.9em', color: '#666' }}>
                        Try our popular dishes marked with 🔥
                    </p>
                </div>
                <div style={{
                    background: '#f8f9fa',
                    padding: '20px',
                    borderRadius: '15px',
                    textAlign: 'center'
                }}>
                    <div style={{ fontSize: '2em', marginBottom: '10px' }}>🕒</div>
                    <h4>Serving Hours</h4>
                    <p style={{ fontSize: '0.9em', color: '#666' }}>
                        Dinner: 5 PM - 11 PM<br />
                        Weekend Brunch: 10 AM - 3 PM
                    </p>
                </div>
            </div>

            {/* Navigation Links */}
            <div style={{ display: 'flex', gap: '20px', justifyContent: 'center' }}>
                <Link to="/" className="btn">
                    ← Back to Home
                </Link>
                <button
                    onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
                    className="btn"
                    style={{ background: '#6c757d' }}
                >
                    ↑ Back to Top
                </button>
                <Link to="/contact" className="btn">
                    Make Reservation →
                </Link>
            </div>
        </div>
    );
}

export default Menu;