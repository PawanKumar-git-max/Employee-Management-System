import { useState } from "react";
import { Link } from "react-router-dom";
import useEmployees from "../Hooks/useEmployees";

function EmployeeList({ setEditingEmployee }) {
  const { employees, deleteEmployee } = useEmployees();
  const [searchTerm, setSearchTerm] = useState("");

  function handleDelete(id) {
    if (window.confirm("Are you sure you want to delete this employee?")) {
      deleteEmployee(id);
    }
  }

  function handleEdit(employee) {
    setEditingEmployee(employee);
  }

  const filteredEmployees = employees.filter(
    (employee) =>
      employee.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      employee.role.toLowerCase().includes(searchTerm.toLowerCase()),
  );

  return (
    <div className="space-y-6">
      {/* SEARCH BAR */}
      <div className="relative w-full">
        <svg
          className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-slate-400"
          width="20"
          height="20"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <circle cx="11" cy="11" r="8" />
          <path d="m21 21-4.35-4.35" />
        </svg>

        <input
          type="text"
          placeholder="Search employees by name or role..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="w-full h-12 rounded-xl border border-slate-200 bg-slate-50 pl-12 pr-4 text-sm text-slate-700 placeholder:text-slate-400 shadow-sm outline-none transition-all duration-200 focus:border-blue-500 focus:bg-white focus:ring-4 focus:ring-blue-500/10"
        />
      </div>

      {/* EMPLOYEE COUNT */}
      <div className="flex items-center justify-between gap-3">
        <div>
          <h3 className="font-semibold text-slate-800">All Employees</h3>

          <p className="mt-1 text-xs text-slate-400">
            Manage your employee records
          </p>
        </div>

        <span className="shrink-0 rounded-full bg-blue-50 px-3 py-1.5 text-sm font-semibold text-blue-700">
          {filteredEmployees.length} Records
        </span>
      </div>

      {/* EMPLOYEE CARDS */}
      {filteredEmployees.length === 0 ? (
        <div className="rounded-2xl border border-dashed border-slate-300 bg-slate-50 px-4 py-14 text-center">
          <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-2xl bg-slate-200 text-slate-500">
            <svg
              width="26"
              height="26"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.8"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <circle cx="11" cy="11" r="8" />
              <path d="m21 21-4.35-4.35" />
            </svg>
          </div>

          <p className="text-lg font-semibold text-slate-700">
            No employees found
          </p>

          <p className="mt-2 text-sm text-slate-400">
            Try searching with another name or role.
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-4 xl:grid-cols-2">
          {filteredEmployees.map((employee) => (
            <div
              key={employee.id}
              className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm transition-all duration-200 hover:-translate-y-1 hover:border-blue-200 hover:shadow-lg"
            >
              {/* NAME AND ROLE */}
              <div className="flex items-start justify-between gap-3">
                <div className="flex min-w-0 items-center gap-3">
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-blue-100 text-lg font-bold text-blue-700">
                    {employee.name.charAt(0).toUpperCase()}
                  </div>

                  <div className="min-w-0">
                    <h3 className="truncate font-bold text-slate-800">
                      {employee.name}
                    </h3>

                    <p className="mt-1 truncate text-sm font-medium text-blue-600">
                      {employee.role}
                    </p>
                  </div>
                </div>

                <span className="shrink-0 rounded-lg bg-emerald-50 px-2.5 py-1.5 text-xs font-semibold text-emerald-700">
                  ID: {employee.id}
                </span>
              </div>

              {/* EMPLOYEE DETAILS */}
              <div className="mt-5 grid grid-cols-2 gap-4 border-t border-slate-100 pt-4">
                <div>
                  <p className="text-xs font-medium text-slate-400">
                    Department
                  </p>

                  <p className="mt-1 text-sm font-semibold text-slate-700">
                    {employee.department || "Not specified"}
                  </p>
                </div>

                <div>
                  <p className="text-xs font-medium text-slate-400">
                    Monthly Salary
                  </p>

                  <p className="mt-1 text-sm font-bold text-slate-800">
                    ₹{Number(employee.salary).toLocaleString("en-IN")}
                  </p>
                </div>
              </div>

              {/* ACTION BUTTONS */}
              <div className="mt-5 flex flex-wrap gap-2 border-t border-slate-100 pt-4">
                <Link
                  to={`/employees/${employee.id}`}
                  className="rounded-lg bg-blue-600 px-4 py-2.5 text-xs font-semibold text-white transition hover:bg-blue-700 active:scale-95"
                >
                  View Details
                </Link>

                <button
                  onClick={() => handleEdit(employee)}
                  className="rounded-lg bg-amber-50 px-4 py-2.5 text-xs font-semibold text-amber-700 transition hover:bg-amber-100 active:scale-95"
                >
                  Edit
                </button>

                <button
                  onClick={() => handleDelete(employee.id)}
                  className="rounded-lg bg-red-50 px-4 py-2.5 text-xs font-semibold text-red-600 transition hover:bg-red-100 active:scale-95"
                >
                  Delete
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default EmployeeList;
