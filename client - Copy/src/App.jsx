import {
  BrowserRouter,
  Routes,
  Route
} from "react-router-dom";

import Signup from "./pages/Signup";
import Login from "./pages/Login";

import LeadManagement from "./pages/LeadManagement";
import CustomerManagement from "./pages/CustomerManagement";
import Dashboard from "./pages/Dashboard";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Signup />} />
        <Route path="/login" element={<Login />} />
        <Route path="/dashboard"element={<Dashboard/>}/>
        <Route path="/leads" element={<LeadManagement />}/>
        <Route path="/customers" element={<CustomerManagement />}/>

      </Routes>
    </BrowserRouter>
  );
}

export default App;