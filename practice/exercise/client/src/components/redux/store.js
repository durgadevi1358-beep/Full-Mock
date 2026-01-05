
import {createStore,applyMiddleware} from "redux"
import logger from "redux-logger"
import {thunk} from "redux-thunk"
import {composeWithDevTools} from "redux-devtools-extension"
import rootReducers from "./rootReducer"

const store=createStore(rootReducers,composeWithDevTools(applyMiddleware(logger,thunk)))

store.subscribe(()=>console.log(store.getState()))

export default store





