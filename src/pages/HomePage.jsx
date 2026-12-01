import { useSelector } from "react-redux";
import { Link } from "react-router-dom";

export default function HomePage() {
  const leagues = useSelector((state) => state.leagues.items);
  const clubs = useSelector((state) => state.clubs.items);
  const players = useSelector((state) => state.players.items);
  const matchs = useSelector((state) => state.matches.items);

  return (
    <div>
      <h1>Accueil</h1>

      <p>Championnats : {leagues.length}</p>
      <p>Clubs : {clubs.length}</p>
      <p>Joueurs : {players.length}</p>
      <p>Matchs : {matchs.length}</p>

      <h2>Liste des 5 prochains matchs</h2>
      <ul>
        {matchs.slice(0, 5).map((match) => (
          <li key={match.id}>
            {clubs.find((c) => c.id === match.homeClubId)?.name} vs{" "}
            {clubs.find((c) => c.id === match.awayClubId)?.name} - {match.date}{" "}
            <Link to={`/matchs/${match.id}`}>Détail</Link>
          </li>
        ))}
      </ul>
    </div>
  );
}