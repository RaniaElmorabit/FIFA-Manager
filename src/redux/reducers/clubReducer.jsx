const initialState = {
  clubs: [
    { id: 1, name: "Manchester City", country: "Angleterre", leagueId: 1 },
    { id: 2, name: "Arsenal", country: "Angleterre", leagueId: 1 },
    { id: 3, name: "Real Madrid", country: "Espagne", leagueId: 2 },
    { id: 4, name: "FC Barcelona", country: "Espagne", leagueId: 2 },
    { id: 5, name: "Wydad AC", country: "Maroc", leagueId: 3 },
    { id: 6, name: "Raja CA", country: "Maroc", leagueId: 3 },
    { id: 7, name: "AC Milan", country: "Italie", leagueId: 4 }
  ]
};

export default function clubReducer(state = initialState, action) {
  switch (action.type) {
    case "ADD_CLUB":
      return {
        ...state,
        clubs: [...state.clubs, action.payload]
      };

    case "UPDATE_CLUB":
      return {
        ...state,
        clubs: state.clubs.map(club =>
          club.id === action.payload.id ? action.payload : club
        )
      };

    default:
      return state;
  }
}
