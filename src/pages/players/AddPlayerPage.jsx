import { useState } from "react";
import { useDispatch } from "react-redux";
import { useNavigate } from "react-router-dom";
import { addPlayer } from "../../redux/actions/playerActions";

export default function AddPlayerPage() {
  const [name, setName] = useState("");
  const [club, setClub] = useState("");
  const [position, setPosition] = useState("Forward");

  const dispatch = useDispatch();
  const navigate = useNavigate();

  const handleAddPlayer = (e) => {
    e.preventDefault();
    if (!name.trim()) return;

    dispatch(
      addPlayer({
        id: Date.now(),
        name: name.trim(),
        club: club.trim(),
        position,
      })
    );

    setName("");
    setClub("");
    navigate("/players");
  };

  return (
    <div>
      <h1>Add Player</h1>

      <form onSubmit={handleAddPlayer}>
        <div>
          <label>Player Name</label>
          <input
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="e.g. Achraf Hakimi"
            required
          />
        </div>

        <div>
          <label>Club</label>
          <input
            type="text"
            value={club}
            onChange={(e) => setClub(e.target.value)}
            placeholder="e.g. Paris Saint-Germain"
            required
          />
        </div>

        <div>
          <label>Position</label>
          <select value={position} onChange={(e) => setPosition(e.target.value)}>
            <option value="Goalkeeper">Goalkeeper</option>
            <option value="Defender">Defender</option>
            <option value="Midfielder">Midfielder</option>
            <option value="Forward">Forward</option>
          </select>
        </div>

        <button type="submit">Add Player</button>
      </form>
    </div>
  );
}