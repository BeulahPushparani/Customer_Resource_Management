import { useEffect, useState } from "react";
import axios from "axios";
import Sidebar from "../components/Sidebar";
import Navbar from "../components/Navbar";
import AddLead from "../components/AddLead";
import "../styles/LeadManagement.css";

function LeadManagement() {

  const [leads, setLeads] = useState([]);
  const [showModal, setShowModal] = useState(false);

  useEffect(() => {
    fetchLeads();
  }, []);

  const fetchLeads = async () => {
    try {
      const res = await axios.get(
        "http://localhost:5000/api/leads"
      );

      setLeads(res.data);

    } catch (error) {
      console.log(error);
    }
  };

  const getLeadsByStatus = (status) => {
    return leads.filter(
      (lead) => lead.status === status
    );
  };

  return (
    <div className="dashboard-layout">

      <Sidebar />

      <div className="main-content">

        <Navbar />

        <div className="lead-header">

          <h1>Lead Management</h1>

          <button
            className="add-btn"
            onClick={() => {
              console.log("Button Clicked");
              setShowModal(true);
            }}
          >
            Add Lead
          </button>

        </div>

        {/* Modal */}
        {showModal && (
          <AddLead
            onClose={() => setShowModal(false)}
            fetchLeads={fetchLeads}
          />
        )}

        <div className="pipeline">

          <LeadColumn
            title="New"
            leads={getLeadsByStatus("New")}
          />

          <LeadColumn
            title="Contacted"
            leads={getLeadsByStatus("Contacted")}
          />

          <LeadColumn
            title="Qualified"
            leads={getLeadsByStatus("Qualified")}
          />

          <LeadColumn
            title="Converted"
            leads={getLeadsByStatus("Converted")}
          />

          <LeadColumn
            title="Lost"
            leads={getLeadsByStatus("Lost")}
          />

        </div>

      </div>

    </div>
  );
}

function LeadColumn({ title, leads }) {

  return (
    <div className="column">

      <h3>{title}</h3>

      {leads.map((lead) => (

        <div
          className="lead-card"
          key={lead._id}
        >

          <h4>{lead.name}</h4>

          <p>{lead.company}</p>

          <span>{lead.priority}</span>

        </div>

      ))}

    </div>
  );
}

export default LeadManagement;