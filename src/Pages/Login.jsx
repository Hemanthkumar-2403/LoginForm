import { useState } from "react";
import { useNavigate } from "react-router-dom";

function Login(){
    
    const [name,setname]=useState("")
    const [password,setpassword] =useState("")
    const navigate=useNavigate()

    function handleUserName(event){
        setname(event.target.value)
    }

    function handlePassword(event){
        setpassword(event.target.value)

    }

    function clickchange(){
        console.log(`UserName : ${name} , Password : ${password}`)
        if (name === "hemanth" && password === "123"){
            console.log("Login Successful")
            /alert("Login Successful")
            localStorage.setItem("LoggedIn" , "true")
            navigate("/dashboard")
        }
            else{
                console.log("Invalid credentials")
                alert("Invalid credentials")
            }

        }

    return(
        <>
        <div style={{display: "flex" ,flexDirection:"column",justifyContent:"center",alignItems: "center", height:"100vh",gap:"10px", }}>
        <h1>Zerodha Login</h1>
        <label htmlFor="name">UserName</label>
        <input type="text" id="name" onChange={handleUserName}/>
        <label htmlFor ="password">Password</label>
        <input type="password" id="password" onChange={handlePassword}/>
        <button onClick={clickchange}>Click</button>
         

        </div>
        </>
    )

}


export default Login