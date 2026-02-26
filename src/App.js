import { useDispatch, useSelector } from 'react-redux';
import { fetchTodosDataRequest, updateTodosData, deleteTodosData } from './redux/actions'
import './App.css';
import { useEffect } from 'react';

function App() {
  const dispatch = useDispatch();
  const data = useSelector((state) => state.data);
  const error = useSelector((state) => state.error);
  const isLoading = useSelector((state) => state.isLoading);

  useEffect(() => {
    dispatch(fetchTodosDataRequest())
  }, [dispatch])

  const handleUpdateTodosData = () => {
    const updatedData = {
      "userId": 1,
      "id": 1,
      "title": "user updated data",
      "completed": false
    }
    dispatch(updateTodosData(updatedData));
  }

  const handleDeleteData = () => {
    dispatch(deleteTodosData(data.id))
  }

  console.log("error ", error );
  return (
    <div className="App">
      <div className="app-container">
        <h1>ReactJS Application - Redux-saga middleware</h1>
        <p>This project about very highlevel configuration required to configure redux-saga middleware in the react project.</p>
        <p>This project having redux store with saga middleware and sample api integrated</p>
        <div className="data-container">
          {data ? (
            <div className="data">
              {JSON.stringify(data)}
            </div>
          ) : (
            <div className="loading">
              {
                isLoading ? "Loading data..." : ""}
            </div>
          )}
        </div>
        <div className='button-container'>
          <button
            className="fetch-button"
            onClick={() => dispatch(fetchTodosDataRequest())}
          >
            Fetch Data
          </button>
          <button
            className="update-button"
            onClick={handleUpdateTodosData}
          >
            Update Data
          </button>
          <button
            className="delete-button"
            onClick={handleDeleteData}
          >
            Delete Data
          </button>
        </div>
      </div>
    </div>
  );
}

export default App;
