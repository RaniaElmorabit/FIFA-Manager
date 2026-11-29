import React, { useState } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { updatePlayer } from '../../redux/actions/playerActions';
import '../../styles/Forms.css';

function EditPlayer() {
  const { id } = useParams();
  const playerId = Number(id);
  const existing = useSelector(state => state.players.players.find(p => p.id === playerId));
  const clubs = useSelector(state => state.clubs.clubs);

  const [name, setName] = useState(existing ? existing.name : '');
  const [position, setPosition] = useState(existing ? existing.position : 'Attaquant');
  const [age, setAge] = useState(existing ? existing.age : 22);
  const [clubId, setClubId] = useState(existing ? existing.clubId : 1);

  const dispatch = useDispatch();
  const navigate = useNavigate();

  if (!existing) {
    return (
      <div className="app-container">
        <p>Joueur introuvable.</p>
        <Link to="/players" className="btn btn-outline">Retour</Link>
      </div>
    );
  }

  function handleSubmit(e) {
    e.preventDefault();
    const updated = {
      ...existing,
      name: name,
      position: position,
      age: Number(age),
      clubId: Number(clubId)
    };
    dispatch(updatePlayer(updated));
    navigate('/players');
  }

  return (
    <div className="app-container">
      <div className="page-header">
        <h1 className="page-title">Modifier le joueur</h1>
        <Link to="/players" className="btn btn-outline">Retour</Link>
      </div>

      <div className="form-card">
        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label>Nom du joueur</label>
            <input type="text" value={name} onChange={e => setName(e.target.value)} required />
          </div>

          <div className="form-group">
            <label>Poste</label>
            <select value={position} onChange={e => setPosition(e.target.value)}>
              <option value="Attaquant">Attaquant</option>
              <option value="Milieu">Milieu</option>
              <option value="Défenseur">Défenseur</option>
              <option value="Gardien">Gardien</option>
            </select>
          </div>

          <div className="form-group">
            <label>Âge</label>
            <input type="number" value={age} onChange={e => setAge(e.target.value)} required />
          </div>

          <div className="form-group">
            <label>Club</label>
            <select value={clubId} onChange={e => setClubId(e.target.value)}>
              {clubs.map(c => (
                <option key={c.id} value={c.id}>{c.name}</option>
              ))}
            </select>
          </div>

          <div className="form-actions">
            <button type="submit" className="btn btn-pink">Mettre à jour</button>
            <Link to="/players" className="btn btn-outline">Annuler</Link>
          </div>
        </form>
      </div>
    </div>
  );
}

export default EditPlayer;
