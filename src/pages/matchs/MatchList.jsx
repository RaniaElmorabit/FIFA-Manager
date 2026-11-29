import React, { useState } from 'react';
import { useSelector } from 'react-redux';
import { Link } from 'react-router-dom';
import '../../styles/Cards.css';

function MatchList() {
  const matchs = useSelector(state => state.matchs.matchs);
  const clubs = useSelector(state => state.clubs.clubs);

  const [statusFilter, setStatusFilter] = useState('all');
  const [sortOrder, setSortOrder] = useState('asc');

  function getClubName(id) {
    const found = clubs.find(c => c.id === id);
    return found ? found.name : 'Inconnu';
  }

  const filteredMatchs = matchs
    .filter(m => statusFilter === 'all' || m.status === statusFilter)
    .sort((a, b) => {
      if (sortOrder === 'asc') return a.date.localeCompare(b.date);
      return b.date.localeCompare(a.date);
    });

  return (
    <div className="app-container">
      <div className="page-header">
        <div>
          <h1 className="page-title">Liste des matchs</h1>
          <span className="page-subtitle">Total : {filteredMatchs.length} match(s)</span>
        </div>
        <Link to="/addMatch" className="btn btn-primary">+ Ajouter un match</Link>
      </div>

      <div className="filter-bar">
        <select value={statusFilter} onChange={e => setStatusFilter(e.target.value)}>
          <option value="all">Tous les statuts</option>
          <option value="À venir">À venir</option>
          <option value="Terminé">Terminé</option>
        </select>

        <select value={sortOrder} onChange={e => setSortOrder(e.target.value)}>
          <option value="asc">Date (Plus ancien → Récent)</option>
          <option value="desc">Date (Récent → Plus ancien)</option>
        </select>
      </div>

      <div className="cards-grid">
        {filteredMatchs.map(match => (
          <div key={match.id} className="item-card pink-top">
            <div>
              <h3 className="card-title">
                {getClubName(match.homeClubId)} vs {getClubName(match.awayClubId)}
              </h3>
              <p className="card-info">Date : {match.date}</p>
              {match.status === 'Terminé' && (
                <p className="card-info" style={{ fontWeight: '700', color: '#6d28d9' }}>
                  Score : {match.homeScore} - {match.awayScore}
                </p>
              )}
              <span className={match.status === 'Terminé' ? 'badge badge-violet' : 'badge badge-pink'}>
                {match.status}
              </span>
            </div>

            <div className="card-actions">
              <Link to={'/matchs/' + match.id + '/edit'} className="btn btn-pink">Modifier</Link>
              <Link to={'/matchs/' + match.id} className="btn btn-outline">Détail</Link>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default MatchList;
