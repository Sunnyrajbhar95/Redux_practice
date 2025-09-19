import { createStore,combineReducers,applyMiddleware  } from "redux";

import addTodoReducers from "./reducers/todo";
import todoForm from "./reducers/formData";
import { thunk } from "redux-thunk";

//this is the syntex to create the store and inside the store we put reducers
const store = createStore(combineReducers({ addTodoReducers,todoForm }), applyMiddleware(thunk));

export default store;
