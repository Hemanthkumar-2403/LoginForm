
import { Navigate,Outlet } from "react-router-dom";

function Protected(){
    const isAuthenticated=localStorage.getItem("LoggedIn")==="true"
    return isAuthenticated ? <Outlet/> : <Navigate to="/"/>;
}

export default Protected