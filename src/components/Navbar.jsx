import { NavLink } from 'react-router-dom';

function Navbar() {
    return (
        <nav>
            <ul className="nav-links">
                <li>
                    <NavLink
                        to="/"
                        end
                        className={({ isActive }) => isActive ? 'active' : ''}
                    >
                        Home
                    </NavLink>
                </li>
                <li>
                    <NavLink
                        to="/menu"
                        end
                        className={({ isActive }) => isActive ? 'active' : ''}
                    >
                        Menu
                    </NavLink>
                </li>
                <li>
                    <NavLink
                        to="/reservations"
                        end
                        className={({ isActive }) => isActive ? 'active' : ''}
                    >
                        Reservations
                    </NavLink>
                </li>
                <li>
                    <NavLink
                        to="/gallery"
                        end
                        className={({ isActive }) => isActive ? 'active' : ''}
                    >
                        Gallery
                    </NavLink>
                </li>

                <li>
                    <NavLink
                        to="/contact"
                        className={({ isActive }) => isActive ? 'active' : ''}
                    >
                        Contact
                    </NavLink>
                </li>
                <li>
                    <NavLink
                        to="/about"
                        className={({ isActive }) => isActive ? 'active' : ''}
                    >
                        About
                    </NavLink>
                </li>



            </ul>
        </nav>
    );
}

export default Navbar;