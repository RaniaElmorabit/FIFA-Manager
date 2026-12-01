import { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { Link, useNavigate, useParams } from "react-router-dom";
import { editPlayer } from "../../redux/actions/playerActions";

export default function EditPlayerPage() {
  const { id } = useParams();
  const player = useSelector((state) =>
    state.players.items.find((p) => String(p.id) === String(id))
  );
  const clubs = useSelector((state) => state.clubs.items);

  const [name, setName] = useState(player ? player.name || "" : "");
  const [position, setPosition] = useState(player ? player.position || "" : "");
  const [age, setAge] = useState(player ? player.age || "" : "");
  const [club, setClub] = useState(player ? player.club || "" : "");
  const [photo, setPhoto] = useState(player ? player.photo || "" : "");

  const dispatch = useDispatch();
  const navigate = useNavigate();

  if (!player) {
    return (
      <div>
        <p>Joueur introuvable.</p>
        <Link to="/players">Retour aux joueurs</Link>
      </div>
    );
  }

  const handleSubmit = (e) => {
    e.preventDefault();

    dispatch(
      editPlayer({
        ...player,
        name,
        position,
        age: age ? Number(age) : "",
        club,
        photo,
      })
    );

    navigate("/players");
  };

  return (
    <div>
      <h1>Modifier un joueur</h1>

      <Link to="/players">Retour aux joueurs</Link>

      <form onSubmit={handleSubmit}>
        <div>
          <label>Nom du joueur : </label>
          <input
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            required
          />
        </div>

        <div>
          <label>Poste : </label>
          <select
            value={position}
            onChange={(e) => setPosition(e.target.value)}
            required
          >
            <option value="">Choisir un poste</option>
            <option value="Attaquant">Attaquant</option>
            <option value="Milieu">Milieu</option>
            <option value="Défenseur">Défenseur</option>
            <option value="Gardien">Gardien</option>
          </select>
        </div>

        <div>
          <label>Âge : </label>
          <input
            type="number"
            value={age}
            onChange={(e) => setAge(e.target.value)}
          />
        </div>

        <div>
          <label>Club : </label>
          <select value={club} onChange={(e) => setClub(e.target.value)}>
            <option value="">Choisir un club</option>
            {clubs.map((c) => (
              <option key={c.id} value={c.name}>
                {c.name}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label>Photo (URL) : </label>
          <input
            type="text"
            value={photo}
            onChange={(e) => setPhoto(e.target.value)}
          />
        </div>

        <button type="submit">Enregistrer les modifications</button>
      </form>
    </div>
  );
}