export const ADD_LEAGUE="ADD_LEAGUE";
export const DELETE_LEAGUE="DELETE_LEAGUE";

export const addLeague=(league)=> ({
    type:ADD_LEAGUE,
    payload:league,
});

export const deleteLeague = (id) =>({
    type:DELETE_LEAGUE,
    payload:id,
});