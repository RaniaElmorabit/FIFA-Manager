function loggerMiddleware(store) {
  return function(next) {
    return function(action) {
      const stateBefore = store.getState();
      console.log("[Redux Logger] Action:", action.type, action);
      if (!stateBefore.auth.isAuthenticated && action.type !== "LOGIN_SUCCESS" && action.type !== "REGISTER_USER") {
        console.warn("[Auth Check] Utilisateur non connecte.");
      }
      const result = next(action);
      console.log("[Redux Logger] Nouvel etat:", store.getState());
      return result;
    };
  };
}

export default loggerMiddleware;
