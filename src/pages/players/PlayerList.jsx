import React, { useState } from 'react';
import { useSelector } from 'react-redux';
import { Link } from 'react-router-dom';
import '../../styles/Cards.css';

function PlayerList() {
  const players = useSelector(state => state.players.players);
  const clubs = useSelector(state => state.clubs.clubs);

  const [selectedPosition, setSelectedPosition] = useState('all');
  const [sortOrder, setSortOrder] = useState('asc');

  function getClubName(clubId) {
    const found = clubs.find(c => c.id === clubId);
    return found ? found.name : 'Sans club';
  }

  const filteredPlayers = players
    .filter(p => selectedPosition === 'all' || p.position === selectedPosition)
    .sort((a, b) => {
      if (sortOrder === 'asc') return a.name.localeCompare(b.name);
      return b.name.localeCompare(a.name);
    });

  return (
    <div className="app-container">
      <div className="page-header">
        <div>
          <h1 className="page-title">Liste des joueurs</h1>
          <span className="page-subtitle">Total : {filteredPlayers.length} joueur(s)</span>
        </div>
        <Link to="/addplayer" className="btn btn-primary">+ Ajouter un joueur</Link>
      </div>

      <div className="filter-bar">
        <select value={selectedPosition} onChange={e => setSelectedPosition(e.target.value)}>
          <option value="all">Tous les postes</option>
          <option value="Attaquant">Attaquant</option>
          <option value="Milieu">Milieu</option>
          <option value="Défenseur">Défenseur</option>
          <option value="Gardien">Gardien</option>
        </select>

        <select value={sortOrder} onChange={e => setSortOrder(e.target.value)}>
          <option value="asc">Trier par nom (A - Z)</option>
          <option value="desc">Trier par nom (Z - A)</option>
        </select>
      </div>

      <div className="cards-grid">
        {filteredPlayers.map(player => (
          <div key={player.id} className="item-card">
            <div>
              <h3 className="card-title">{player.name}</h3>
              <p className="card-info">Club : {getClubName(player.clubId)}</p>
              <p className="card-info">Âge : {player.age} ans</p>
              <span className="badge badge-violet">{player.position}</span>
            </div>

            <div className="card-actions">
              <Link to={'/players/' + player.id + '/edit'} className="btn btn-pink">Modifier</Link>
              <Link to={'/players/' + player.id} className="btn btn-outline">Détail</Link>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default PlayerList;
