import React, { useState } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { useNavigate, Link } from 'react-router-dom';
import { addMatch } from '../../redux/actions/matchActions';
import '../../styles/Forms.css';

function AddMatch() {
  const leagues = useSelector(state => state.leagues.leagues);
  const clubs = useSelector(state => state.clubs.clubs);

  const initialLeagueId = leagues.length > 0 ? leagues[0].id : 1;
  const [leagueId, setLeagueId] = useState(initialLeagueId);

  const leagueClubs = clubs.filter(c => c.leagueId === Number(leagueId));
  const [homeClubId, setHomeClubId] = useState(leagueClubs.length > 0 ? leagueClubs[0].id : '');
  const [awayClubId, setAwayClubId] = useState(leagueClubs.length > 1 ? leagueClubs[1].id : '');
  const [date, setDate] = useState('2026-12-01');

  const dispatch = useDispatch();
  const navigate = useNavigate();

  function handleLeagueChange(newLeagueId) {
    setLeagueId(newLeagueId);
    const filtered = clubs.filter(c => c.leagueId === Number(newLeagueId));
    setHomeClubId(filtered.length > 0 ? filtered[0].id : '');
    setAwayClubId(filtered.length > 1 ? filtered[1].id : '');
  }

  function handleSubmit(e) {
    e.preventDefault();
    const newMatch = {
      id: Date.now(),
      leagueId: Number(leagueId),
      homeClubId: Number(homeClubId),
      awayClubId: Number(awayClubId),
      date: date,
      homeScore: null,
      awayScore: null,
      status: 'À venir'
    };
    dispatch(addMatch(newMatch));
    navigate('/matchs');
  }

  return (
    <div className="app-container">
      <div className="page-header">
        <h1 className="page-title">Programmer un match</h1>
        <Link to="/matchs" className="btn btn-outline">Retour</Link>
      </div>

      <div className="form-card">
        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label>Championnat</label>
            <select value={leagueId} onChange={e => handleLeagueChange(e.target.value)}>
              {leagues.map(l => (
                <option key={l.id} value={l.id}>{l.name}</option>
              ))}
            </select>
          </div>

          <div className="form-group">
            <label>Club à domicile</label>
            <select value={homeClubId} onChange={e => setHomeClubId(e.target.value)} required>
              {leagueClubs.map(c => (
                <option key={c.id} value={c.id}>{c.name}</option>
              ))}
            </select>
          </div>

          <div className="form-group">
            <label>Club à l'extérieur</label>
            <select value={awayClubId} onChange={e => setAwayClubId(e.target.value)} required>
              {leagueClubs.map(c => (
                <option key={c.id} value={c.id}>{c.name}</option>
              ))}
            </select>
          </div>

          <div className="form-group">
            <label>Date du match</label>
            <input type="date" value={date} onChange={e => setDate(e.target.value)} required />
          </div>

          <div className="form-actions">
            <button type="submit" className="btn btn-primary">Créer le match</button>
            <Link to="/matchs" className="btn btn-outline">Annuler</Link>
          </div>
        </form>
      </div>
    </div>
  );
}

export default AddMatch;
