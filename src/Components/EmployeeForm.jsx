
import { useState, useEffect } from "react";
import useEmployees from "../Hooks/useEmployees";

function EmployeeForm({ editingEmployee, setEditingEmployee }) {
  const { addEmployee, updateEmployee } = useEmployees();

  const [name, setName] = useState("");
  const [role, setRole] = useState("");
  const [salary, setSalary] = useState("");
  const [errors, setErrors] = useState({});
  const [department, setDepartment] = useState("");

  useEffect(() => {
    if (editingEmployee) {
      setName(editingEmployee.name);
      setRole(editingEmployee.role);
      setSalary(editingEmployee.salary);
      setDepartment(editingEmployee.department || "");
    }
  }, [editingEmployee]);

  function validateForm() {
    const newErrors = {};

    if (!name.trim()) {
      newErrors.name = "Name is required";
    }

    if (!role.trim()) {
      newErrors.role = "Role is required";
    }

    if (!salary || Number(salary) <= 0) {
      newErrors.salary = "Enter a valid salary";
    }

    setErrors(newErrors);

    return Object.keys(newErrors).length === 0;
  }

  function resetForm() {
    setName("");
    setRole("");
    setSalary("");
    setDepartment("");
    setEditingEmployee(null);
    setErrors({});
  }

  function handleSubmit(e) {
    e.preventDefault();

    if (!validateForm()) {
      return;
    }

    if (editingEmployee) {
      updateEmployee({
        ...editingEmployee,
        name: name,
        role: role,
        salary: Number(salary),
        department: department,
      });
    } else {
      const newEmployee = {
        id: Date.now(),
        name: name,
        role: role,
        salary: Number(salary),
        department: department,
      };

      addEmployee(newEmployee);
    }

    resetForm();
  }

  const inputClass =
    "w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm text-slate-700 outline-none transition-all duration-200 placeholder:text-slate-400 focus:border-blue-500 focus:bg-white focus:ring-4 focus:ring-blue-500/10";

  const labelClass =
    "mb-2 block text-sm font-semibold text-slate-700";

  return (
    <div className="w-full">

      {/* FORM DESCRIPTION */}
      <div className="mb-6">
        <p className="text-sm leading-relaxed text-slate-500">
          {editingEmployee
            ? "Update employee information below."
            : "Enter employee details to create a new record."}
        </p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-5">

        {/* EMPLOYEE NAME */}
        <div>
          <label className={labelClass}>
            Employee Name
          </label>

          <input
            type="text"
            placeholder="e.g. Rahul Sharma"
            value={name}
            onChange={(e) => {
              setName(e.target.value);
              setErrors((prev) => ({ ...prev, name: "" }));
            }}
            className={inputClass}
          />

          {errors.name && (
            <p className="mt-2 text-xs font-medium text-red-500">
              {errors.name}
            </p>
          )}
        </div>

        {/* EMPLOYEE ROLE */}
        <div>
          <label className={labelClass}>
            Employee Role
          </label>

          <input
            type="text"
            placeholder="e.g. Frontend Developer"
            value={role}
            onChange={(e) => {
              setRole(e.target.value);
              setErrors((prev) => ({ ...prev, role: "" }));
            }}
            className={inputClass}
          />

          {errors.role && (
            <p className="mt-2 text-xs font-medium text-red-500">
              {errors.role}
            </p>
          )}
        </div>

        {/* SALARY */}
        <div>
          <label className={labelClass}>
            Monthly Salary (₹)
          </label>

          <input
            type="number"
            min="1"
            placeholder="e.g. 30000"
            value={salary}
            onChange={(e) => {
              setSalary(e.target.value);
              setErrors((prev) => ({ ...prev, salary: "" }));
            }}
            className={inputClass}
          />

          {errors.salary && (
            <p className="mt-2 text-xs font-medium text-red-500">
              {errors.salary}
            </p>
          )}
        </div>

        {/* DEPARTMENT */}
        <div>
          <label className={labelClass}>
            Department
          </label>

          <select
            value={department}
            onChange={(e) => setDepartment(e.target.value)}
            className={inputClass}
          >
            <option value="">Select Department</option>
            <option value="IT">IT</option>
            <option value="HR">HR</option>
            <option value="Finance">Finance</option>
            <option value="Marketing">Marketing</option>
          </select>
        </div>

        {/* SUBMIT BUTTON */}
        <button
          type="submit"
          className="w-full rounded-xl bg-blue-600 px-5 py-3.5 font-semibold text-white shadow-sm transition-all duration-200 hover:bg-blue-700 hover:shadow-md active:scale-[0.98]"
        >
          {editingEmployee ? "Update Employee" : "Add Employee"}
        </button>

        {/* CANCEL BUTTON */}
        {editingEmployee && (
          <button
            type="button"
            onClick={resetForm}
            className="w-full rounded-xl border border-slate-200 bg-white px-5 py-3 font-semibold text-slate-600 transition-all duration-200 hover:border-slate-300 hover:bg-slate-100 active:scale-[0.98]"
          >
            Cancel Editing
          </button>
        )}

      </form>
    </div>
  );
}

export default EmployeeForm;
