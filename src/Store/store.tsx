import { configureStore } from "@reduxjs/toolkit";
import cartslice from './cartslice'
import productslice from './productsslice'

const store = configureStore({
    reducer: {
        cart: cartslice,
        products: productslice
    }
})

export default store;