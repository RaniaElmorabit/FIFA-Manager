export const loginSuccess = user => ({
  type: "LOGIN_SUCCESS",
  payload: user
});

export const logoutUser = () => ({
  type: "LOGOUT"
});

export const registerUser = newUser => ({
  type: "REGISTER_USER",
  payload: newUser
});
