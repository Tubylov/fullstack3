const initialState = {
    basketList: []
}

export default function getBasketList(state = initialState, action) {
    switch(action.type){
        case "SET_BASKETLIST":
            return { ...state, basketList: action.payload}
        default:
            return state
    }
}