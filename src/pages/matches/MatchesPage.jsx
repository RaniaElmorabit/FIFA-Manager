import {useState} from "react";
import { useSelector, useDispatch } from "react-redux";
import { deleteMatch } from "../../redux/actions/matchActions";
import {Link } from "react-router-dom";


export default function MatchesPage(){
    const matches = useSelector((state) => state.matches.items);
    const { isAuthenticated } = useSelector((state) => state.auth);
    const dispatch = useDispatch();

    const [search,setSearch]=useState("");
    const [selectedStatus,setSelectedStatus]=useState("all")

    const filteredMatches=matches.filter((match)=>{
        const matchesSearch=
        match.homeTeam.toLowerCase().includes(search.toLowerCase()) ||
        match.awayTeam.toLowerCase().includes(search.toLowerCase()) ||
        match.league.toLowerCase().includes(search.toLowerCase())

        const matchesStatus=
            selectedStatus==="all" || match.status===selectedStatus;

        return matchesSearch && matchesStatus
    });
    return(
            <div>
                <h1>Matches</h1>
                {isAuthenticated && (
                    <Link to="/add-club">
                        <button type="button">+ Add Match</button>
                    </Link>
                    )}
                <div>
                    <input 
                    type="text"
                    value={search}
                    onChange={(e)=>setSearch(e.target.value)}
                    placeholder="Search by team or league ..."
                    />

                    <select 
                    value={selectedStatus}
                    onChange={(e)=>setSelectedStatus(e.target.value)}>
                        <option value="all">All Statuses</option>
                        <option value="Finished">Finished</option>
                        <option value="Scheduled">Scheduled</option>
                        <option value="Live">Live</option>
                    </select>
                </div>
                <ul>
                    {filteredMatches.map((match)=>
                    <li key={match.id}>
                        <strong>{match.homeTeam}    </strong>
                        <strong>{match.score}</strong>
                        <strong>    {match.awayTeam}</strong> -- {match.league} -- [{match.status}]
                        {isAuthenticated && (
                            <button onClick={() => dispatch(deleteMatch(match.id))}>
                                Delete
                            </button>
                            )}
                    </li>
                    )}
                </ul>
            </div>
    )
}