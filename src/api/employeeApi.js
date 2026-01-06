import axios from "axios";

const API_URL = "http://localhost:9090/api/employees";

export const getEmployees = () => axios.get(API_URL);
export const addEmployee = (employee) => axios.post(API_URL, employee);
export const deleteEmployee = (id) => axios.delete(`${API_URL}/${id}`);
