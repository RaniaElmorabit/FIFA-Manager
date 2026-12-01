import { Link } from "react-router-dom";

export default function LeagueCard({ league }) {
  return (
    <div>
      <h3>{league.name}</h3>
      <p>Pays : {league.country}</p>
      {league.season && <p>Saison : {league.season}</p>}
      <Link to={`/leagues/${league.id}`}>Détail</Link>{" "}
      <Link to={`/leagues/${league.id}/edit`}>Modifier</Link>
    </div>
  );
}