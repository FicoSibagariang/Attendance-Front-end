import { useEffect, useMemo, useState } from "react";
import { Search, ChevronsUpDown } from "lucide-react";

import { getAttendances } from "../../services/attendanceService";
import { Attendance } from "../../types/attendance";

import {
  Table,
  TableBody,
  TableCell,
  TableHeader,
  TableRow,
} from "../ui/table";

export default function AttendanceTable() {
  const [attendances, setAttendances] = useState<Attendance[]>([]);
  const [loading, setLoading] = useState(true);

  // filter state
  const [search, setSearch] = useState("");
  const [selectedDate, setSelectedDate] = useState("");
  const [selectedMonth, setSelectedMonth] = useState("");

  // FETCH 
  const fetchAttendances = async () => {
    try {
      setLoading(true);

      const data = await getAttendances();

      console.log("Attendance API:", data);

      setAttendances(data);
    } catch (error) {
      console.log(error);
      alert("Gagal mengambil data attendance");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchAttendances();
  }, []);

  //  FILTER
  const filteredAttendances = useMemo(() => {
    return attendances.filter((attendance) => {
      // search nama/email
      const matchSearch =
        attendance.user?.name?.toLowerCase().includes(search.toLowerCase()) ||
        attendance.user?.email?.toLowerCase().includes(search.toLowerCase());

      // filter tanggal
      const matchDate = selectedDate
        ? attendance.attendance_date === selectedDate
        : true;

      // filter bulan
      const matchMonth = selectedMonth
        ? attendance.attendance_date.startsWith(selectedMonth)
        : true;

      return matchSearch && matchDate && matchMonth;
    });
  }, [attendances, search, selectedDate, selectedMonth]);

  if (loading) {
    return (
      <div className="flex h-48 items-center justify-center">Loading...</div>
    );
  }

  return (
    <div className="overflow-hidden rounded-xl border border-gray-200 bg-white">
      {/* HEADER */}
      <div className="border-b p-5">
        <h3 className="text-lg font-semibold mb-4">Attendance List</h3>

        {/* FILTER */}
        <div className="flex flex-col gap-3 md:flex-row">
          {/* SEARCH */}
          <div className="relative flex-1">
            <Search className="absolute left-3 top-3 text-gray-400" size={18} />

            <input
              type="text"
              placeholder="Cari nama atau email..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full rounded-lg border pl-10 pr-4 py-2"
            />
          </div>

          {/* FILTER TANGGAL */}
          <input
            type="date"
            value={selectedDate}
            onChange={(e) => setSelectedDate(e.target.value)}
            className="rounded-lg border px-4 py-2"
          />

          {/* FILTER BULAN */}
          <input
            type="month"
            value={selectedMonth}
            onChange={(e) => setSelectedMonth(e.target.value)}
            className="rounded-lg border px-4 py-2"
          />
        </div>
      </div>

      {/* TABLE */}
      <div className="overflow-x-auto">
        <Table className="w-full border-collapse">
          {/* Tambahkan border-b pada TableHeader */}
          <TableHeader className="border-b border-gray-200 bg-gray-50">
            <TableRow>
              {[
                "Nama",
                "Email",
                "Tanggal",
                "Check In",
                "Check Out",
                "Status",
              ].map((header) => (
                <TableCell
                  key={header}
                  isHeader
                  /* Ditambahkan border-r untuk garis pembatas vertikal antar kolom */
                  className="p-4 text-xs font-semibold uppercase border-r border-gray-200 last:border-r-0 text-gray-600"
                >
                  <div className="flex items-center gap-2">
                    {header}
                    <ChevronsUpDown size={14} className="text-gray-400" />
                  </div>
                </TableCell>
              ))}
            </TableRow>
          </TableHeader>

          <TableBody>
            {filteredAttendances.length > 0 ? (
              filteredAttendances.map((attendance) => (
                /* Ditambahkan border-b dan hover effect mirip seperti contoh kedua */
                <TableRow
                  key={attendance.id}
                  className="border-b border-gray-100 hover:bg-gray-50/50"
                >
                  {/* Ditambahkan border-r pada masing-masing Cell untuk efek kolom terpisah */}
                  <TableCell className="p-4 border-r border-gray-100 last:border-r-0 font-medium text-gray-800">
                    {attendance.user.name}
                  </TableCell>

                  <TableCell className="p-4 border-r border-gray-100 last:border-r-0 text-gray-600">
                    {attendance.user.email}
                  </TableCell>

                  <TableCell className="p-4 border-r border-gray-100 last:border-r-0 text-gray-600">
                    {attendance.attendance_date}
                  </TableCell>

                  <TableCell className="p-4 border-r border-gray-100 last:border-r-0 text-gray-600">
                    {attendance.check_in}
                  </TableCell>

                  <TableCell className="p-4 border-r border-gray-100 last:border-r-0 text-gray-600">
                    {attendance.check_out || "-"}
                  </TableCell>

                  <TableCell className="p-4 border-r border-gray-100 last:border-r-0">
                    <span
                      className={`inline-flex rounded-full px-3 py-1 text-xs font-medium ${
                        attendance.status === "present"
                          ? "bg-green-100 text-green-700"
                          : attendance.status === "late"
                            ? "bg-yellow-100 text-yellow-700"
                            : "bg-red-100 text-red-700"
                      }`}
                    >
                      {attendance.status}
                    </span>
                  </TableCell>
                </TableRow>
              ))
            ) : (
              <TableRow>
                <TableCell
                  colSpan={6}
                  className="text-center py-8 text-gray-500"
                >
                  Data attendance tidak ditemukan
                </TableCell>
              </TableRow>
            )}
          </TableBody>
        </Table>
      </div>
    </div>
  );
}
