import api from "./api";
import { Attendance } from "../types/attendance";

export const getAttendances = async (): Promise<Attendance[]> => {
  const response = await api.get("/attendance");

  return response.data;
};

export const getMyAttendances = async (): Promise<Attendance[]> => {
  const response = await api.get("/attendance/my-attendance");

  return response.data.data || response.data;
};