import { useState } from "react";
import { useDispatch } from "react-redux";
import { useNavigate } from "react-router-dom";
import { addLeague } from "../../redux/actions/leagueActions";

export default function AddLeaguePage() {
  const [name, setName] = useState("");
  const [country, setCountry] = useState("");

  const dispatch = useDispatch();
  const navigate = useNavigate();

  const handleAddLeague = (e) => {
    e.preventDefault();
    if (!name.trim()) return;

    dispatch(
      addLeague({
        id: Date.now(),
        name: name.trim(),
        country: country.trim(),
      })
    );

    setName("");
    setCountry("");
    navigate("/leagues");
  };

  return (
    <div>
      <h1>Add League</h1>

      <form onSubmit={handleAddLeague}>
        <div>
          <label>League Name</label>
          <input
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="e.g. Botola Pro Inwi"
            required
          />
        </div>

        <div>
          <label>Country</label>
          <input
            type="text"
            value={country}
            onChange={(e) => setCountry(e.target.value)}
            placeholder="e.g. Morocco"
            required
          />
        </div>

        <button type="submit">Add League</button>
      </form>
    </div>
  );
}