import api from "./api";

export interface DashboardMetrics {
  total_employee: number;
  present_today: number;
  late_today: number;
}

export interface EmployeeDashboardData {
  employee_name: string;
  department: string;
  today_status: string;
  check_in: string | null;
  check_out: string | null;
  total_attendance_month: number;
  total_late_month: number;
}

export const getDashboardMetrics = async (): Promise<DashboardMetrics> => {
  const response = await api.get("/dashboard");
  return response.data;
};

export const getEmployeeDashboard =
  async (): Promise<EmployeeDashboardData> => {
    const response = await api.get("/dashboard/me");
    return response.data;
  };
