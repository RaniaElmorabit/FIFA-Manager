import { useState } from "react";
import { useSelector, useDispatch } from "react-redux";
import { Link } from "react-router-dom";
import MatchCard from "../../components/MatchCard";
import { deleteMatch } from "../../redux/actions/matchActions";

export default function MatchListPage() {
  const matches = useSelector((state) => state.matches.items);
  const { isAuthenticated } = useSelector((state) => state.auth);
  const dispatch = useDispatch();

  const [search, setSearch] = useState("");
  const [selectedStatus, setSelectedStatus] = useState("all");

  const filteredMatches = matches.filter((match) => {
    const home = (match.homeTeam || "").toLowerCase();
    const away = (match.awayTeam || "").toLowerCase();
    const league = (match.league || "").toLowerCase();
    const query = search.toLowerCase();

    const matchesSearch =
      home.includes(query) || away.includes(query) || league.includes(query);

    const matchesStatus =
      selectedStatus === "all" || match.status === selectedStatus;

    return matchesSearch && matchesStatus;
  });

  return (
    <div>
      <h1>Liste des matchs</h1>

      {isAuthenticated && (
        <Link to="/add-match">
          <button type="button">+ Ajouter un match</button>
        </Link>
      )}

      <p>Nombre total des matchs : {matches.length}</p>

      <div>
        <input
          type="text"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Rechercher par équipe ou championnat..."
        />

        <select
          value={selectedStatus}
          onChange={(e) => setSelectedStatus(e.target.value)}
        >
          <option value="all">Tous les statuts</option>
          <option value="Finished">Finished</option>
          <option value="Live">Live</option>
          <option value="Scheduled">Scheduled</option>
        </select>
      </div>

      <div>
        {filteredMatches.map((match) => (
          <div key={match.id}>
            <MatchCard match={match} />
            {isAuthenticated && (
              <button
                type="button"
                onClick={() => dispatch(deleteMatch(match.id))}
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