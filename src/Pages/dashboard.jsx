import React from "react";
import { useNavigate } from "react-router-dom";
function DashBoard(){
    const navigate=useNavigate()

    function logout(){
        localStorage.removeItem("LoggedIn");
        navigate("/")

    }
    return(
        <>
        <h1>I am from DashBoard</h1>
        <button onClick={logout}>LogOut</button>
        </>
    )
}

export default DashBoard