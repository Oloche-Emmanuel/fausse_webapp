import Navigation from './Navbar';


function Layout({ children }) {
    return (
        <div className="container">
            <Navigation />
            <main>{children}</main>
            <footer style={{
                textAlign: 'center',
                color: 'white',
                marginTop: '40px',
                padding: '20px'
            }}>
                <p>© 2025 FAUSSE Dev Team.</p>
            </footer>

        </div>
    );
}

export default Layout;