import logo from './logo.svg';
import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom';
import Home from './pages/Home';
import Menu from './pages/Menu';
import Reservations from './pages/Reservations';
import Gallery from './pages/Gallery';
import AboutUs from './pages/AboutUs';
import Contact from './pages/Contact';
import Layout from "./components/Layout";
import NotFound from "./pages/NotFound";



// --- Main App Component ---

function App() {
    return (
        // 1. The Router component wraps the entire application
        <Router>
            <Layout>
                {/* 4. Routes: This is where the page content changes based on the URL */}
                <Routes>
                    {/* Exact path for Home */}
                    <Route path="/" element={<Home />} />
                    <Route path="/home" element={<Home />} />

                    {/* Other pages */}
                    <Route path="/menu" element={<Menu />} />
                    <Route path="/reservations" element={<Reservations />} />
                    <Route path="/gallery" element={<Gallery />} />
                    <Route path="/about" element={<AboutUs />} />
                    <Route path="/contact" element={<Contact />} />

                    {/* 5. Wildcard (*): Handles any URL that doesn't match the above */}
                    <Route path="*" element={<NotFound />} />
                </Routes>
            </Layout>

        </Router>

    );
}


export default App;