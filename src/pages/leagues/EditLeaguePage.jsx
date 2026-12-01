import { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { Link, useNavigate, useParams } from "react-router-dom";
import { editLeague } from "../../redux/actions/leagueActions";

export default function EditLeaguePage() {
  const { id } = useParams();
  const league = useSelector((state) =>
    state.leagues.items.find((l) => String(l.id) === String(id))
  );

  const [name, setName] = useState(league ? league.name || "" : "");
  const [country, setCountry] = useState(league ? league.country || "" : "");
  const [season, setSeason] = useState(league ? league.season || "" : "");
  const [year, setYear] = useState(league ? league.year || 2026 : 2026);

  const dispatch = useDispatch();
  const navigate = useNavigate();

  if (!league) {
    return (
      <div>
        <p>Championnat introuvable.</p>
        <Link to="/leagues">Retour aux championnats</Link>
      </div>
    );
  }

  const handleSubmit = (e) => {
    e.preventDefault();

    dispatch(
      editLeague({
        ...league,
        name,
        country,
        season,
        year: Number(year),
      })
    );

    navigate("/leagues");
  };

  return (
    <div>
      <h1>Modifier un championnat</h1>

      <Link to="/leagues">Retour aux championnats</Link>

      <form onSubmit={handleSubmit}>
        <div>
          <label>Nom du championnat : </label>
          <input
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            required
          />
        </div>

        <div>
          <label>Pays : </label>
          <input
            type="text"
            value={country}
            onChange={(e) => setCountry(e.target.value)}
            required
          />
        </div>

        <div>
          <label>Saison : </label>
          <input
            type="text"
            value={season}
            onChange={(e) => setSeason(e.target.value)}
          />
        </div>

        <div>
          <label>Année : </label>
          <input
            type="number"
            value={year}
            onChange={(e) => setYear(e.target.value)}
          />
        </div>

        <button type="submit">Enregistrer les modifications</button>
      </form>
    </div>
  );
}