
import { useContext } from "react";
import { useParams, Link } from "react-router-dom";
import { EmployeeContext } from "../Context/EmployeeContext";

function EmployeeDetails() {
  const { employees } = useContext(EmployeeContext);

  const { id } = useParams();

  const employee = employees.find(
    (emp) => emp.id === Number(id)
  );

  if (!employee) {
    return (
      <div className="min-h-screen bg-slate-100 flex items-center justify-center px-6 py-8">

        <div className="w-full max-w-md rounded-2xl bg-white p-8 text-center shadow-lg border border-slate-200">

          <div className="mx-auto mb-5 flex h-16 w-16 items-center justify-center rounded-2xl bg-red-50 text-red-500">
            <svg
              width="32"
              height="32"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <circle cx="12" cy="12" r="10" />
              <path d="M12 8v4" />
              <path d="M12 16h.01" />
            </svg>
          </div>

          <h2 className="text-2xl font-bold text-slate-800">
            Employee Not Found
          </h2>

          <p className="mt-2 text-sm text-slate-500">
            The employee record you're looking for does not exist.
          </p>

          <Link
            to="/"
            className="mt-6 inline-block rounded-xl bg-blue-600 px-6 py-3 text-sm font-semibold text-white transition hover:bg-blue-700"
          >
            Back to Dashboard
          </Link>

        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-100 px-6 py-8 md:px-12 md:py-10 lg:px-16">

      {/* HEADER */}
      <header className="mb-8 flex flex-wrap items-center justify-between gap-4">

        <div>
          <h1 className="text-3xl font-bold text-slate-800">
            Employee Details
          </h1>

          <p className="mt-2 text-sm text-slate-500">
            View complete employee information
          </p>
        </div>

        <Link
          to="/"
          className="rounded-xl bg-white border border-slate-200 px-5 py-3 text-sm font-semibold text-slate-700 shadow-sm transition hover:bg-slate-50"
        >
          ← Back to Dashboard
        </Link>

      </header>

      {/* EMPLOYEE PROFILE CARD */}
      <div className="mx-auto max-w-3xl overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">

        {/* PROFILE HEADER */}
        <div className="bg-linear-to-r from-blue-600 to-indigo-600 px-6 py-10 text-center">

          <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-2xl border-4 border-white/30 bg-white text-3xl font-bold text-blue-700 shadow-lg">
            {employee.name.charAt(0).toUpperCase()}
          </div>

          <h2 className="mt-4 text-2xl font-bold text-white">
            {employee.name}
          </h2>

          <p className="mt-1 text-sm font-medium text-blue-100">
            {employee.role}
          </p>

          <span className="mt-4 inline-block rounded-full bg-white/20 px-4 py-1.5 text-xs font-semibold text-white">
            Employee ID: {employee.id}
          </span>

        </div>

        {/* EMPLOYEE INFORMATION */}
        <div className="p-6 md:p-8">

          <h3 className="mb-6 text-lg font-bold text-slate-800">
            Personal & Employment Information
          </h3>

          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">

            {/* NAME */}
            <div className="rounded-xl bg-slate-50 p-5">
              <p className="text-xs font-medium uppercase tracking-wide text-slate-400">
                Employee Name
              </p>

              <p className="mt-2 wrap-break-word text-base font-semibold text-slate-800">
                {employee.name}
              </p>
            </div>

            {/* ROLE */}
            <div className="rounded-xl bg-slate-50 p-5">
              <p className="text-xs font-medium uppercase tracking-wide text-slate-400">
                Employee Role
              </p>

              <p className="mt-2 wrap-break-word text-base font-semibold text-slate-800">
                {employee.role}
              </p>
            </div>

            {/* DEPARTMENT */}
            <div className="rounded-xl bg-slate-50 p-5">
              <p className="text-xs font-medium uppercase tracking-wide text-slate-400">
                Department
              </p>

              <p className="mt-2 text-base font-semibold text-slate-800">
                {employee.department || "Not specified"}
              </p>
            </div>

            {/* SALARY */}
            <div className="rounded-xl bg-emerald-50 p-5">
              <p className="text-xs font-medium uppercase tracking-wide text-emerald-600">
                Monthly Salary
              </p>

              <p className="mt-2 text-xl font-bold text-emerald-700">
                ₹{Number(employee.salary).toLocaleString("en-IN")}
              </p>
            </div>

          </div>

        </div>

        {/* FOOTER */}
        <div className="border-t border-slate-100 bg-slate-50 px-6 py-4 text-center">
          <p className="text-xs text-slate-400">
            Employee Management System
          </p>
        </div>

      </div>

    </div>
  );
}

export default EmployeeDetails;
