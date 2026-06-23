import Sidebar from "../components/Sidebar";
import Navbar from "../components/Navbar";

import "../styles/Dashboard.css";
import StatsCard from "../components/StatsCard";
import Footer from "../components/Footer";

import { useEffect, useState } from "react";
import { getDashboardStats } from "../services/dashboardService";

import {
 FaUsers,
 FaUserPlus,
 FaChartLine,
 FaTasks
} from "react-icons/fa";





function Dashboard(){
    const [stats, setStats] = useState({
  totalCustomers: 0,
  totalLeads: 0,
  totalRevenue: 0,
  pendingTasks: 0
});
  useEffect(() => {
    fetchStats();
  }, []);

 
  const fetchStats = async () => {
    try {

      const res =
      await getDashboardStats();

      setStats(res.data);

    } catch(error) {

      console.log(error);

    }
  };

return(

<div className="dashboard-layout">

<Sidebar/>

<div className="main-content">

<Navbar/>

<div className="welcome">

<h1>
Good Morning!
</h1>

<p>
Here's your CRM overview.
</p>

</div>

<div className="cards">

<StatsCard
title="Total Customers"
value={stats.totalCustomers}
icon={<FaUsers />}
color="#2563eb"
/>

<StatsCard
title="Total Leads"
value={stats.totalLeads}
icon={<FaUserPlus />}
color="#22c55e"
/>

<StatsCard
title="Sales Revenue"
value={`₹${stats.totalRevenue}`}
icon={<FaChartLine />}
color="#1d4ed8"
/>

<StatsCard
title="Pending Tasks"
value={stats.pendingTasks}
icon={<FaTasks />}
color="#16a34a"
/>

</div>

<div className="table-container">

<h3>
Recent Leads
</h3>

<table>

<thead>

<tr>
<th>Name</th>
<th>Company</th>
<th>Status</th>
<th>Last Activity</th>
</tr>

</thead>

<tbody>

<tr>
<td>John Doe</td>
<td>ABC Corp</td>
<td>Proposal</td>
<td>2 Days Ago</td>
</tr>

<tr>
<td>Sarah</td>
<td>XYZ Ltd</td>
<td>Qualified</td>
<td>1 Week Ago</td>
</tr>

<tr>
<td>David</td>
<td>TechSoft</td>
<td>Converted</td>
<td>Today</td>
</tr>

</tbody>

</table>

</div>

<Footer />

</div>

</div>

)


}

export default Dashboard;