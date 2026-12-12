import { useContext } from "react";
import { EmployeeContext } from "../Context/EmployeeContext";

function useEmployees() {
  const { employees, setEmployees } = useContext(EmployeeContext);

  async function addEmployee(newEmployee) {
    try {
      const response = await fetch("http://localhost:5000/employees", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(newEmployee),
      });

      if (!response.ok) {
        throw new Error("Failed to add employee");
      }

      const savedEmployee = await response.json();

      setEmployees((prev) => [...prev, savedEmployee]);
    } catch (error) {
      console.error("Add Employee Error:", error);
      alert("Employee add nahi hua!");
    }
  }


async function deleteEmployee(id) {
  try {
    const response = await fetch(
      `http://localhost:5000/employees/${id}`,
      {
        method: "DELETE",
      }
    );

    if (!response.ok) {
      throw new Error("Failed to delete employee");
    }

    setEmployees((prev) =>
      prev.filter((employee) => employee.id !== id)
    );
  } catch (error) {
    console.error("Delete Employee Error:", error);
    alert("Employee delete nahi hua!");
  }
}

async function updateEmployee(updatedEmployee) {
  try {
    const response = await fetch(
      `http://localhost:5000/employees/${updatedEmployee.id}`,
      {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(updatedEmployee),
      }
    );

    if (!response.ok) {
      throw new Error("Failed to update employee");
    }

    const savedEmployee = await response.json();

    setEmployees((prev) =>
      prev.map((employee) =>
        employee.id === savedEmployee.id
          ? savedEmployee
          : employee
      )
    );
  } catch (error) {
    console.error("Update Employee Error:", error);
    alert("Employee update nahi hua!");
  }
}


  return {
    employees,
    addEmployee,
    deleteEmployee,
    updateEmployee,
  };
}

export default useEmployees;
