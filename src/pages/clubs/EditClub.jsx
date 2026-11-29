import React, { useState } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { updateClub } from '../../redux/actions/clubActions';
import '../../styles/Forms.css';

function EditClub() {
  const { id } = useParams();
  const clubId = Number(id);
  const existing = useSelector(state => state.clubs.clubs.find(c => c.id === clubId));
  const leagues = useSelector(state => state.leagues.leagues);

  const [name, setName] = useState(existing ? existing.name : '');
  const [country, setCountry] = useState(existing ? existing.country : '');
  const [leagueId, setLeagueId] = useState(existing ? existing.leagueId : 1);

  const dispatch = useDispatch();
  const navigate = useNavigate();

  if (!existing) {
    return (
      <div className="app-container">
        <p>Club introuvable.</p>
        <Link to="/clubs" className="btn btn-outline">Retour</Link>
      </div>
    );
  }

  function handleSubmit(e) {
    e.preventDefault();
    const updated = {
      ...existing,
      name: name,
      country: country,
      leagueId: Number(leagueId)
    };
    dispatch(updateClub(updated));
    navigate('/clubs');
  }

  return (
    <div className="app-container">
      <div className="page-header">
        <h1 className="page-title">Modifier le club</h1>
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
            <button type="submit" className="btn btn-pink">Mettre à jour</button>
            <Link to="/clubs" className="btn btn-outline">Annuler</Link>
          </div>
        </form>
      </div>
    </div>
  );
}

export default EditClub;
