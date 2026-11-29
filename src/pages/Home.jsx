import React from 'react';
import { useSelector } from 'react-redux';
import { Link } from 'react-router-dom';
import '../styles/Cards.css';

function Home() {
  const leagues = useSelector(state => state.leagues.leagues);
  const clubs = useSelector(state => state.clubs.clubs);
  const players = useSelector(state => state.players.players);
  const matchs = useSelector(state => state.matchs.matchs);

  const upcomingMatchs = matchs.filter(m => m.status === 'À venir').slice(0, 5);

  function getClubName(id) {
    const found = clubs.find(c => c.id === id);
    return found ? found.name : 'Inconnu';
  }

  return (
    <div className="app-container">
      <div className="page-header">
        <h1 className="page-title">Tableau de bord</h1>
        <span className="page-subtitle">Vue d'ensemble de la fédération</span>
      </div>

      <div className="stats-grid">
        <div className="stat-box">
          <div className="stat-number">{leagues.length}</div>
          <div className="stat-label">Championnats</div>
        </div>
        <div className="stat-box pink-accent">
          <div className="stat-number">{clubs.length}</div>
          <div className="stat-label">Clubs enregistrés</div>
        </div>
        <div className="stat-box">
          <div className="stat-number">{upcomingMatchs.length}</div>
          <div className="stat-label">Matchs à venir</div>
        </div>
        <div className="stat-box pink-accent">
          <div className="stat-number">{players.length}</div>
          <div className="stat-label">Joueurs</div>
        </div>
      </div>

      <div className="page-header">
        <h2 className="page-title" style={{ fontSize: '1.3rem' }}>Prochains matchs (Top 5)</h2>
        <Link to="/matchs" className="btn btn-outline">Voir tous les matchs</Link>
      </div>

      <div className="cards-grid">
        {upcomingMatchs.map(match => (
          <div key={match.id} className="item-card pink-top">
            <div>
              <div className="card-title">
                {getClubName(match.homeClubId)} vs {getClubName(match.awayClubId)}
              </div>
              <p className="card-info">Date : {match.date}</p>
              <span className="badge badge-pink">{match.status}</span>
            </div>
            <div className="card-actions">
              <Link to={'/matchs/' + match.id} className="btn btn-outline">Détails</Link>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Home;
