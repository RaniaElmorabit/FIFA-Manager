import {useState} from "react";
import {useSelector,useDispatch} from "react-redux";
import {deleteClub} from "../../redux/actions/clubActions";
import { Link } from "react-router-dom";

export default function ClubsPage(){
    const clubs = useSelector((state)=>state.clubs.items);
    const { isAuthenticated } = useSelector((state) => state.auth);
    const dispatch=useDispatch();

    const [search,setSearch]=useState("");
    const [selectedLeague,setSelectedLeague]=useState("all");

    const filteredclub = clubs.filter((club)=>{
        const matchesSearch=
            club.name.toLowerCase().includes(search.toLowerCase())||
            club.city.toLowerCase().includes(search.toLowerCase());
        const MatchesLeague=
        selectedLeague==="all" || club.league===selectedLeague;
        return matchesSearch && MatchesLeague;
});
return(
    <div>
        <h1>Clubs</h1>
        {isAuthenticated && (
  <Link to="/add-club">
    <button type="button">+ Add Club</button>
  </Link>
)}
        <div>
            <input
            type="text"
            placeholder="search by city or club ..."
            value={search}
            onChange={(e)=>setSearch(e.target.value)}
            />

            <select 
            value={selectedLeague}
            onChange={(e)=>setSelectedLeague(e.target.value)}>
                <option value="all">All Leagues</option>
                <option value="Botola Pro Inwi">Botola Pro Inwi</option>
                <option value="Premier League">Premier League</option>
                <option value="La Liga">La Liga</option>
                <option value="Serie A">Serie A</option>
            </select>
        </div>
        <ul>
            {filteredclub.map((club)=>(
                <li key={club.id}>
                    <strong>{club.name}</strong> - {club.city} - {club.league}
                    {isAuthenticated && (
                        <button onClick={() => dispatch(deleteClub(club.id))}>
                            Delete
                        </button>
                        )}
                </li>
            ))}
        </ul>
    </div>
);
}