import { useState } from "react";
import axios from "axios";

import "../styles/Auth.css";
import { Link } from "react-router-dom";
import { FaUsers } from "react-icons/fa";
import { useNavigate } from "react-router-dom";


function Login(){
const navigate = useNavigate();
const [email,setEmail] = useState("");
const [password,setPassword] = useState("");

const handleSubmit = async(e)=>{

e.preventDefault();

try{

const res = await axios.post(
"http://localhost:5000/api/auth/login",
{
email,
password
}
);

localStorage.setItem(
"token",
res.data.token
);

alert("Login Successful");
navigate("/dashboard");

}
catch(error){

alert("Invalid Credentials");

}

};

return(

<div className="auth-container">

    <div className="left-panel">

        <FaUsers className="crm-icon"/>

        <h1>
            QUANTUM <span>CRM</span>
        </h1>

        <p>
            Welcome back.
            Access your CRM dashboard and manage your business efficiently.
        </p>

    </div>

    <div className="right-panel">

        <div className="auth-card">

            <div className="auth-title">
                <h2>Welcome Back</h2>
                <p>Login to continue</p>
            </div>

            <form onSubmit={handleSubmit}>

                <input
                type="email"
                placeholder="Email Address"
                className="form-control mb-3"
                onChange={(e)=>setEmail(e.target.value)}
                />

                <input
                type="password"
                placeholder="Password"
                className="form-control mb-4"
                onChange={(e)=>setPassword(e.target.value)}
                />

                <button
                className="btn auth-btn w-100">
                    Sign In
                </button>

            </form>

            <div className="auth-footer">
                New User?
                <Link to="/"> Create Account</Link>
            </div>

        </div>

    </div>

</div>

)

}

export default Login