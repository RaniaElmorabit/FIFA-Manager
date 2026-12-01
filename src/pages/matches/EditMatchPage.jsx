import { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { Link, useNavigate, useParams } from "react-router-dom";

export default function EditMatchPage() {
  const { id } = useParams();
  const match = useSelector((state) =>
    state.matches.items.find((m) => String(m.id) === String(id))
  );
  const clubs = useSelector((state) => state.clubs.items);
  const leagues = useSelector((state) => state.leagues.items);

  const [homeTeam, setHomeTeam] = useState(match ? match.homeTeam || "" : "");
  const [awayTeam, setAwayTeam] = useState(match ? match.awayTeam || "" : "");
  const [score, setScore] = useState(match ? match.score || "vs" : "vs");
  const [league, setLeague] = useState(match ? match.league || "" : "");
  const [date, setDate] = useState(match ? match.date || "" : "");
  const [status, setStatus] = useState(
    match ? match.status || "Scheduled" : "Scheduled"
  );

  const dispatch = useDispatch();
  const navigate = useNavigate();

  if (!match) {
    return (
      <div>
        <p>Match introuvable.</p>
        <Link to="/matchs">Retour aux matchs</Link>
      </div>
    );
  }

  const handleSubmit = (e) => {
    e.preventDefault();

    dispatch({
      type: "EDIT_MATCH",
      payload: {
        ...match,
        homeTeam,
        awayTeam,
        score,
        league,
        date,
        status,
      },
    });

    navigate("/matchs");
  };

  return (
    <div>
      <h1>Modifier un match</h1>

      <Link to="/matchs">Retour aux matchs</Link>

      <form onSubmit={handleSubmit}>
        <div>
          <label>Équipe domicile : </label>
          <select
            value={homeTeam}
            onChange={(e) => setHomeTeam(e.target.value)}
            required
          >
            <option value="">Choisir une équipe</option>
            {clubs.map((c) => (
              <option key={c.id} value={c.name}>
                {c.name}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label>Équipe extérieure : </label>
          <select
            value={awayTeam}
            onChange={(e) => setAwayTeam(e.target.value)}
            required
          >
            <option value="">Choisir une équipe</option>
            {clubs.map((c) => (
              <option key={c.id} value={c.name}>
                {c.name}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label>Score : </label>
          <input
            type="text"
            value={score}
            onChange={(e) => setScore(e.target.value)}
          />
        </div>

        <div>
          <label>Championnat : </label>
          <select value={league} onChange={(e) => setLeague(e.target.value)}>
            <option value="">Choisir un championnat</option>
            {leagues.map((l) => (
              <option key={l.id} value={l.name}>
                {l.name}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label>Date : </label>
          <input
            type="date"
            value={date}
            onChange={(e) => setDate(e.target.value)}
          />
        </div>

        <div>
          <label>Statut : </label>
          <select value={status} onChange={(e) => setStatus(e.target.value)}>
            <option value="Scheduled">Scheduled</option>
            <option value="Live">Live</option>
            <option value="Finished">Finished</option>
          </select>
        </div>

        <button type="submit">Enregistrer les modifications</button>
      </form>
    </div>
  );
}