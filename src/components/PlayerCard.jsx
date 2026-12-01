import { Link } from "react-router-dom";

export default function PlayerCard({ player }) {
  return (
    <div>
      {player.photo && (
        <img
          src={player.photo}
          alt={player.name}
          width="60"
          height="60"
        />
      )}
      <h3>{player.name}</h3>
      {player.position && <p>Poste : {player.position}</p>}
      {player.age && <p>Âge : {player.age} ans</p>}
      {player.club && <p>Club : {player.club}</p>}
      <Link to={`/players/${player.id}`}>Détail</Link>{" "}
      <Link to={`/players/${player.id}/edit`}>Modifier</Link>
    </div>
  );
}