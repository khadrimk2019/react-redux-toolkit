import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import StatusCodes from "../utils/statuscodes";

const initialState = {
    data: [],
    status : StatusCodes.IDLE
}

const productSlice = createSlice({
    name: 'products',
    initialState,
    reducers: {
        // fetchproducts(state, action) {
        //         state.data = action.payload;
        // }
    },
    extraReducers: (builder) => {
            builder.addCase(getProducts.pending, (state) => {
                state.status = StatusCodes.LOADING
            })
            .addCase(getProducts.fulfilled, (state,action) => {
                state.data = action.payload;
                state.status = StatusCodes.IDLE
            })
            .addCase(getProducts.rejected, (state) => {
                state.status = StatusCodes.ERROR
            })
    }
})

//export const {fetchproducts} = productSlice.actions
export default productSlice.reducer; 

export const getProducts = createAsyncThunk('products/get', async () =>{
    setTimeout(10000);
 const result =  await fetch('https://fakestoreapi.com/products')
    const data = await result.json();

      return data;
})

// export function getProducts() {
//     return async function getProductsThunk(dispatch, getState) {
//     const result =  await fetch('https://fakestoreapi.com/products')
//     const data = await result.json();
//     dispatch(fetchproducts(data))
//     }
// }
