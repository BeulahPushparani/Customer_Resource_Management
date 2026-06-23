import { FaBell } from "react-icons/fa";

function Navbar(){

return(

<div className="topbar">

<div>
<h6 style={{color:"white",margin:"0"}}>
QUANTUM CRM
</h6>
</div>

<div className="user-section">

<FaBell className="bell"/>

<div className="user">

<img
src="https://i.pravatar.cc/40"
alt=""
/>

<span>
Welcome User
</span>

</div>

</div>

</div>

)

}

export default Navbar;