import { useState } from "react";
import { useSelector, useDispatch } from "react-redux";
import { Link } from "react-router-dom";
import PlayerCard from "../../components/PlayerCard";
import { deletePlayer } from "../../redux/actions/playerActions";

export default function PlayerListPage() {
  const players = useSelector((state) => state.players.items);
  const { isAuthenticated } = useSelector((state) => state.auth);
  const dispatch = useDispatch();

  const [search, setSearch] = useState("");
  const [selectedPosition, setSelectedPosition] = useState("all");

  const filteredPlayers = players.filter((player) => {
    const name = (player.name || "").toLowerCase();
    const club = (player.club || "").toLowerCase();
    const query = search.toLowerCase();

    const matchesSearch = name.includes(query) || club.includes(query);
    const matchesPosition =
      selectedPosition === "all" || player.position === selectedPosition;

    return matchesSearch && matchesPosition;
  });

  return (
    <div>
      <h1>Liste des joueurs</h1>

      <Link to="/addPlayer">Ajouter un joueur</Link>

      <p>Nombre total des joueurs : {players.length}</p>

      <div>
        <input
          type="text"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Rechercher par nom ou club..."
        />

        <select
          value={selectedPosition}
          onChange={(e) => setSelectedPosition(e.target.value)}
        >
          <option value="all">Tous les postes</option>
          <option value="Attaquant">Attaquant</option>
          <option value="Milieu">Milieu</option>
          <option value="Défenseur">Défenseur</option>
          <option value="Gardien">Gardien</option>
        </select>
      </div>

      <div>
        {filteredPlayers.map((player) => (
          <div key={player.id}>
            <PlayerCard player={player} />
            {isAuthenticated && (
              <button
                type="button"
                onClick={() => dispatch(deletePlayer(player.id))}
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