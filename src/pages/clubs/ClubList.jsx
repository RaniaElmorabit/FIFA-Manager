import React, { useState } from 'react';
import { useSelector } from 'react-redux';
import { Link } from 'react-router-dom';
import '../../styles/Cards.css';

function ClubList() {
  const clubs = useSelector(state => state.clubs.clubs);
  const leagues = useSelector(state => state.leagues.leagues);
  const players = useSelector(state => state.players.players);

  const [selectedLeague, setSelectedLeague] = useState('all');
  const [minPlayers, setMinPlayers] = useState(0);
  const [sortOrder, setSortOrder] = useState('asc');

  function getLeagueName(leagueId) {
    const found = leagues.find(l => l.id === leagueId);
    return found ? found.name : 'Sans championnat';
  }

  function getPlayerCount(clubId) {
    return players.filter(p => p.clubId === clubId).length;
  }

  const filteredClubs = clubs
    .filter(club => {
      const matchLeague = selectedLeague === 'all' || club.leagueId === Number(selectedLeague);
      const matchPlayers = getPlayerCount(club.id) >= Number(minPlayers);
      return matchLeague && matchPlayers;
    })
    .sort((a, b) => {
      if (sortOrder === 'asc') return a.name.localeCompare(b.name);
      return b.name.localeCompare(a.name);
    });

  return (
    <div className="app-container">
      <div className="page-header">
        <div>
          <h1 className="page-title">Liste des clubs</h1>
          <span className="page-subtitle">Total : {filteredClubs.length} club(s)</span>
        </div>
        <Link to="/addclub" className="btn btn-primary">+ Ajouter un club</Link>
      </div>

      <div className="filter-bar">
        <select value={selectedLeague} onChange={e => setSelectedLeague(e.target.value)}>
          <option value="all">Tous les championnats</option>
          {leagues.map(l => (
            <option key={l.id} value={l.id}>{l.name}</option>
          ))}
        </select>

        <select value={minPlayers} onChange={e => setMinPlayers(e.target.value)}>
          <option value={0}>Nombre de joueurs : Tous</option>
          <option value={1}>Au moins 1 joueur</option>
          <option value={2}>Au moins 2 joueurs</option>
        </select>

        <select value={sortOrder} onChange={e => setSortOrder(e.target.value)}>
          <option value="asc">Trier par nom (A - Z)</option>
          <option value="desc">Trier par nom (Z - A)</option>
        </select>
      </div>

      <div className="cards-grid">
        {filteredClubs.map(club => (
          <div key={club.id} className="item-card pink-top">
            <div>
              <h3 className="card-title">{club.name}</h3>
              <p className="card-info">Pays : {club.country}</p>
              <p className="card-info">Championnat : {getLeagueName(club.leagueId)}</p>
              <span className="badge badge-pink">{getPlayerCount(club.id)} joueur(s)</span>
            </div>

            <div className="card-actions">
              <Link to={'/clubs/' + club.id + '/edit'} className="btn btn-pink">Modifier</Link>
              <Link to={'/clubs/' + club.id} className="btn btn-outline">Détail</Link>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default ClubList;
