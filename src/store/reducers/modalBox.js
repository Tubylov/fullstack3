const initialState = {
    modalBox: ''
}

export default function getModalBox(state = initialState, action) {
    switch(action.type){
        case "SET_MODALBOX":
            return { ...state, modalBox: action.payload}
        default:
            return state
    }
}