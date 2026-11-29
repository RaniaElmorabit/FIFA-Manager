import React, { useState } from 'react';
import { useSelector } from 'react-redux';
import { Link } from 'react-router-dom';
import '../../styles/Cards.css';

function LeagueList() {
  const leagues = useSelector(state => state.leagues.leagues);
  const [searchCountry, setSearchCountry] = useState('');
  const [sortOrder, setSortOrder] = useState('asc');

  const filteredLeagues = leagues
    .filter(l => l.country.toLowerCase().includes(searchCountry.toLowerCase()))
    .sort((a, b) => {
      if (sortOrder === 'asc') return a.name.localeCompare(b.name);
      return b.name.localeCompare(a.name);
    });

  return (
    <div className="app-container">
      <div className="page-header">
        <div>
          <h1 className="page-title">Liste des championnats</h1>
          <span className="page-subtitle">Total : {filteredLeagues.length} championnat(s)</span>
        </div>
        <Link to="/addLeague" className="btn btn-primary">+ Ajouter un championnat</Link>
      </div>

      <div className="filter-bar">
        <input
          type="text"
          placeholder="Filtrer par pays..."
          value={searchCountry}
          onChange={e => setSearchCountry(e.target.value)}
        />
        <select value={sortOrder} onChange={e => setSortOrder(e.target.value)}>
          <option value="asc">Trier par nom (A - Z)</option>
          <option value="desc">Trier par nom (Z - A)</option>
        </select>
      </div>

      <div className="cards-grid">
        {filteredLeagues.map(league => (
          <div key={league.id} className="item-card">
            <div>
              <h3 className="card-title">{league.name}</h3>
              <p className="card-info">Pays : {league.country}</p>
              <p className="card-info">Saison : {league.season}</p>
              <span className="badge badge-violet">Année {league.year}</span>
            </div>

            <div className="card-actions">
              <Link to={'/leagues/' + league.id + '/edit'} className="btn btn-pink">Modifier</Link>
              <Link to={'/leagues/' + league.id} className="btn btn-outline">Détail</Link>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default LeagueList;
