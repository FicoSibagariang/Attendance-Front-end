import api from "./api";
import {
  Employee,
  CreateEmployeeDto,
} from "../types/employee";

export const getEmployees = async (): Promise<Employee[]> => {
  const response = await api.get("/users");
  return response.data;
};

export const createEmployee = async (
  data: CreateEmployeeDto
): Promise<Employee> => {
  const response = await api.post(
    "/users",
    data
  );

  return response.data;
};

export const updateEmployee = async (
  id: number,
  data: Partial<Employee>
): Promise<Employee> => {
  const response = await api.put(
    `/users/${id}`,
    data
  );

  return response.data;
};

export const deleteEmployee = async (
  id: number
): Promise<void> => {
  await api.delete(`/users/${id}`);
};