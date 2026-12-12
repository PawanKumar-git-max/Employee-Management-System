
import "./App.css";
import { useState, useEffect } from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import axios from "axios";
import EmployeeDetails from "./Pages/EmployeeDetails";
import Dashboard from "./Pages/Dashboard";
import { EmployeeContext } from "./Context/EmployeeContext";

function App() {
  const [employees, setEmployees] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    async function fetchEmployees() {
      try {
        const response = await axios.get(
          "http://localhost:5000/employees"
        );

        setEmployees(response.data);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    }

    fetchEmployees();
  }, []);

  if (loading) {
    return <h2>Loading employees...</h2>;
  }

  if (error) {
    return <h2>Error: {error}</h2>;
  }

  return (
    <div className="w-full min-h-screen px-6 md:px-10 lg:px-12">
      <EmployeeContext.Provider value={{ employees, setEmployees }}>
        <BrowserRouter>
          <Routes>
            <Route path="/" element={<Dashboard />} />
            <Route path="/employees/:id" element={<EmployeeDetails />} />
          </Routes>
        </BrowserRouter>
      </EmployeeContext.Provider>
    </div>
  );
}

export default App;
