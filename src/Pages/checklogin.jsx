
import React from "react";

function CheckLogin(){
    const isLogged=localStorage.getItem("LoggedIn")==="true";
    return(
        isLogged ? <p>You are logged in</p> : <p>first log in</p>)
}

export default CheckLogin