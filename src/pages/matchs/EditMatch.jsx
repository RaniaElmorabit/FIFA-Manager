import React, { useState } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { updateMatch } from '../../redux/actions/matchActions';
import '../../styles/Forms.css';

function EditMatch() {
  const { id } = useParams();
  const matchId = Number(id);
  const existing = useSelector(state => state.matchs.matchs.find(m => m.id === matchId));
  const clubs = useSelector(state => state.clubs.clubs);

  const [homeScore, setHomeScore] = useState(existing && existing.homeScore !== null ? existing.homeScore : 0);
  const [awayScore, setAwayScore] = useState(existing && existing.awayScore !== null ? existing.awayScore : 0);
  const [status, setStatus] = useState(existing ? existing.status : 'À venir');
  const [date, setDate] = useState(existing ? existing.date : '');

  const dispatch = useDispatch();
  const navigate = useNavigate();

  if (!existing) {
    return (
      <div className="app-container">
        <p>Match introuvable.</p>
        <Link to="/matchs" className="btn btn-outline">Retour</Link>
      </div>
    );
  }

  const homeClub = clubs.find(c => c.id === existing.homeClubId);
  const awayClub = clubs.find(c => c.id === existing.awayClubId);

  function handleSubmit(e) {
    e.preventDefault();
    const updated = {
      ...existing,
      date: date,
      status: status,
      homeScore: status === 'Terminé' ? Number(homeScore) : null,
      awayScore: status === 'Terminé' ? Number(awayScore) : null
    };
    dispatch(updateMatch(updated));
    navigate('/matchs');
  }

  return (
    <div className="app-container">
      <div className="page-header">
        <h1 className="page-title">
          Modifier : {homeClub ? homeClub.name : 'Domicile'} vs {awayClub ? awayClub.name : 'Extérieur'}
        </h1>
        <Link to="/matchs" className="btn btn-outline">Retour</Link>
      </div>

      <div className="form-card">
        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label>Date</label>
            <input type="date" value={date} onChange={e => setDate(e.target.value)} required />
          </div>

          <div className="form-group">
            <label>Statut</label>
            <select value={status} onChange={e => setStatus(e.target.value)}>
              <option value="À venir">À venir</option>
              <option value="Terminé">Terminé</option>
            </select>
          </div>

          <div className="form-group">
            <label>Score {homeClub ? homeClub.name : 'Domicile'}</label>
            <input type="number" min="0" value={homeScore} onChange={e => setHomeScore(e.target.value)} />
          </div>

          <div className="form-group">
            <label>Score {awayClub ? awayClub.name : 'Extérieur'}</label>
            <input type="number" min="0" value={awayScore} onChange={e => setAwayScore(e.target.value)} />
          </div>

          <div className="form-actions">
            <button type="submit" className="btn btn-pink">Enregistrer le résultat</button>
            <Link to="/matchs" className="btn btn-outline">Annuler</Link>
          </div>
        </form>
      </div>
    </div>
  );
}

export default EditMatch;
