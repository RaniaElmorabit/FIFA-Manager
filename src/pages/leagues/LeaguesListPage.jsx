import { useState } from "react";
import { useSelector, useDispatch } from "react-redux";
import { Link } from "react-router-dom";
import LeagueCard from "../../components/LeagueCard";
import { deleteLeague } from "../../redux/actions/leagueActions";

export default function LeagueListPage() {
  const leagues = useSelector((state) => state.leagues.items);
  const { isAuthenticated } = useSelector((state) => state.auth);
  const dispatch = useDispatch();

  const [search, setSearch] = useState("");

  const filteredLeagues = leagues.filter((league) => {
    const name = (league.name || "").toLowerCase();
    const country = (league.country || "").toLowerCase();
    const query = search.toLowerCase();
    return name.includes(query) || country.includes(query);
  });

  return (
    <div>
      <h1>Liste des championnats</h1>

      <Link to="/addLeague">Ajouter un championnat</Link>

      <p>Nombre total des championnats : {leagues.length}</p>

      <div>
        <input
          type="text"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Rechercher par nom ou pays..."
        />
      </div>

      <div>
        {filteredLeagues.map((league) => (
          <div key={league.id}>
            <LeagueCard league={league} />
            {isAuthenticated && (
              <button
                type="button"
                onClick={() => dispatch(deleteLeague(league.id))}
              >
                Supprimer
              </button>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}