import { takeEvery, put, call, all } from "redux-saga/effects";
import * as actions from "../actions";

const fetchTodosDataAPI = async () => {
    try {
        const response = await fetch("https://jsonplaceholder.typicode.com/todos/1")
        const data = await response.json();
        return data;
    } catch (error) {
        throw error;
    }
}

function* fetchTodosData() {

    try {
        const data = yield call(fetchTodosDataAPI);
        yield put(actions.fetchTodosDataSuccess(data))
    } catch (error) {
        yield put(actions.requestFailed(`${new Date().toLocaleTimeString()} - Request failed`))
    }
}

function* watchFetchTodosData() {

    yield takeEvery("FETCH_DATA_REQUEST", fetchTodosData);
}

const updateTodosDataAPI = async (payload) => {
    try {
        const response = await fetch("https://jsonplaceholder.typicode.com/todos", {
            body: payload,
            method: "PUT"
        })
        const data = await response.json();
        return data;
    } catch (error) {
        throw error;
    }
}

function* updateTodosData(action) {
    try {
        yield call(updateTodosDataAPI(action.payload));
        const data = yield call(fetchTodosDataAPI);
        yield put(actions.fetchTodosDataSuccess(data))
    } catch (error) {
        yield put(actions.requestFailed(`${new Date().toLocaleTimeString()} - Request failed`));
    }
}

function* watchUpdateTodosData() {
    yield takeEvery("UPDATE_DATA_REQUEST", updateTodosData)
}

const deleteTodosDataAPI = async (id) => {
    try {
        const response = await fetch(`https://jsonplaceholder.typicode.com/todos/${id}`, {
            method: "DELETE"
        });
        const data = await response.json();
        return data;
    } catch (error) {
        throw error;
    }
}

function* deleteTodosData(action) {
    try {
        yield call(deleteTodosDataAPI(action.payload));
        debugger;
        const data = yield call(fetchTodosDataAPI());
        yield put(actions.fetchTodosDataSuccess(data))
    } catch (error) {
        yield put(actions.requestFailed(`${new Date().toLocaleTimeString()} - Request failed`));
    }
}

function* watchDeleteTodosData() {
    yield takeEvery("DELETE_DATA_REQEUST", deleteTodosData)
}

export function* rootSaga() {
    yield all([watchFetchTodosData(), watchUpdateTodosData(), watchDeleteTodosData()])
}

