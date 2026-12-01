export const ADD_CLUB="ADD_CLUB";
export const DELETE_CLUB="DELETE_CLUB";

export const addClub = (club) =>({
    type:ADD_CLUB,
    payload:club,
});

export const deleteClub = (id) => ({
    type:DELETE_CLUB,
    payload:id,
});