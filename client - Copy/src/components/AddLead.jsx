import { useState } from "react";
import axios from "axios";
console.log("AddLead Component Loaded");

function AddLead({ onClose, fetchLeads }) {

  const [formData, setFormData] = useState({
    name:"",
    company:"",
    email:"",
    phone:"",
    source:"",
    priority:"Medium",
    status:"New",
    notes:""
  });

  const handleChange = (e) => {

    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });

  };

  const handleSubmit = async(e) => {

    e.preventDefault();

    try{

      await axios.post(
        "http://localhost:5000/api/leads",
        formData
      );

      fetchLeads();

      onClose();

    }
    catch(error){

      console.log(error);

    }

  };

  return (

    <div className="modal">

      <div className="modal-content">

        <h2>Add New Lead</h2>

        <form onSubmit={handleSubmit}>

          <input
          type="text"
          name="name"
          placeholder="Name"
          onChange={handleChange}
          required
          />

          <input
          type="text"
          name="company"
          placeholder="Company"
          onChange={handleChange}
          />

          <input
          type="email"
          name="email"
          placeholder="Email"
          onChange={handleChange}
          required
          />

          <input
          type="text"
          name="phone"
          placeholder="Phone"
          onChange={handleChange}
          />

          <input
          type="text"
          name="source"
          placeholder="Source"
          onChange={handleChange}
          />

          <select
          name="priority"
          onChange={handleChange}
          >

            <option>High</option>
            <option>Medium</option>
            <option>Low</option>

          </select>

          <select
          name="status"
          onChange={handleChange}
          >

            <option>New</option>
            <option>Contacted</option>
            <option>Qualified</option>
            <option>Proposal Sent</option>
            <option>Converted</option>
            <option>Lost</option>

          </select>

          <textarea
          name="notes"
          placeholder="Notes"
          onChange={handleChange}
          />

          <button type="submit">
            Save Lead
          </button>

        </form>

      </div>

    </div>

  );

}

export default AddLead;