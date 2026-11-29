const initialState = {
  leagues: [
    {
      id: 1,
      name: "Premier League",
      country: "Angleterre",
      season: "2026-27 English Premier League",
      year: 2026,
      statistics: {
        matchs: 15,
        clubs: 20,
        status: "active"
      }
    },
    {
      id: 2,
      name: "La Liga",
      country: "Espagne",
      season: "2026-27 Spanish LALIGA",
      year: 2026,
      statistics: {
        matchs: 15,
        clubs: 20,
        status: "active"
      }
    },
    {
      id: 3,
      name: "Botola Pro",
      country: "Maroc",
      season: "2026-27 Botola",
      year: 2026,
      statistics: {
        matchs: 15,
        clubs: 20,
        status: "active"
      }
    },
    {
      id: 4,
      name: "Serie A",
      country: "Italie",
      season: "2026-27 Italian Serie A",
      year: 2026,
      statistics: {
        matchs: 15,
        clubs: 20,
        status: "suspendu"
      }
    }
  ]
};

export default function leagueReducer(state = initialState, action) {
  switch (action.type) {
    case "FETCH_LEAGUES_SUCCESS":
      return {
        ...state,
        leagues: action.payload
      };

    case "ADD_LEAGUE":
      return {
        ...state,
        leagues: [...state.leagues, action.payload]
      };

    case "UPDATE_LEAGUE":
      return {
        ...state,
        leagues: state.leagues.map(league =>
          league.id === action.payload.id ? action.payload : league
        )
      };

    default:
      return state;
  }
}
