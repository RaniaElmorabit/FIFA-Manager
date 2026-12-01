import { createStore, applyMiddleware } from "redux";
import { thunk } from "redux-thunk";
import rootReducer from "./reducers/rootReducer";
import loggerMiddleWare from "../middleware/loggerMiddleWare";

export const store = createStore(
  rootReducer,
  applyMiddleware(thunk, loggerMiddleWare)
);