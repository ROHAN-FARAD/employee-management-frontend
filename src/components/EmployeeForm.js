import React, { useState } from "react";

function EmployeeForm({ onAdd }) {
  const [employee, setEmployee] = useState({
    name: "",
    email: "",
    department: "",
    salary: ""
  });

  const handleChange = (e) => {
    setEmployee({ ...employee, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    onAdd(employee);
    setEmployee({ name: "", email: "", department: "", salary: "" });
  };

  return (
    <form className="employee-form" onSubmit={handleSubmit}>
      <input name="name" placeholder="Name" value={employee.name} onChange={handleChange} required />
      <input name="email" placeholder="Email" value={employee.email} onChange={handleChange} required />
      <input name="department" placeholder="Department" value={employee.department} onChange={handleChange} required />
      <input name="salary" placeholder="Salary" value={employee.salary} onChange={handleChange} required />
      <button type="submit">Add Employee</button>
    </form>
  );
}

export default EmployeeForm;
