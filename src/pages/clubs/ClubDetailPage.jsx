import { useSelector } from "react-redux";
import { Link, useParams } from "react-router-dom";

export default function ClubDetailPage() {
  const { id } = useParams();
  const club = useSelector((state) =>
    state.clubs.items.find((c) => String(c.id) === String(id))
  );
  const players = useSelector((state) => state.players.items);

  if (!club) {
    return (
      <div>
        <p>Club introuvable.</p>
        <Link to="/clubs">Retour aux clubs</Link>
      </div>
    );
  }

  const clubPlayersCount = players.filter(
    (p) => String(p.clubId) === String(club.id) || p.club === club.name
  ).length;

  return (
    <div>
      <h1>Détail du club</h1>

      <Link to="/clubs">Retour aux clubs</Link>{" "}
      <Link to={`/clubs/${club.id}/edit`}>Modifier</Link>

      {club.logo && (
        <div>
          <img src={club.logo} alt={club.name} width="80" height="80" />
        </div>
      )}

      <p>Nom : {club.name}</p>
      {club.country && <p>Pays : {club.country}</p>}
      {club.city && <p>Ville : {club.city}</p>}
      {club.abbreviation && <p>Abréviation : {club.abbreviation}</p>}
      <p>Nombre de joueurs : {clubPlayersCount}</p>
    </div>
  );
}