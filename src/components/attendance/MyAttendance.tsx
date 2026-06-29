import { useEffect, useState } from "react";
import { getMyAttendances } from "../../services/attendanceService";
import { Attendance } from "../../types/attendance";

import {
  Table,
  TableBody,
  TableCell,
  TableHeader,
  TableRow,
} from "../ui/table";

export default function MyAttendanceTable() {
  const [attendances, setAttendances] = useState<Attendance[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchAttendances();
  }, []);

  const fetchAttendances = async () => {
    try {
      setLoading(true);

      const data = await getMyAttendances();

      console.log("MY ATTENDANCE:", data);

      // memastikan data array
      setAttendances(Array.isArray(data) ? data : []);
    } catch (error) {
      console.error(error);
      alert("Gagal mengambil data attendance");
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="flex h-48 items-center justify-center">Loading...</div>
    );
  }

  return (
    <div className="overflow-hidden rounded-xl border border-gray-200 bg-white shadow-sm">
      {/* Header */}
      <div className="border-b p-5">
        <h3 className="text-lg font-semibold text-gray-800">
          My Attendance History
        </h3>
      </div>

      {/* Table */}
      <div className="overflow-x-auto">
        <Table>
          <TableHeader className="bg-gray-50">
            <TableRow>
              {["Tanggal", "Check In", "Check Out", "Status", "Notes"].map(
                (header) => (
                  <TableCell
                    key={header}
                    isHeader
                    className="p-4 text-center text-xs font-semibold uppercase"
                  >
                    {header}
                  </TableCell>
                ),
              )}
            </TableRow>
          </TableHeader>

          <TableBody>
            {attendances.length > 0 ? (
              attendances.map((attendance) => (
                <TableRow key={attendance.id}>
                  {/* Tanggal */}
                  <TableCell className="p-4 text-center">
                    {attendance.attendance_date}
                  </TableCell>

                  {/* Check In */}
                  <TableCell className="p-4 text-center">
                    {attendance.check_in || "-"}
                  </TableCell>

                  {/* Check Out */}
                  <TableCell className="p-4 text-center">
                    {attendance.check_out || "-"}
                  </TableCell>

                  {/* Status */}
                  <TableCell className="p-4 text-center">
                    <span
                      className={`inline-flex rounded-full px-3 py-1 text-xs font-semibold ${
                        attendance.status === "present"
                          ? "bg-green-100 text-green-700"
                          : attendance.status === "late"
                            ? "bg-yellow-100 text-yellow-700"
                            : "bg-red-100 text-red-700"
                      }`}
                    >
                      {attendance.status === "present"
                        ? "Present"
                        : attendance.status === "late"
                          ? "Late"
                          : "Absent"}
                    </span>
                  </TableCell>

                  {/* Notes */}
                  <TableCell className="p-4 text-center">
                    {attendance.notes ?? "-"}
                  </TableCell>
                </TableRow>
              ))
            ) : (
              <TableRow>
                <TableCell
                  colSpan={5}
                  className="p-8 text-center text-gray-500"
                >
                  Belum ada riwayat absensi
                </TableCell>
              </TableRow>
            )}
          </TableBody>
        </Table>
      </div>
    </div>
  );
}
