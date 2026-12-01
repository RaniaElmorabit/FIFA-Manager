import { useSelector } from "react-redux";
import { Link, useParams } from "react-router-dom";

export default function MatchDetailPage() {
  const { id } = useParams();
  const match = useSelector((state) =>
    state.matches.items.find((m) => String(m.id) === String(id))
  );

  if (!match) {
    return (
      <div>
        <p>Match introuvable.</p>
        <Link to="/matchs">Retour aux matchs</Link>
      </div>
    );
  }

  return (
    <div>
      <h1>Détail du match</h1>

      <Link to="/matchs">Retour aux matchs</Link>{" "}
      <Link to={`/matchs/${match.id}/edit`}>Modifier</Link>

      <p>
        Équipes : <strong>{match.homeTeam}</strong> {match.score}{" "}
        <strong>{match.awayTeam}</strong>
      </p>
      {match.league && <p>Championnat : {match.league}</p>}
      {match.date && <p>Date : {match.date}</p>}
      <p>Statut : {match.status}</p>
    </div>
  );
}