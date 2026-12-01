import {ADD_LEAGUE , DELETE_LEAGUE} from "../actions/leagueActions";

const initialState={
  items: [
    { id: 1, name: "Botola Pro Inwi", country: "Morocco" },
    { id: 2, name: "Premier League", country: "England" },
    { id: 3, name: "La Liga", country: "Spain" },
    { id: 4, name: "Serie A", country: "Italy" },
  ],
};

export default function leagueReducer(state=initialState,action){
    switch (action.type){
        case ADD_LEAGUE:
            return{
                ...state,
                items:[...state.items,action.payload]
            };
        case DELETE_LEAGUE:
            return{
                ...state,
                items:state.items.filter((l)=>l.id!==action.payload)
            };
        default:
            return state;
    }
}