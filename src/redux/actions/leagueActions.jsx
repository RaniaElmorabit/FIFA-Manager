export const fetchLeaguesSuccess = leagues => ({
  type: "FETCH_LEAGUES_SUCCESS",
  payload: leagues
});

export const addLeague = league => ({
  type: "ADD_LEAGUE",
  payload: league
});

export const updateLeague = league => ({
  type: "UPDATE_LEAGUE",
  payload: league
});

// Action asynchrone avec Redux Thunk (Etape 8 & Annexe)
export const fetchLeagues = () => {
  return function(dispatch) {
    fetch("https://worldcup26.ir/get/soccer/leagues")
      .then(response => response.json())
      .then(data => {
        if (Array.isArray(data) && data.length > 0) {
          const formatted = data.map((item, index) => ({
            id: item.id || index + 1,
            name: item.name || "Championnat",
            country: item.country || "International",
            season: item.season || "2026-27",
            year: item.year || 2026,
            statistics: {
              matchs: 15,
              clubs: 20,
              status: "active"
            }
          }));
          dispatch(fetchLeaguesSuccess(formatted));
        }
      })
      .catch(error => {
        console.log("API indisponible, utilisation des donnees initiales de l'Annexe.", error);
      });
  };
};
