const initialState = {
    data: null,
    error: null,
    isLoading: false
}

const dataReducer = (state = initialState, action) => {
    switch (action.type) {
        case "FETCH_DATA_REQUEST":
            return {
                ...state,
                isLoading: true
            }
        case "FETCH_DATA_SUCCESS":
            return {
                ...state,
                data: action.payload,
                isLoading: false
            }
        case "API_REQUEST_FAILED":
            return {
                ...state,
                error: action.payload
            }
        default:
            return state
    }
}

export default dataReducer;