import { combineReducers } from "redux";
import PizzaReducer from "./slices/PizzaReducer";
import BurgerReducer from "./slices/BurgerReducer";
import productReducer from "./slices/ProductReducer";


const rootReducers=combineReducers({
     Pizza:PizzaReducer,
     Burger:BurgerReducer,
     Products:productReducer
})

export default rootReducers