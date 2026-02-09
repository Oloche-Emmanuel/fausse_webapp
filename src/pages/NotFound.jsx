import { Link } from 'react-router-dom';

function NotFound() {
    return (
        <div className="page" style={{ textAlign: 'center' }}>
            <h1 style={{ fontSize: '4em', marginBottom: '20px' }}>404 🚫</h1>
            <h2>Page Not Found</h2>
            <p style={{ margin: '20px 0' }}>
                Oops! The page you're looking for doesn't exist or has been moved.
            </p>

            <div style={{ margin: '40px 0' }}>
                <p>Here are some helpful links instead:</p>
                <div style={{ display: 'flex', justifyContent: 'center', gap: '15px', marginTop: '20px' }}>
                    <Link to="/" className="btn">Home Page</Link>
                    <Link to="/about" className="btn">About Page</Link>
                    <Link to="/contact" className="btn">Contact Page</Link>
                </div>
            </div>

            <div style={{ marginTop: '40px', padding: '20px', background: '#f5f5f5', borderRadius: '10px', display: 'inline-block' }}>
                <p>Error Code: 404_PAGE_NOT_FOUND</p>
            </div>
        </div>
    );
}

export default NotFound;