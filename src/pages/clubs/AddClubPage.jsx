import { useState } from "react";
import { useDispatch } from "react-redux";
import { useNavigate } from "react-router-dom";
import { addClub } from "../../redux/actions/clubActions"; // adjust ../ path if needed

export default function AddClubPage() {
  const [name, setName] = useState("");
  const [city, setCity] = useState("");
  const [league, setLeague] = useState("Botola Pro Inwi");

  const dispatch = useDispatch();
  const navigate = useNavigate();

  const handleAddClub = (e) => {
    e.preventDefault();
    if (!name.trim()) return;

    dispatch(
      addClub({
        id: Date.now(),
        name: name.trim(),
        city: city.trim(),
        league,
      })
    );

    setName("");
    setCity("");
    navigate("/clubs");
  };

  return (
    <div>
      <h1>Add Club</h1>

      <form onSubmit={handleAddClub}>
        <div>
          <label>Club Name</label>
          <input
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="e.g. Ittihad Tanger"
            required
          />
        </div>

        <div>
          <label>City</label>
          <input
            type="text"
            value={city}
            onChange={(e) => setCity(e.target.value)}
            placeholder="e.g. Tangier"
            required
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

        <button type="submit">Add Club</button>
      </form>
    </div>
  );
}