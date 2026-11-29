import React from 'react';
import { useSelector } from 'react-redux';
import { useParams, Link } from 'react-router-dom';
import '../../styles/Cards.css';

function ClubDetail() {
  const { id } = useParams();
  const clubId = Number(id);

  const club = useSelector(state => state.clubs.clubs.find(c => c.id === clubId));
  const leagues = useSelector(state => state.leagues.leagues);
  const clubPlayers = useSelector(state => state.players.players.filter(p => p.clubId === clubId));
  const matchs = useSelector(state => state.matchs.matchs);

  if (!club) {
    return (
      <div className="app-container">
        <p>Club introuvable.</p>
        <Link to="/clubs" className="btn btn-outline">Retour</Link>
      </div>
    );
  }

  const league = leagues.find(l => l.id === club.leagueId);
  const playedMatchs = matchs.filter(
    m => m.status === 'Terminé' && (m.homeClubId === clubId || m.awayClubId === clubId)
  );
  const wonMatchs = playedMatchs.filter(
    m =>
      (m.homeClubId === clubId && m.homeScore > m.awayScore) ||
      (m.awayClubId === clubId && m.awayScore > m.homeScore)
  );

  return (
    <div className="app-container">
      <div className="page-header">
        <h1 className="page-title">{club.name}</h1>
        <Link to="/clubs" className="btn btn-outline">Retour aux clubs</Link>
      </div>

      <div className="stats-grid">
        <div className="stat-box">
          <div className="stat-number">{clubPlayers.length}</div>
          <div className="stat-label">Joueurs</div>
        </div>
        <div className="stat-box pink-accent">
          <div className="stat-number">{playedMatchs.length}</div>
          <div className="stat-label">Matchs joués</div>
        </div>
        <div className="stat-box">
          <div className="stat-number">{wonMatchs.length}</div>
          <div className="stat-label">Matchs gagnés</div>
        </div>
      </div>

      <div className="detail-card">
        <div className="detail-row">
          <span className="detail-label">Nom du club :</span>
          <span>{club.name}</span>
        </div>
        <div className="detail-row">
          <span className="detail-label">Pays :</span>
          <span>{club.country}</span>
        </div>
        <div className="detail-row">
          <span className="detail-label">Championnat :</span>
          <span>{league ? league.name : 'Non défini'}</span>
        </div>
      </div>

      <h2 className="page-title" style={{ fontSize: '1.25rem', marginBottom: '14px' }}>
        Effectif du club
      </h2>
      <div className="cards-grid">
        {clubPlayers.map(player => (
          <div key={player.id} className="item-card">
            <div>
              <h3 className="card-title">{player.name}</h3>
              <p className="card-info">Poste : {player.position}</p>
              <p className="card-info">Âge : {player.age} ans</p>
            </div>
            <div className="card-actions">
              <Link to={'/players/' + player.id} className="btn btn-outline">Voir joueur</Link>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default ClubDetail;
