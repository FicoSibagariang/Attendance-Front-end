export interface Employee {
  id: number;
  name: string;
  email: string;
  role: "admin" | "employee";
  position: string;
  department: string;
}

export interface CreateEmployeeDto {
  name: string;
  email: string;
  password: string;
  role: "admin" | "employee";
  position: string;
  department: string;
}