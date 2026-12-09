import { useState } from 'react';
import { NavLink } from 'react-router-dom';
import useAuth from '../../context/useAuth.js';

const Navbar = () => {
  const { user, status, logout } = useAuth();
  const [error, setError] = useState('');

  const handleLogout = async () => {
    setError('');
    try {
      await logout();
    } catch (logoutError) {
      setError(logoutError instanceof Error ? logoutError.message : 'Unable to log out.');
    }
  };

  return (
    <>
      <nav className="app-navbar" aria-label="Main navigation">
        {status === 'authenticated' ? (
          <>
            <NavLink to="/">Home</NavLink>
            <NavLink to="/tasks">Tasks</NavLink>
            <NavLink to="/ai">AI</NavLink>
            <NavLink to="/chat">Chat</NavLink>
            <NavLink to="/about">About</NavLink>
            <NavLink to="/service">Service</NavLink>
            <NavLink to="/products">Products</NavLink>
            <NavLink to="/contact">Contact</NavLink>
            <span className="navbar-user">{user?.name}</span>
            <button className="navbar-logout" type="button" onClick={handleLogout}>
              Logout
            </button>
          </>
        ) : status === 'guest' ? (
          <>
            <NavLink to="/login">Login</NavLink>
            <NavLink to="/register">Register</NavLink>
          </>
        ) : null}
      </nav>
      {error && <p className="navbar-error" role="alert">{error}</p>}
    </>
  );
};

export default Navbar;
