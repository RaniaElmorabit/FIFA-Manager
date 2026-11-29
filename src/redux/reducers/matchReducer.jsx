const initialState = {
  matchs: [
    {
      id: 1,
      leagueId: 1,
      homeClubId: 1,
      awayClubId: 2,
      date: "2026-01-10",
      homeScore: 2,
      awayScore: 1,
      status: "Terminé"
    },
    {
      id: 2,
      leagueId: 2,
      homeClubId: 3,
      awayClubId: 4,
      date: "2026-01-15",
      homeScore: 2,
      awayScore: 2,
      status: "Terminé"
    },
    {
      id: 3,
      leagueId: 3,
      homeClubId: 5,
      awayClubId: 6,
      date: "2026-11-22",
      homeScore: null,
      awayScore: null,
      status: "À venir"
    },
    {
      id: 4,
      leagueId: 4,
      homeClubId: 7,
      awayClubId: 3,
      date: "2026-11-25",
      homeScore: null,
      awayScore: null,
      status: "À venir"
    },
    {
      id: 5,
      leagueId: 1,
      homeClubId: 2,
      awayClubId: 1,
      date: "2026-11-28",
      homeScore: null,
      awayScore: null,
      status: "À venir"
    }
  ]
};

export default function matchReducer(state = initialState, action) {
  switch (action.type) {
    case "ADD_MATCH":
      return {
        ...state,
        matchs: [...state.matchs, action.payload]
      };

    case "UPDATE_MATCH":
      return {
        ...state,
        matchs: state.matchs.map(match =>
          match.id === action.payload.id ? action.payload : match
        )
      };

    default:
      return state;
  }
}
