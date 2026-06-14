import { createSlice } from "@reduxjs/toolkit";

const initialState  = [];
const cartslice = createSlice({
    name: 'cart',
    initialState: [],
    reducers: {
        add(state, action) {
        //    const alreadyExists = state.find(x => x.id == action.payload.id);
        //    if(alreadyExists)
        //    return;
        // else 
           state.push(action.payload); 
    },
    remove(state,action) {
       return state.filter( x => x.id !== action.payload);
    }
}
})

export const {add,remove} = cartslice.actions
export default cartslice.reducer;