import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { useSelector } from 'react-redux';
import '../styles/Navbar.css';

function Navbar() {
  const location = useLocation();
  const user = useSelector(state => state.auth.user);

  if (location.pathname === '/login' || location.pathname === '/register') {
    return null;
  }

  return (
    <nav className="navbar">
      <div className="navbar-left">
        <Link to="/" className="navbar-brand">FIFA Manager</Link>
        <Link to="/about" className="nav-link">À propos</Link>
        <Link to="/leagues" className="nav-link">Championnats</Link>
        <Link to="/clubs" className="nav-link">Clubs</Link>
        <Link to="/matchs" className="nav-link">Matchs</Link>
        <Link to="/players" className="nav-link">Joueurs</Link>
      </div>

      <div className="navbar-right">
        {user && <span className="user-badge">{user.prenom} {user.nom}</span>}
        <Link to="/logout" className="logout-btn">Déconnexion</Link>
      </div>
    </nav>
  );
}

export default Navbar;
