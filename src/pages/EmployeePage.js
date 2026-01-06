import React, { useEffect, useState } from "react";
import { getEmployees, addEmployee,  deleteEmployee } from "../api/employeeApi";
import EmployeeForm from "../components/EmployeeForm";
import EmployeeList from "../components/EmployeeList";

function EmployeePage() {
  const [employees, setEmployees] = useState([]);

  const loadEmployees = async () => {
    const res = await getEmployees();
    setEmployees(res.data);
  };

  useEffect(() => {
    loadEmployees();
  }, []);

  const handleAdd = async (employee) => {
    await addEmployee(employee);
    loadEmployees();
  };

  return (
    <div>
      <h2>Employee Management System</h2>
      <EmployeeForm onAdd={handleAdd} />
      <EmployeeList employees={employees} />
    </div>
  );
}

export default EmployeePage;
