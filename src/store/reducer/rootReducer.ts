import { combineReducers } from "redux";

import { ReducerNotication } from "./notication";
import cartReducer from "./ReducerCart";

export const rootReducer = combineReducers({
    cart:cartReducer,
    noca:ReducerNotication,
})