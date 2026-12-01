import {useState} from "react";
import {useSelector,useDispatch} from "react-redux";
import {deleteLeague} from "../../redux/actions/leagueActions.jsx";
import {Link } from "react-router-dom";

export default function LeaguesPage(){
    
  const leagues=useSelector((state)=>state.leagues.items);
  const { isAuthenticated } = useSelector((state) => state.auth);
  const dispatch=useDispatch();

  const [search,setSearch]=useState("")
  const filteredLeagues=leagues.filter(
    (league)=>
league.name.toLowerCase().includes(search.toLowerCase()) ||
league.country.toLowerCase().includes(search.toLowerCase())
);
return(
    <div>
        <h1>Leagues</h1>
        {isAuthenticated && (
  <Link to="/add-club">
    <button type="button">+ Add League</button>
  </Link>
)}
        <input 
        type="text"
        palceholder="Search by League or country"
        value={search}
        onChange={(e)=>setSearch(e.target.value)}
        />
        <ul>
            {filteredLeagues.map((league=>(
                <li key={league.id}>
                    <strong>{league.name} - {league.country}        </strong>
                    {isAuthenticated && (
                        <button onClick={() => dispatch(deleteLeague(league.id))}>
                            Delete
                        </button>
                        )}
                </li>
            )))}
        </ul>
    </div>
)};