const initialState = {
  items: [
    {
      id: 1,
      homeTeam: "Wydad AC",
      awayTeam: "Raja CA",
      score: "1 - 0",
      league: "Botola Pro Inwi",
      status: "Finished",
    },
    {
      id: 2,
      homeTeam: "Real Madrid",
      awayTeam: "FC Barcelona",
      score: "2 - 1",
      league: "La Liga",
      status: "Live",
    },
    {
      id: 3,
      homeTeam: "Arsenal",
      awayTeam: "Liverpool",
      score: "vs",
      league: "Premier League",
      status: "Scheduled",
    },
  ],
};

export default function matchReducer(state = initialState, action) {
  switch (action.type) {
    case "ADD_MATCH":
      return {
        ...state,
        items: [...state.items, action.payload],
      };
    case "DELETE_MATCH":
      return {
        ...state,
        items: state.items.filter((match) => match.id !== action.payload),
      };
      case "EDIT_MATCH":
      return {
        ...state,
        items: state.items.map((m) =>
          m.id === action.payload.id ? action.payload : m
        ),
      };
    default:
      return state;
  }
}