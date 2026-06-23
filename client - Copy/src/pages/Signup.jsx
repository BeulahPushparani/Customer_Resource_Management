import { useState } from "react";
import { useNavigate } from "react-router-dom";

import axios from "axios";
import "../styles/Auth.css";
import { Link } from "react-router-dom";
import { FaUsers } from "react-icons/fa";

function Signup() {
const navigate = useNavigate();
const [formData,setFormData] = useState({
name:"",
email:"",
phone:"",
company:"",
password:"",
confirmPassword:""
});

const [message,setMessage] = useState("");

const handleChange=(e)=>{
setFormData({
...formData,
[e.target.name]:e.target.value
});
};

const handleSubmit=async(e)=>{

e.preventDefault();

const emailRegex =
/^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const phoneRegex =
/^[0-9]{10}$/;

if(!formData.name){
return alert("Name Required");
}

if(!emailRegex.test(formData.email)){
return alert("Invalid Email");
}

if(!phoneRegex.test(formData.phone)){
return alert("Phone must be 10 digits");
}

if(formData.password.length < 8){
return alert("Password minimum 8 characters");
}

if(formData.password !== formData.confirmPassword){
return alert("Passwords do not match");
}

try{

const res = await axios.post(
"http://localhost:5000/api/auth/register",
formData
);

alert("Registration Successful");

setMessage(res.data.message);

navigate("/login");

}
catch(error){
alert(error.response.data.message);
}

};

return (

<div className="auth-container">

    <div className="left-panel">

        <FaUsers className="crm-icon"/>

        <h1>
            QUANTUM <span>CRM</span>
        </h1>

        <p>
            Manage Customers, Leads, Sales and Follow-Ups
            with one powerful CRM platform.
        </p>

    </div>

    <div className="right-panel">

        <div className="auth-card">

            <div className="auth-title">
                <h2>Create Account</h2>
                <p>Start your CRM journey today</p>
            </div>

            <form onSubmit={handleSubmit}>

                <input
                type="text"
                name="name"
                placeholder="Full Name"
                className="form-control mb-2"
                onChange={handleChange}
                />

                <input
                type="email"
                name="email"
                placeholder="Email Address"
                className="form-control mb-2"
                onChange={handleChange}
                />

                <input
                type="text"
                name="phone"
                placeholder="Phone Number"
                className="form-control mb-2"
                onChange={handleChange}
                />

                <input
                type="text"
                name="company"
                placeholder="Company Name"
                className="form-control mb-2"
                onChange={handleChange}
                />

                <input
                type="password"
                name="password"
                placeholder="Password"
                className="form-control mb-2"
                onChange={handleChange}
                />

                <input
                type="password"
                name="confirmPassword"
                placeholder="Confirm Password"
                className="form-control mb-3"
                onChange={handleChange}
                />

                <button
                className="btn auth-btn w-100">
                    Create Account
                </button>

            </form>

            <div className="auth-footer">
                Already have an account?
                <Link to="/login"> Login</Link>
            </div>

            <p className="success-message">
                {message}
            </p>

        </div>

    </div>

</div>

)

}

export default Signup