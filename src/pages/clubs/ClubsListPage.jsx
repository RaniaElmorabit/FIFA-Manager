import { useState } from "react";
import { useSelector, useDispatch } from "react-redux";
import { Link } from "react-router-dom";
import ClubCard from "../../components/ClubCard";
import { deleteClub } from "../../redux/actions/clubActions";

export default function ClubListPage() {
  const clubs = useSelector((state) => state.clubs.items);
  const { isAuthenticated } = useSelector((state) => state.auth);
  const dispatch = useDispatch();

  const [search, setSearch] = useState("");

  const filteredClubs = clubs.filter((club) => {
    const name = (club.name || "").toLowerCase();
    const country = (club.country || "").toLowerCase();
    const query = search.toLowerCase();
    return name.includes(query) || country.includes(query);
  });

  return (
    <div>
      <h1>Liste des clubs</h1>

      <Link to="/addclub">Ajouter un club</Link>

      <p>Nombre total des clubs : {clubs.length}</p>

      <div>
        <input
          type="text"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Rechercher par nom ou pays..."
        />
      </div>

      <div>
        {filteredClubs.map((club) => (
          <div key={club.id}>
            <ClubCard club={club} />
            {isAuthenticated && (
              <button
                type="button"
                onClick={() => dispatch(deleteClub(club.id))}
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