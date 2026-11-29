import React, { useState } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { useNavigate, Link } from 'react-router-dom';
import { addClub } from '../../redux/actions/clubActions';
import '../../styles/Forms.css';

function AddClub() {
  const leagues = useSelector(state => state.leagues.leagues);

  const [name, setName] = useState('');
  const [country, setCountry] = useState('');
  const [leagueId, setLeagueId] = useState(leagues.length > 0 ? leagues[0].id : 1);

  const dispatch = useDispatch();
  const navigate = useNavigate();

  function handleSubmit(e) {
    e.preventDefault();
    const newClub = {
      id: Date.now(),
      name: name,
      country: country,
      leagueId: Number(leagueId)
    };
    dispatch(addClub(newClub));
    navigate('/clubs');
  }

  return (
    <div className="app-container">
      <div className="page-header">
        <h1 className="page-title">Ajouter un club</h1>
        <Link to="/clubs" className="btn btn-outline">Retour</Link>
      </div>

      <div className="form-card">
        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label>Nom du club</label>
            <input type="text" value={name} onChange={e => setName(e.target.value)} required />
          </div>

          <div className="form-group">
            <label>Pays</label>
            <input type="text" value={country} onChange={e => setCountry(e.target.value)} required />
          </div>

          <div className="form-group">
            <label>Championnat</label>
            <select value={leagueId} onChange={e => setLeagueId(e.target.value)}>
              {leagues.map(l => (
                <option key={l.id} value={l.id}>{l.name}</option>
              ))}
            </select>
          </div>

          <div className="form-actions">
            <button type="submit" className="btn btn-primary">Enregistrer</button>
            <Link to="/clubs" className="btn btn-outline">Annuler</Link>
          </div>
        </form>
      </div>
    </div>
  );
}

export default AddClub;
