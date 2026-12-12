import { useState } from "react";
import EmployeeList from "../Components/EmployeeList";
import EmployeeForm from "../Components/EmployeeForm";
import useEmployees from "../Hooks/useEmployees";

function Dashboard() {
  const [editingEmployee, setEditingEmployee] = useState(null);

  const { employees } = useEmployees();

  // DASHBOARD STATISTICS
  const totalEmployees = employees.length;

  const totalRoles = new Set(
    employees.map((employee) => employee.role).filter(Boolean),
  ).size;

  const totalDepartments = new Set(
    employees.map((employee) => employee.department).filter(Boolean),
  ).size;

  return (
    <div className="min-h-screen w-full bg-slate-100 px-6 py-6 md:px-12 md:py-8 lg:px-16">
      <div className="mx-auto w-full max-w-screen-2xl">
        {/* HEADER */}
        <header className="mb-8">
          <h1 className="text-3xl md:text-4xl font-bold text-slate-800 text-center">
            Employee Management System
          </h1>

          <p className="mt-2 text-slate-500 font-bold">
            Welcome to your Employee Dashboard
          </p>
        </header>

        {/* DASHBOARD STATISTICS */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 mb-8">
          <div className="bg-white p-6 rounded-xl shadow-sm border-l-4 border-blue-500">
            <p className="text-slate-500">Total Employees</p>

            <h2 className="text-3xl font-bold text-slate-800 mt-2">
              {totalEmployees}
            </h2>
          </div>

          <div className="bg-white p-6 rounded-xl shadow-sm border-l-4 border-green-500">
            <p className="text-slate-500">Unique Roles</p>

            <h2 className="text-3xl font-bold text-slate-800 mt-2">
              {totalRoles}
            </h2>
          </div>

          <div className="bg-white p-6 rounded-xl shadow-sm border-l-4 border-purple-500">
            <p className="text-slate-500">Departments</p>

            <h2 className="text-3xl font-bold text-slate-800 mt-2">
              {totalDepartments}
            </h2>
          </div>
        </div>

        {/* MAIN LAYOUT */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* EMPLOYEE LIST */}
          <section className="min-w-0 lg:col-span-2 bg-white rounded-xl shadow-sm p-5">
            <h2 className="text-xl font-semibold text-slate-800 mb-5">
              Employee Records
            </h2>

            <EmployeeList setEditingEmployee={setEditingEmployee} />
          </section>

          {/* EMPLOYEE FORM */}
          <section className="min-w-0 bg-white rounded-xl shadow-sm p-5">
            <h2 className="text-xl font-semibold text-slate-800 mb-5">
              {editingEmployee ? "Edit Employee" : "Add Employee"}
            </h2>

            <EmployeeForm
              editingEmployee={editingEmployee}
              setEditingEmployee={setEditingEmployee}
            />
          </section>
        </div>
      </div>
    </div>
  );
}

export default Dashboard;
