import React from 'react';
import { useSelector } from 'react-redux';
import { useParams, Link } from 'react-router-dom';
import '../../styles/Cards.css';

function PlayerDetail() {
  const { id } = useParams();
  const playerId = Number(id);

  const player = useSelector(state => state.players.players.find(p => p.id === playerId));
  const clubs = useSelector(state => state.clubs.clubs);
  const matchs = useSelector(state => state.matchs.matchs);

  if (!player) {
    return (
      <div className="app-container">
        <p>Joueur introuvable.</p>
        <Link to="/players" className="btn btn-outline">Retour</Link>
      </div>
    );
  }

  const club = clubs.find(c => c.id === player.clubId);
  const clubMatchsCount = matchs.filter(
    m => m.status === 'Terminé' && (m.homeClubId === player.clubId || m.awayClubId === player.clubId)
  ).length;

  return (
    <div className="app-container">
      <div className="page-header">
        <h1 className="page-title">{player.name}</h1>
        <Link to="/players" className="btn btn-outline">Retour aux joueurs</Link>
      </div>

      <div className="stats-grid">
        <div className="stat-box">
          <div className="stat-number">{clubMatchsCount}</div>
          <div className="stat-label">Matchs joués (club)</div>
        </div>
        <div className="stat-box pink-accent">
          <div className="stat-number">{player.age}</div>
          <div className="stat-label">Âge</div>
        </div>
      </div>

      <div className="detail-card">
        <div className="detail-row">
          <span className="detail-label">Nom complet :</span>
          <span>{player.name}</span>
        </div>
        <div className="detail-row">
          <span className="detail-label">Poste :</span>
          <span>{player.position}</span>
        </div>
        <div className="detail-row">
          <span className="detail-label">Club actuel :</span>
          <span>{club ? club.name : 'Sans club'}</span>
        </div>
      </div>
    </div>
  );
}

export default PlayerDetail;
