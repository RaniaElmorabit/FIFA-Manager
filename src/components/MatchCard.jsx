import { Link } from "react-router-dom";

export default function MatchCard({ match }) {
  return (
    <div>
      <h3>
        {match.homeTeam} {match.score} {match.awayTeam}
      </h3>
      {match.league && <p>Championnat : {match.league}</p>}
      {match.date && <p>Date : {match.date}</p>}
      <p>Statut : {match.status}</p>
      <Link to={`/matchs/${match.id}`}>Détail</Link>{" "}
      <Link to={`/matchs/${match.id}/edit`}>Modifier</Link>
    </div>
  );
}