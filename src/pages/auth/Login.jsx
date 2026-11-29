import React, { useState } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { Link, useNavigate } from 'react-router-dom';
import { loginSuccess } from '../../redux/actions/authActions';
import '../../styles/Auth.css';

function Login() {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  const users = useSelector(state => state.auth.users);
  const dispatch = useDispatch();
  const navigate = useNavigate();

  function handleSubmit(e) {
    e.preventDefault();
    const foundUser = users.find(
      u => u.username === username && u.password === password
    );

    if (foundUser) {
      setError('');
      dispatch(loginSuccess(foundUser));
      navigate('/');
    } else {
      setError("login ou mot de passe n'est pas valide");
    }
  }

  return (
    <div className="auth-wrapper">
      <div className="auth-card">
        <h2 className="auth-title">FIFA Manager</h2>
        <p className="auth-subtitle">Connectez-vous à votre espace</p>

        {error && <div className="error-msg">{error}</div>}

        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label>Nom utilisateur</label>
            <input
              type="text"
              value={username}
              onChange={e => setUsername(e.target.value)}
              placeholder="Ex: rania"
              required
            />
          </div>

          <div className="form-group">
            <label>Mot de passe</label>
            <input
              type="password"
              value={password}
              onChange={e => setPassword(e.target.value)}
              placeholder="Ex: 123"
              required
            />
          </div>

          <button type="submit" className="btn btn-primary" style={{ width: '100%' }}>
            Se connecter
          </button>
        </form>

        <div className="auth-switch">
          <Link to="/register">
            Si vous n'êtes pas inscrit, inscrivez-vous maintenant !!!
          </Link>
        </div>
      </div>
    </div>
  );
}

export default Login;
