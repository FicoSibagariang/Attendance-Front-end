export interface Attendance {
  id: number;
  user_id: number;
  attendance_date: string;
  check_in: string;
  check_out: string | null;
  photo: string;
  notes: string | null;
  status: "present" | "late" | "absent";

  user: {
    id: number;
    name: string;
    email: string;
    role: string;
    position: string;
    department: string;
  };
}