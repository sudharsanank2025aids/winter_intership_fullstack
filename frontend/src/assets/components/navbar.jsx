import { NavLink } from 'react-router-dom';

const Navbar = () => (
  <nav className="app-navbar" aria-label="Main navigation">
    <NavLink to="/">Home</NavLink>
    <NavLink to="/about">About</NavLink>
    <NavLink to="/service">Service</NavLink>
    <NavLink to="/products">Products</NavLink>
    <NavLink to="/contact">Contact</NavLink>
    <NavLink to="/tasks">Tasks</NavLink>
  </nav>
);

export default Navbar;
