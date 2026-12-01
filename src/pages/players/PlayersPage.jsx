import {useState} from "react";
import { useSelector, useDispatch } from "react-redux";
import { deletePlayer } from "../../redux/actions/playerActions";
import {Link } from "react-router-dom";


export default function PlayersPage(){
    const players = useSelector((state) => state.players.items);
    const { isAuthenticated } = useSelector((state) => state.auth);
    const dispatch = useDispatch();

    const [search,setSearch]=useState("");
    const [selectedPosition,setSelectedPosition]=useState("all");

    const filteredPlayer=players.filter((player)=>{
        const matchesSearch=
        player.name.toLowerCase().includes(search.toLowerCase()) ||
        player.club.toLowerCase().includes(search.toLowerCase());

    const matchesPosition=selectedPosition==="all" || player.position===selectedPosition;
    return matchesSearch && matchesPosition
    });
return(
    <div>
        <h1>Players</h1>
        {isAuthenticated && (
  <Link to="/add-club">
    <button type="button">+ Add Player</button>
  </Link>
)}
        <div>
            <input 
            type="text"
            value={search}
            placeholder="Search by players name or club ..."
            onChange={(e)=>setSearch(e.target.value)}
            />

            <select 
            value={selectedPosition}
            onChange={(e)=>setSelectedPosition(e.target.value)}>
        <option value="all">All Positions</option>
        <option value="Forward">Forward</option>
        <option value="Midfielder">Midfielder</option>
        <option value="Defender">Defender</option>
        <option value="Goalkeeper">Goalkeeper</option>
            </select>
        </div>
        <ul>
            {filteredPlayer.map((player)=>(
                <li key={player.id}>
                    <strong>{player.name}</strong>- {player.club} - {player.position} 
                    {isAuthenticated && (
                        <button onClick={() => dispatch(deletePlayer(player.id))}>
                            Delete
                        </button>
                        )}
                </li>
            ))}
        </ul>
    </div>
);
}