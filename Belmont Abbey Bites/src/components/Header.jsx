
import { NavLink, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import '../css/header.css';

function Header() {
    const { user, isAuthenticated, logout } = useAuth();
    const navigate = useNavigate();

    const handleLogout = () => {
        logout();
        navigate('/');
    };

    return (
        <header className="app-header">
            <h1 className="app-title">Belmont Abbey Bites</h1>

            <nav className="nav-menu">
                <NavLink
                    to="/"
                    end
                    className={({ isActive }) =>
                        `nav-link${isActive ? " active" : ""}`
                    }
                >
                    Home
                </NavLink>

                <NavLink
                    to="/favorites"
                    className={({ isActive }) =>
                        `nav-link${isActive ? " active" : ""}`
                    }
                >
                    Favorites
                </NavLink>

                {isAuthenticated ? (
                    <>
                        <span className="welcome-user">
                            Welcome, {user.username}!
                        </span>

                        <button
                            type="button"
                            className="logout-button"
                            onClick={handleLogout}
                        >
                            Logout
                        </button>
                    </>
                ) : (
                    <>
                        <NavLink
                            to="/login"
                            className={({ isActive }) =>
                                `nav-link${isActive ? " active" : ""}`
                            }
                        >
                            Login
                        </NavLink>

                        <NavLink
                            to="/register"
                            className={({ isActive }) =>
                                `nav-link${isActive ? " active" : ""}`
                            }
                        >
                            Register
                        </NavLink>
                    </>
                )}
            </nav>
        </header>
    );
}

export default Header;
