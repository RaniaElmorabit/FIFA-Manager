import React from 'react';
import { useSelector } from 'react-redux';
import { useParams, Link } from 'react-router-dom';
import '../../styles/Cards.css';

function LeagueDetail() {
  const { id } = useParams();
  const leagueId = Number(id);

  const league = useSelector(state => state.leagues.leagues.find(l => l.id === leagueId));
  const clubs = useSelector(state => state.clubs.clubs.filter(c => c.leagueId === leagueId));
  const matchs = useSelector(state => state.matchs.matchs.filter(m => m.leagueId === leagueId));

  if (!league) {
    return (
      <div className="app-container">
        <p>Championnat introuvable.</p>
        <Link to="/leagues" className="btn btn-outline">Retour</Link>
      </div>
    );
  }

  return (
    <div className="app-container">
      <div className="page-header">
        <h1 className="page-title">{league.name}</h1>
        <Link to="/leagues" className="btn btn-outline">Retour aux championnats</Link>
      </div>

      <div className="stats-grid">
        <div className="stat-box">
          <div className="stat-number">{clubs.length}</div>
          <div className="stat-label">Clubs dans ce championnat</div>
        </div>
        <div className="stat-box pink-accent">
          <div className="stat-number">{matchs.length}</div>
          <div className="stat-label">Matchs programmés</div>
        </div>
      </div>

      <div className="detail-card">
        <div className="detail-row">
          <span className="detail-label">Nom du championnat :</span>
          <span>{league.name}</span>
        </div>
        <div className="detail-row">
          <span className="detail-label">Pays :</span>
          <span>{league.country}</span>
        </div>
        <div className="detail-row">
          <span className="detail-label">Saison :</span>
          <span>{league.season} ({league.year})</span>
        </div>
      </div>
    </div>
  );
}

export default LeagueDetail;
