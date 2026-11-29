
import { Link, NavLink, useNavigate } from 'react-router-dom'
import { clearCurrentAccount } from '../data/demoData.js'

export default function Navbar({ theme, toggleTheme }) {

    const navigate = useNavigate()

    const logout = () => {
        clearCurrentAccount()
        localStorage.removeItem('bank-admin')
        navigate('/login', { replace: true })
    }

    const handleAdminClick = (e) => {
        e.preventDefault()

        const isAdmin = localStorage.getItem('bank-admin') === 'true'

        if (isAdmin) {
            navigate('/admin/dashboard')
        } else {
            navigate('/admin')
        }
    }

    const navClass = ({ isActive }) =>
        `nav-link ${isActive ? 'active' : ''}`

    return (

        <nav className="navbar navbar-expand-lg sticky-top">

            <div className="container">

                {/* BRAND */}

                <Link to="/" className="navbar-brand d-flex align-items-center">

                    <img
                        src="/city-bank-logo.png"
                        alt="City Bank - Banking Made Simple"
                        className="brand-logo"
                    />

                </Link>

                {/* MOBILE TOGGLE */}

                <button
                    className="navbar-toggler"
                    type="button"
                    data-bs-toggle="collapse"
                    data-bs-target="#bankNavbar"
                    aria-controls="bankNavbar"
                    aria-expanded="false"
                    aria-label="Toggle navigation"
                >
                    <span className="navbar-toggler-icon"></span>
                </button>

                {/* NAVIGATION LINKS */}

                <div className="collapse navbar-collapse" id="bankNavbar">

                    <div className="navbar-nav ms-auto align-items-lg-center gap-lg-2">

                        <NavLink to="/" end className={navClass}>
                            Home
                        </NavLink>

                        <NavLink to="/dashboard" className={navClass}>
                            Dashboard
                        </NavLink>

                        <NavLink to="/login" className={navClass}>
                            Login
                        </NavLink>

                        <NavLink to="/register" className={navClass}>
                            Register
                        </NavLink>

                        <NavLink
                            to="/admin"
                            className={navClass}
                            onClick={handleAdminClick}
                        >
                            Admin
                        </NavLink>

                        {/* THEME BUTTON */}

                        <button
                            type="button"
                            className="theme-toggle"
                            onClick={toggleTheme}
                            title="Change theme"
                        >
                            <i className={`bi ${theme === 'light' ? 'bi-moon-stars-fill' : 'bi-sun-fill'}`}></i>

                            <span>
                                {theme === 'light' ? 'Dark Mode' : 'Light Mode'}
                            </span>
                        </button>

                        {/* LOGOUT BUTTON */}

                        <button
                            type="button"
                            className="logout-btn"
                            onClick={logout}
                        >
                            <i className="bi bi-box-arrow-right"></i>
                            <span>Logout</span>
                        </button>

                    </div>

                </div>

            </div>

            <style>{`

                /* NAVBAR */

                .navbar {
                    background: ${theme === 'light' ? '#FFFFFF' : '#111B2D'};
                    padding: 14px 0;
                    border-bottom: 2px solid ${theme === 'light' ? '#C6A45C' : '#806A40'};
                    box-shadow: 0 3px 15px rgba(16, 28, 53, 0.09);
                    z-index: 1000;
                    transition: all .25s ease;
                }

                /* BRAND */

                .navbar-brand {
                    text-decoration: none;
                    background: #FFFFFF;
                    padding: 5px 10px;
                    border-radius: 8px;
                    display: inline-flex;
                    align-items: center;
                    min-height: 48px;
                }

                .brand-logo {
                    height: 43px;
                    width: auto;
                    max-width: 180px;
                    object-fit: contain;
                    display: block;
                }

                /* NAV LINKS */

                .navbar .nav-link {
                    color: ${theme === 'light' ? '#596273' : '#D8DCE5'};
                    font-weight: 600;
                    font-size: 14px;
                    padding: 10px 13px !important;
                    border-radius: 9px;
                    transition: all .25s ease;
                }

                .navbar .nav-link:hover,
                .navbar .nav-link.active {
                    color: ${theme === 'light' ? '#80652F' : '#E3CB96'};
                    background: ${theme === 'light' ? '#F3EBD9' : '#302B24'};
                }

                /* THEME BUTTON */

                .theme-toggle {
                    display: inline-flex;
                    align-items: center;
                    justify-content: center;
                    gap: 8px;
                    padding: 10px 14px;
                    border-radius: 10px;
                    font-size: 13px;
                    font-weight: 700;
                    cursor: pointer;
                    transition: all .25s ease;
                    color: ${theme === 'light' ? '#80652F' : '#E3CB96'};
                    background: ${theme === 'light' ? '#F3EBD9' : '#302B24'};
                    border: 1px solid ${theme === 'light' ? '#E2D2AF' : '#665536'};
                }

                .theme-toggle:hover {
                    background: ${theme === 'light' ? '#E8D9B9' : '#403725'};
                    transform: translateY(-1px);
                }

                /* LOGOUT BUTTON */

                .logout-btn {
                    display: inline-flex;
                    align-items: center;
                    justify-content: center;
                    gap: 8px;
                    padding: 10px 17px;
                    border-radius: 10px;
                    font-size: 13px;
                    font-weight: 700;
                    cursor: pointer;
                    color: #FFFFFF;
                    background: #101C35;
                    border: 1px solid #C6A45C;
                    box-shadow: 0 4px 10px rgba(16, 28, 53, 0.16);
                    transition: all .25s ease;
                }

                .logout-btn:hover {
                    color: #101C35;
                    background: #C6A45C;
                    border-color: #C6A45C;
                    transform: translateY(-2px);
                    box-shadow: 0 6px 14px rgba(198, 164, 92, 0.25);
                }

                .logout-btn:active {
                    transform: scale(0.97);
                }

                /* MOBILE TOGGLER */

                .navbar-toggler {
                    border: 1px solid ${theme === 'light' ? '#C6A45C' : '#806A40'};
                    border-radius: 8px;
                    padding: 7px 10px;
                }

                .navbar-toggler:focus {
                    box-shadow: 0 0 0 3px rgba(198, 164, 92, 0.20);
                }

                .navbar-toggler-icon {
                    ${theme === 'dark' ? 'filter: invert(1);' : ''}
                }

                /* MOBILE NAVBAR */

                @media (max-width: 991px) {

                    .navbar-nav {
                        align-items: stretch !important;
                        padding: 15px 0 5px;
                    }

                    .navbar .nav-link {
                        padding: 11px 13px !important;
                    }

                    .theme-toggle,
                    .logout-btn {
                        margin-top: 8px;
                        width: 100%;
                    }

                }

            `}</style>

        </nav>

    )
}
