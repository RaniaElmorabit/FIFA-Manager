import React from 'react';
import { useSelector } from 'react-redux';
import { useParams, Link } from 'react-router-dom';
import '../../styles/Cards.css';

function MatchDetail() {
  const { id } = useParams();
  const matchId = Number(id);

  const match = useSelector(state => state.matchs.matchs.find(m => m.id === matchId));
  const clubs = useSelector(state => state.clubs.clubs);
  const leagues = useSelector(state => state.leagues.leagues);

  if (!match) {
    return (
      <div className="app-container">
        <p>Match introuvable.</p>
        <Link to="/matchs" className="btn btn-outline">Retour</Link>
      </div>
    );
  }

  const homeClub = clubs.find(c => c.id === match.homeClubId);
  const awayClub = clubs.find(c => c.id === match.awayClubId);
  const league = leagues.find(l => l.id === match.leagueId);

  let winnerText = 'Match non joué';
  if (match.status === 'Terminé') {
    if (match.homeScore > match.awayScore) winnerText = homeClub ? homeClub.name : 'Domicile';
    else if (match.awayScore > match.homeScore) winnerText = awayClub ? awayClub.name : 'Extérieur';
    else winnerText = 'Match nul';
  }

  return (
    <div className="app-container">
      <div className="page-header">
        <h1 className="page-title">Détail du match</h1>
        <Link to="/matchs" className="btn btn-outline">Retour aux matchs</Link>
      </div>

      <div className="detail-card">
        <div className="detail-row">
          <span className="detail-label">Championnat :</span>
          <span>{league ? league.name + ' (' + league.country + ')' : 'Non défini'}</span>
        </div>
        <div className="detail-row">
          <span className="detail-label">Date :</span>
          <span>{match.date}</span>
        </div>
        <div className="detail-row">
          <span className="detail-label">Statut :</span>
          <span>{match.status}</span>
        </div>
        <div className="detail-row">
          <span className="detail-label">Club à domicile :</span>
          <span>{homeClub ? homeClub.name : 'Inconnu'} — Score : {match.status === 'Terminé' ? match.homeScore : 0}</span>
        </div>
        <div className="detail-row">
          <span className="detail-label">Club à l'extérieur :</span>
          <span>{awayClub ? awayClub.name : 'Inconnu'} — Score : {match.status === 'Terminé' ? match.awayScore : 0}</span>
        </div>
        <div className="detail-row">
          <span className="detail-label">Club gagnant :</span>
          <strong style={{ color: '#db2777' }}>{winnerText}</strong>
        </div>
      </div>
    </div>
  );
}

export default MatchDetail;
