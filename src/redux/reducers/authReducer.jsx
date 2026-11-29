const initialState = {
  isAuthenticated: false,
  user: null,
  users: [
    {
      nom: "Rania",
      prenom: "Elmorabit",
      username: "rania",
      email: "rania@fifa.com",
      password: "123"
    }
  ]
};

export default function authReducer(state = initialState, action) {
  switch (action.type) {
    case "LOGIN_SUCCESS":
      return {
        ...state,
        isAuthenticated: true,
        user: action.payload
      };

    case "LOGOUT":
      return {
        ...state,
        isAuthenticated: false,
        user: null
      };

    case "REGISTER_USER":
      return {
        ...state,
        users: [...state.users, action.payload]
      };

    default:
      return state;
  }
}
