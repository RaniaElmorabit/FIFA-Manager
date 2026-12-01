export const ADD_MATCH="ADD_MATCH";
export const DELETE_MATCH="DELETE_MATCH";

export const addMatch = (match)=>({
    type:ADD_MATCH,
    payload:match,
});

export const deleteMatch = (id) => ({
    type:DELETE_MATCH,
    payload:id,
});