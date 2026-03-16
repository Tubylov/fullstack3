import { combineReducers } from "redux";
import getModalBox from './modalBox'
import getBasketList from "./basketList";

const rootReducer = combineReducers({
    getModalBox,
    getBasketList
})

export default rootReducer;