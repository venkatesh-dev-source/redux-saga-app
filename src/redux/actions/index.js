export const fetchTodosDataRequest = () => ({
    type: "FETCH_DATA_REQUEST"
})

export const fetchTodosDataSuccess = (data) => ({
    type: "FETCH_DATA_SUCCESS",
    payload: data
});

export const updateTodosData = (data) => ({
    type: "UPDATE_DATA_REQUEST",
    payload: data
})

export const deleteTodosData = (data) => ({
    type: "DELETE_DATA_REQEUST",
    payload: data
})

export const requestFailed = (data) => ({
    type: "API_REQUEST_FAILED",
    payload: data
})