export const ADD_PLAYER="ADD_PLAYER";
export const DELETE_PLAYER="DELETE_PLAYER";

export const addPlayer = (player) => ({
    type:ADD_PLAYER,
    payload:player,
});

export const deletePlayer = (id) => ({
    type:DELETE_PLAYER,
    payload:id,
});