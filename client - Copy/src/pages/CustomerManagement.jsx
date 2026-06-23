import { useEffect, useState } from "react";
import axios from "axios";
import Sidebar from "../components/Sidebar";
import Navbar from "../components/Navbar";
import "../styles/CustomerManagement.css";

function CustomerManagement() {

  const [customers,setCustomers] = useState([]);

  useEffect(() => {
    fetchCustomers();
  }, []);

  const fetchCustomers = async () => {

    try{

      const res = await axios.get(
        "http://localhost:5000/api/customers"
      );

      setCustomers(res.data);

    }
    catch(error){

      console.log(error);

    }

  };

  return (

    <div className="dashboard-layout">

      <Sidebar />

      <div className="main-content">

        <Navbar />

        <h1>Customer Database</h1>

        <table className="customer-table">

          <thead>

            <tr>
              <th>Name</th>
              <th>Company</th>
              <th>Email</th>
              <th>Phone</th>
              <th>Status</th>
            </tr>

          </thead>

          <tbody>

            {customers.map((customer)=>(

              <tr key={customer._id}>

                <td>{customer.name}</td>
                <td>{customer.company}</td>
                <td>{customer.email}</td>
                <td>{customer.phone}</td>
                <td>{customer.status}</td>

              </tr>

            ))}

          </tbody>

        </table>

      </div>

    </div>

  );

}

export default CustomerManagement;