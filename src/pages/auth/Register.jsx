import React, { useState } from 'react';
import { useDispatch } from 'react-redux';
import { Link, useNavigate } from 'react-router-dom';
import { registerUser } from '../../redux/actions/authActions';
import '../../styles/Auth.css';

function Register() {
  const [nom, setNom] = useState('');
  const [prenom, setPrenom] = useState('');
  const [username, setUsername] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [error, setError] = useState('');

  const dispatch = useDispatch();
  const navigate = useNavigate();

  function handleSubmit(e) {
    e.preventDefault();

    if (password !== confirmPassword) {
      setError('Les mots de passe ne correspondent pas.');
      return;
    }

    const newUser = {
      nom: nom,
      prenom: prenom,
      username: username,
      email: email,
      password: password
    };

    dispatch(registerUser(newUser));
    navigate('/login');
  }

  return (
    <div className="auth-wrapper">
      <div className="auth-card">
        <h2 className="auth-title">Inscription</h2>
        <p className="auth-subtitle">Créer un compte administrateur</p>

        {error && <div className="error-msg">{error}</div>}

        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label>Nom</label>
            <input type="text" value={nom} onChange={e => setNom(e.target.value)} required />
          </div>

          <div className="form-group">
            <label>Prénom</label>
            <input type="text" value={prenom} onChange={e => setPrenom(e.target.value)} required />
          </div>

          <div className="form-group">
            <label>Nom utilisateur</label>
            <input type="text" value={username} onChange={e => setUsername(e.target.value)} required />
          </div>

          <div className="form-group">
            <label>Email</label>
            <input type="email" value={email} onChange={e => setEmail(e.target.value)} required />
          </div>

          <div className="form-group">
            <label>Mot de passe</label>
            <input type="password" value={password} onChange={e => setPassword(e.target.value)} required />
          </div>

          <div className="form-group">
            <label>Confirmation mot de passe</label>
            <input type="password" value={confirmPassword} onChange={e => setConfirmPassword(e.target.value)} required />
          </div>

          <button type="submit" className="btn btn-pink" style={{ width: '100%' }}>
            S'inscrire
          </button>
        </form>

        <div className="auth-switch">
          <Link to="/login">Déjà inscrit ? Se connecter</Link>
        </div>
      </div>
    </div>
  );
}

export default Register;
