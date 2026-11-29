import React, { useState } from 'react';
import { useDispatch } from 'react-redux';
import { useNavigate, Link } from 'react-router-dom';
import { addLeague } from '../../redux/actions/leagueActions';
import '../../styles/Forms.css';

function AddLeague() {
  const [name, setName] = useState('');
  const [country, setCountry] = useState('');
  const [season, setSeason] = useState('2026-27');
  const [year, setYear] = useState(2026);

  const dispatch = useDispatch();
  const navigate = useNavigate();

  function handleSubmit(e) {
    e.preventDefault();
    const newLeague = {
      id: Date.now(),
      name: name,
      country: country,
      season: season,
      year: Number(year),
      statistics: {
        matchs: 0,
        clubs: 0,
        status: 'active'
      }
    };
    dispatch(addLeague(newLeague));
    navigate('/leagues');
  }

  return (
    <div className="app-container">
      <div className="page-header">
        <h1 className="page-title">Ajouter un championnat</h1>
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
            <button type="submit" className="btn btn-primary">Enregistrer</button>
            <Link to="/leagues" className="btn btn-outline">Annuler</Link>
          </div>
        </form>
      </div>
    </div>
  );
}

export default AddLeague;
