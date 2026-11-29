import React, { useState } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { useNavigate, Link } from 'react-router-dom';
import { addPlayer } from '../../redux/actions/playerActions';
import '../../styles/Forms.css';

function AddPlayer() {
  const clubs = useSelector(state => state.clubs.clubs);

  const [name, setName] = useState('');
  const [position, setPosition] = useState('Attaquant');
  const [age, setAge] = useState(22);
  const [clubId, setClubId] = useState(clubs.length > 0 ? clubs[0].id : 1);

  const dispatch = useDispatch();
  const navigate = useNavigate();

  function handleSubmit(e) {
    e.preventDefault();
    const newPlayer = {
      id: Date.now(),
      name: name,
      position: position,
      age: Number(age),
      clubId: Number(clubId)
    };
    dispatch(addPlayer(newPlayer));
    navigate('/players');
  }

  return (
    <div className="app-container">
      <div className="page-header">
        <h1 className="page-title">Ajouter un joueur</h1>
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
            <button type="submit" className="btn btn-primary">Enregistrer</button>
            <Link to="/players" className="btn btn-outline">Annuler</Link>
          </div>
        </form>
      </div>
    </div>
  );
}

export default AddPlayer;
