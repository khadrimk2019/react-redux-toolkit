import React from "react";
 import NavbarPanel from "./navbarpanel";
import { Outlet } from "react-router-dom";
import { Provider } from "react-redux";
import store from "../Store/store";


function Rootlayout() {
    return(
        <>
        <Provider store={store}>
        <NavbarPanel />
        <main>
        <Outlet>

        </Outlet>
        </main>
        </Provider>
        </>
    )
}


export default Rootlayout;