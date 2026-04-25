import './Navbar.css';
import book_shelf from '../../assets/book-shelf.png';
import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/useAuth.js';

export default function Navbar(){
    const [cartCount] = useState(0);
    const { user, logout } = useAuth();
    const navigate = useNavigate();

    function handleLogout() {
        logout();
        navigate('/');
    }

    return (
        <nav className='navbar-container'>
            <div className="navbar">
                <div className='navbar-logo'>
                    <span className='logo-icon'>📚</span>
                    <h1>Reader's Stop</h1>
                </div>

                <div className="nav-menu">
                    <ul>
                        <li><Link to="/" className='nav-link'>Home</Link></li>
                        <li><Link to="/books" className='nav-link'>My Library</Link></li>
                        <li><a href="#new" className='nav-link'>New Releases</a></li>
                        <li><a href="#about" className='nav-link'>About Us</a></li>
                    </ul>
                </div>

                <div className="nav-shelf">
                    {user ? (
                        <div className="nav-auth">
                            <span className="nav-greeting">Hi, {user.username}</span>
                            <button className="nav-auth-btn" onClick={handleLogout}>Logout</button>
                        </div>
                    ) : (
                        <div className="nav-auth">
                            <Link to="/login" className="nav-auth-btn nav-auth-btn--ghost">Login</Link>
                            <Link to="/signup" className="nav-auth-btn">Sign up</Link>
                        </div>
                    )}
                    <button className="shelf-btn" title="My Shelf">
                        <img src={book_shelf} alt="My Shelf" />
                        {cartCount > 0 && <span className='book-count'>{cartCount}</span>}
                    </button>
                </div>
            </div>
            <div className='navbar-divider'></div>
        </nav>
    )
}
