import { useState } from "react";
import { useDispatch } from "react-redux";
import { useNavigate } from "react-router-dom";
import { addMatch } from "../../redux/actions/matchActions";

export default function AddMatchPage() {
  const [homeTeam, setHomeTeam] = useState("");
  const [awayTeam, setAwayTeam] = useState("");
  const [score, setScore] = useState("vs");
  const [league, setLeague] = useState("Botola Pro Inwi");
  const [status, setStatus] = useState("Scheduled");

  const dispatch = useDispatch();
  const navigate = useNavigate();

  const handleAddMatch = (e) => {
    e.preventDefault();
    if (!homeTeam.trim() || !awayTeam.trim()) return;

    dispatch(
      addMatch({
        id: Date.now(),
        homeTeam: homeTeam.trim(),
        awayTeam: awayTeam.trim(),
        score: score.trim() || "vs",
        league,
        status,
      })
    );

    setHomeTeam("");
    setAwayTeam("");
    setScore("vs");
    navigate("/matches");
  };

  return (
    <div>
      <h1>Add Match</h1>

      <form onSubmit={handleAddMatch}>
        <div>
          <label>Home Team</label>
          <input
            type="text"
            value={homeTeam}
            onChange={(e) => setHomeTeam(e.target.value)}
            placeholder="e.g. Raja CA"
            required
          />
        </div>

        <div>
          <label>Away Team</label>
          <input
            type="text"
            value={awayTeam}
            onChange={(e) => setAwayTeam(e.target.value)}
            placeholder="e.g. Wydad AC"
            required
          />
        </div>

        <div>
          <label>Score</label>
          <input
            type="text"
            value={score}
            onChange={(e) => setScore(e.target.value)}
            placeholder="e.g. 2 - 1 or vs"
          />
        </div>

        <div>
          <label>League</label>
          <select value={league} onChange={(e) => setLeague(e.target.value)}>
            <option value="Botola Pro Inwi">Botola Pro Inwi</option>
            <option value="Premier League">Premier League</option>
            <option value="La Liga">La Liga</option>
            <option value="Serie A">Serie A</option>
          </select>
        </div>

        <div>
          <label>Status</label>
          <select value={status} onChange={(e) => setStatus(e.target.value)}>
            <option value="Scheduled">Scheduled</option>
            <option value="Live">Live</option>
            <option value="Finished">Finished</option>
          </select>
        </div>

        <button type="submit">Add Match</button>
      </form>
    </div>
  );
}