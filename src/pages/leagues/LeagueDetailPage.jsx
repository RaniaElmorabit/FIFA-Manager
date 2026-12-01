import { useSelector } from "react-redux";
import { Link, useParams } from "react-router-dom";

export default function LeagueDetailPage() {
  const { id } = useParams();
  const league = useSelector((state) =>
    state.leagues.items.find((l) => String(l.id) === String(id))
  );
  const clubs = useSelector((state) => state.clubs.items);
  const matches = useSelector((state) => state.matches.items);

  if (!league) {
    return (
      <div>
        <p>Championnat introuvable.</p>
        <Link to="/leagues">Retour aux championnats</Link>
      </div>
    );
  }

  const leagueClubsCount = clubs.filter(
    (c) => String(c.leagueId) === String(league.id) || c.league === league.name
  ).length;

  const leagueMatchesCount = matches.filter(
    (m) => String(m.leagueId) === String(league.id) || m.league === league.name
  ).length;

  return (
    <div>
      <h1>Détail du championnat</h1>

      <Link to="/leagues">Retour aux championnats</Link>{" "}
      <Link to={`/leagues/${league.id}/edit`}>Modifier</Link>

      <p>Nom : {league.name}</p>
      <p>Pays : {league.country}</p>
      {league.season && <p>Saison : {league.season}</p>}
      {league.year && <p>Année : {league.year}</p>}
      <p>Nombre de clubs : {leagueClubsCount}</p>
      <p>Nombre de matchs : {leagueMatchesCount}</p>
    </div>
  );
}