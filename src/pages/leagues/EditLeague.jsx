import React, { useState } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { updateLeague } from '../../redux/actions/leagueActions';
import '../../styles/Forms.css';

function EditLeague() {
  const { id } = useParams();
  const leagueId = Number(id);
  const existing = useSelector(state => state.leagues.leagues.find(l => l.id === leagueId));

  const [name, setName] = useState(existing ? existing.name : '');
  const [country, setCountry] = useState(existing ? existing.country : '');
  const [season, setSeason] = useState(existing ? existing.season : '');
  const [year, setYear] = useState(existing ? existing.year : 2026);

  const dispatch = useDispatch();
  const navigate = useNavigate();

  if (!existing) {
    return (
      <div className="app-container">
        <p>Championnat introuvable.</p>
        <Link to="/leagues" className="btn btn-outline">Retour</Link>
      </div>
    );
  }

  function handleSubmit(e) {
    e.preventDefault();
    const updated = {
      ...existing,
      name: name,
      country: country,
      season: season,
      year: Number(year)
    };
    dispatch(updateLeague(updated));
    navigate('/leagues');
  }

  return (
    <div className="app-container">
      <div className="page-header">
        <h1 className="page-title">Modifier le championnat</h1>
        <Link to="/leagues" className="btn btn-outline">Retour</Link>
      </div>

      <div className="form-card">
        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label>Nom du championnat</label>
            <input type="text" value={name} onChange={e => setName(e.target.value)} required />
          </div>

          <div className="form-group">
            <label>Pays</label>
            <input type="text" value={country} onChange={e => setCountry(e.target.value)} required />
          </div>

          <div className="form-group">
            <label>Saison</label>
            <input type="text" value={season} onChange={e => setSeason(e.target.value)} required />
          </div>

          <div className="form-group">
            <label>Année</label>
            <input type="number" value={year} onChange={e => setYear(e.target.value)} required />
          </div>

          <div className="form-actions">
            <button type="submit" className="btn btn-pink">Mettre à jour</button>
            <Link to="/leagues" className="btn btn-outline">Annuler</Link>
          </div>
        </form>
      </div>
    </div>
  );
}

export default EditLeague;
