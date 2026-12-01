const initialState = {
  items: [
    { id: 1, name: "Achraf Hakimi", club: "Paris Saint-Germain", position: "RB" },
    { id: 2, name: "Brahim Diaz", club: "Real Madrid", position: "RW" },
    { id: 3, name: "Yassine Bounou", club: "Al-Hilal", position: "GK" },
  ],
};

export default function playerReducer(state = initialState, action) {
  switch (action.type) {
    case "ADD_PLAYER":
      return {
        ...state,
        items: [...state.items, action.payload],
      };
    case "DELETE_PLAYER":
      return {
        ...state,
        items: state.items.filter((player) => player.id !== action.payload),
      };
    default:
      return state;
  }
}