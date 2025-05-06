import { configureStore } from "@reduxjs/toolkit";
import { combineReducers } from "redux";

const rootReducer = combineReducers({
    // เอาไว้รวม Reducer จาก slices

});

const store = configureStore({
    reducer: rootReducer,
});

export default store;