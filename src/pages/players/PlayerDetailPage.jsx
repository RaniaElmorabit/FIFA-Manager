import { useSelector } from "react-redux";
import { Link, useParams } from "react-router-dom";

export default function PlayerDetailPage() {
  const { id } = useParams();
  const player = useSelector((state) =>
    state.players.items.find((p) => String(p.id) === String(id))
  );
  const clubs = useSelector((state) => state.clubs.items);

  if (!player) {
    return (
      <div>
        <p>Joueur introuvable.</p>
        <Link to="/players">Retour aux joueurs</Link>
      </div>
    );
  }

  const clubName =
    player.club ||
    clubs.find((c) => String(c.id) === String(player.clubId))?.name ||
    "Non défini";

  return (
    <div>
      <h1>Détail du joueur</h1>

      <Link to="/players">Retour aux joueurs</Link>{" "}
      <Link to={`/players/${player.id}/edit`}>Modifier</Link>

      {player.photo && (
        <div>
          <img src={player.photo} alt={player.name} width="80" height="80" />
        </div>
      )}

      <p>Nom : {player.name}</p>
      {player.position && <p>Poste : {player.position}</p>}
      {player.age && <p>Âge : {player.age} ans</p>}
      <p>Club : {clubName}</p>
    </div>
  );
}