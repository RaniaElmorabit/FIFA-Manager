const initialState={
    items:[
          { id: 1, name: "Moghreb Tétouan", league: "Botola Pro Inwi", city: "Tétouan" },
          { id: 2, name: "Wydad AC", league: "Botola Pro Inwi", city: "Casablanca" },
          { id: 3, name: "Raja CA", league: "Botola Pro Inwi", city: "Casablanca" },
          { id: 4, name: "Arsenal", league: "Premier League", city: "London" },
          { id: 5, name: "Liverpool", league: "Premier League", city: "Liverpool" },
          { id: 6, name: "Real Madrid", league: "La Liga", city: "Madrid" },
          { id: 7, name: "FC Barcelona", league: "La Liga", city: "Barcelona" },
          { id: 8, name: "AC Milan", league: "Serie A", city: "Milan" },
    ]
};

export default function clubReducer(state = initialState, action) {
  switch (action.type) {
    case "ADD_CLUB":
      return {
        ...state,
        items: [...state.items, action.payload],
      };
    case "DELETE_CLUB":
      return {
        ...state,
        items: state.items.filter((club) => club.id !== action.payload),
      };
    default:
      return state;
  }
}