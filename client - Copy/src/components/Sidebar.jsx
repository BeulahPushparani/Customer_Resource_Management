import {
  FaHome,
  FaUsers,
  FaChartLine,
  FaTasks,
  FaCog,
  FaSignOutAlt
} from "react-icons/fa";

import { Link } from "react-router-dom";

function Sidebar() {

  return (

    <div className="sidebar">

      <h2 className="logo">
        QUANTUM CRM
      </h2>

      <ul>

        {/* Dashboard */}
        <li>
          <Link to="/dashboard" className="sidebar-link">
            <FaHome />
            <span>Dashboard</span>
          </Link>
        </li>

        {/* Customers */}
        <li>
          <Link to="/customers" className="sidebar-link">
            <FaUsers />
            <span>Customers</span>
          </Link>
        </li>

        {/* Leads */}
        <li>
          <Link to="/leads" className="sidebar-link">
            <FaUsers />
            <span>Leads</span>
          </Link>
        </li>

        {/* Sales */}
        <li>
          <Link to="/sales" className="sidebar-link">
            <FaChartLine />
            <span>Sales</span>
          </Link>
        </li>

        {/* Tasks */}
        <li>
          <Link to="/tasks" className="sidebar-link">
            <FaTasks />
            <span>Tasks</span>
          </Link>
        </li>

        {/* Settings */}
        <li>
          <Link to="/settings" className="sidebar-link">
            <FaCog />
            <span>Settings</span>
          </Link>
        </li>

        {/* Logout */}
        <li>
          <Link to="/" className="sidebar-link">
            <FaSignOutAlt />
            <span>Logout</span>
          </Link>
        </li>

      </ul>

    </div>

  );

}

export default Sidebar;