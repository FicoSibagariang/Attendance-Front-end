import { useEffect, useState, useMemo } from "react";
import {
  getEmployees,
  deleteEmployee,
  createEmployee,
  updateEmployee,
} from "../../services/employeeService";

import { Employee } from "../../types/employee";
import { Modal } from "./EmployeeModal";

import { ChevronsUpDown, Trash2, Edit2, Search } from "lucide-react";

import {
  Table,
  TableBody,
  TableCell,
  TableHeader,
  TableRow,
} from "../ui/table";

export default function EmployeeTable() {
  const [employees, setEmployees] = useState<Employee[]>([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");

  // modal state
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false);
  const [isEditModalOpen, setIsEditModalOpen] = useState(false);
  const [selectedEmployee, setSelectedEmployee] = useState<Employee | null>(
    null,
  );

  const [formData, setFormData] = useState<{
    name: string;
    email: string;
    password: string;
    role: "admin" | "employee";
    position: string;
    department: string;
  }>({
    name: "",
    email: "",
    password: "",
    role: "employee",
    position: "",
    department: "",
  });

  const filteredEmployees = useMemo(() => {
    return employees.filter((employee) => {
      const keyword = search.toLowerCase();

      return (
        employee.name?.toLowerCase().includes(keyword) ||
        employee.email?.toLowerCase().includes(keyword) ||
        employee.position?.toLowerCase().includes(keyword) ||
        employee.department?.toLowerCase().includes(keyword) ||
        employee.role?.toLowerCase().includes(keyword)
      );
    });
  }, [employees, search]);

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>,
  ) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  // FETCH 
  const fetchEmployees = async () => {
    try {
      setLoading(true);
      const data = await getEmployees();
      setEmployees(data);
    } catch (error) {
      console.log(error);
      alert("Gagal mengambil data employee");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchEmployees();
  }, []);

  // EDIT 
  const handleEditClick = (employee: Employee) => {
    setSelectedEmployee(employee);
    // Set isi data lama ke formData state agar sinkron saat diedit
    setFormData({
      name: employee.name,
      email: employee.email,
      password: "", // password dikosongkan secara default untuk keamanan
      role: employee.role,
      position: employee.position,
      department: employee.department,
    });
    setIsEditModalOpen(true);
  };

  // DELETE 
  const handleDeleteClick = (employee: Employee) => {
    setSelectedEmployee(employee);
    setIsDeleteModalOpen(true);
  };

  const handleDelete = async () => {
    if (!selectedEmployee) return;

    try {
      await deleteEmployee(selectedEmployee.id);
      alert("Employee berhasil dihapus");
      setIsDeleteModalOpen(false);
      setSelectedEmployee(null);
      fetchEmployees();
    } catch (error) {
      console.log(error);
      alert("Gagal menghapus employee");
    }
  };

  const handleCreate = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    try {
      // validasi 
      if (
        !formData.name ||
        !formData.email ||
        !formData.password ||
        !formData.position ||
        !formData.department
      ) {
        alert("Semua field wajib diisi");
        return;
      }

      await createEmployee(formData);

      alert("Employee berhasil ditambahkan");

      // tutup modal
      setIsAddModalOpen(false);

      // reset form
      setFormData({
        name: "",
        email: "",
        password: "",
        role: "employee",
        position: "",
        department: "",
      });

      // refresh data tabel
      fetchEmployees();
    } catch (error: any) {
      console.log(error);

      alert(error.response?.data?.message || "Gagal menambah employee");
    }
  };

  const handleUpdate = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    if (!selectedEmployee) return;

    try {
      const payload = {
        name: formData.name,
        email: formData.email,
        role: formData.role,
        position: formData.position,
        department: formData.department,
      };

      if (formData.password.trim() !== "") {
        Object.assign(payload, {
          password: formData.password,
        });
      }

      await updateEmployee(selectedEmployee.id, payload);

      alert("Employee berhasil diperbarui");

      setIsEditModalOpen(false);
      setSelectedEmployee(null);

      // reset form
      setFormData({
        name: "",
        email: "",
        password: "",
        role: "employee",
        position: "",
        department: "",
      });

      fetchEmployees();
    } catch (error: any) {
      console.log(error);

      alert(error.response?.data?.message || "Gagal mengupdate employee");
    }
  };

  if (loading) {
    return (
      <div className="flex h-48 items-center justify-center text-sm text-gray-500">
        Loading...
      </div>
    );
  }

  return (
    <>
      <div className="overflow-hidden rounded-xl border border-gray-200 bg-white dark:border-white/[0.05] dark:bg-white/[0.03]">
        {/* HEADER */}
        <div className="border-b border-gray-200 p-5">
          <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
            <h3 className="text-lg font-semibold text-gray-800 dark:text-white">
              Employee List
            </h3>

            <button
              onClick={() => {
                setFormData({
                  name: "",
                  email: "",
                  password: "",
                  role: "employee",
                  position: "",
                  department: "",
                });
                setIsAddModalOpen(true);
              }}
              className="rounded-lg bg-blue-600 px-4 py-2 text-sm font-medium text-white hover:bg-blue-700 transition-colors shadow-sm"
            >
              + Add Employee
            </button>
          </div>

          {/* SEARCH */}
          <div className="relative mt-4">
            <Search className="absolute left-3 top-3 text-gray-400" size={18} />

            <input
              type="text"
              placeholder="Cari nama, email, role, position..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full rounded-lg border border-gray-200 pl-10 pr-4 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>
        </div>

        {/* TABLE */}
        <div className="max-w-full overflow-x-auto">
          <Table>
            {/* HEADER */}
            <TableHeader className="border-b border-gray-100 bg-gray-50 dark:border-white/[0.05] dark:bg-white/[0.02]">
              <TableRow>
                {[
                  "Nama",
                  "Email",
                  "Role",
                  "Position",
                  "Department",
                  "Action",
                ].map((header) => (
                  <TableCell
                    key={header}
                    isHeader
                    className="p-4 text-start text-xs font-semibold uppercase tracking-wide text-gray-600 dark:text-gray-300"
                  >
                    <div className="flex items-center gap-2">
                      {header}
                      {header !== "Action" && (
                        <ChevronsUpDown className="h-4 w-4 text-gray-400" />
                      )}
                    </div>
                  </TableCell>
                ))}
              </TableRow>
            </TableHeader>

            {/* BODY */}
            <TableBody>
              {filteredEmployees.length > 0 ? (
                filteredEmployees.map((employee) => (
                  <TableRow
                    key={employee.id}
                    className="border-b border-gray-100 hover:bg-gray-50/50 dark:border-white/[0.05] dark:hover:bg-white/[0.01]"
                  >
                    <TableCell className="p-4">
                      <span className="font-medium text-gray-800 dark:text-white">
                        {employee.name}
                      </span>
                    </TableCell>

                    <TableCell className="p-4 text-gray-600 dark:text-gray-300">
                      {employee.email}
                    </TableCell>

                    <TableCell className="p-4">
                      <span
                        className={`inline-flex rounded-full px-3 py-1 text-xs font-medium ${
                          employee.role === "admin"
                            ? "bg-blue-100 text-blue-700 dark:bg-blue-500/10 dark:text-blue-400"
                            : "bg-green-100 text-green-700 dark:bg-green-500/10 dark:text-green-400"
                        }`}
                      >
                        {employee.role}
                      </span>
                    </TableCell>

                    <TableCell className="p-4 text-gray-600 dark:text-gray-300">
                      {employee.position}
                    </TableCell>

                    <TableCell className="p-4 text-gray-600 dark:text-gray-300">
                      {employee.department}
                    </TableCell>

                    <TableCell className="p-4">
                      <div className="flex items-center gap-4">
                        <button
                          onClick={() => handleEditClick(employee)}
                          className="text-gray-400 transition hover:text-blue-600"
                        >
                          <Edit2 className="h-4 w-4" />
                        </button>

                        <button
                          onClick={() => handleDeleteClick(employee)}
                          className="text-gray-400 transition hover:text-red-600"
                        >
                          <Trash2 className="h-4 w-4" />
                        </button>
                      </div>
                    </TableCell>
                  </TableRow>
                ))
              ) : (
                <TableRow>
                  <TableCell
                    colSpan={6}
                    className="py-8 text-center text-gray-500"
                  >
                    Data employee tidak ditemukan
                  </TableCell>
                </TableRow>
              )}
            </TableBody>
          </Table>
        </div>
      </div>

      {/* ADD MODAL */}
      <Modal isOpen={isAddModalOpen} onClose={() => setIsAddModalOpen(false)}>
        <form onSubmit={handleCreate} className="space-y-5">
          <div>
            <h3 className="text-lg font-bold text-gray-900 dark:text-white">
              Tambah Karyawan Baru
            </h3>

            <p className="mt-1 text-xs text-gray-500 dark:text-gray-400">
              Silakan isi data informasi karyawan baru dengan lengkap.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div>
              <label className="mb-1.5 block text-xs font-semibold">
                Nama Lengkap
              </label>

              <input
                name="name"
                value={formData.name}
                onChange={handleChange}
                type="text"
                className="w-full rounded-lg border border-gray-200 px-3.5 py-2 text-sm"
                placeholder="Masukkan nama"
              />
            </div>

            <div>
              <label className="mb-1.5 block text-xs font-semibold">
                Email Address
              </label>

              <input
                name="email"
                value={formData.email}
                onChange={handleChange}
                type="email"
                className="w-full rounded-lg border border-gray-200 px-3.5 py-2 text-sm"
                placeholder="contoh@mail.com"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div>
              <label className="mb-1.5 block text-xs font-semibold">
                Password
              </label>

              <input
                name="password"
                value={formData.password}
                onChange={handleChange}
                type="password"
                className="w-full rounded-lg border border-gray-200 px-3.5 py-2 text-sm"
                placeholder="••••••••"
              />
            </div>

            <div>
              <label className="mb-1.5 block text-xs font-semibold">Role</label>

              <select
                name="role"
                value={formData.role}
                onChange={handleChange}
                className="w-full rounded-lg border border-gray-200 px-3.5 py-2 text-sm"
              >
                <option value="admin">Admin</option>
                <option value="employee">Employee</option>
              </select>
            </div>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div>
              <label className="mb-1.5 block text-xs font-semibold">
                Position
              </label>

              <input
                name="position"
                value={formData.position}
                onChange={handleChange}
                type="text"
                className="w-full rounded-lg border border-gray-200 px-3.5 py-2 text-sm"
                placeholder="Software Engineer"
              />
            </div>

            <div>
              <label className="mb-1.5 block text-xs font-semibold">
                Department
              </label>

              <input
                name="department"
                value={formData.department}
                onChange={handleChange}
                type="text"
                className="w-full rounded-lg border border-gray-200 px-3.5 py-2 text-sm"
                placeholder="Technology"
              />
            </div>
          </div>

          <div className="flex justify-end gap-2.5 border-t border-gray-100 pt-4">
            <button
              type="button"
              onClick={() => setIsAddModalOpen(false)}
              className="rounded-lg border px-4 py-2 text-sm"
            >
              Batal
            </button>

            <button
              type="submit"
              className="rounded-lg bg-blue-600 px-4 py-2 text-sm font-medium text-white hover:bg-blue-700"
            >
              Tambah Data
            </button>
          </div>
        </form>
      </Modal>

      {/* EDIT MODAL */}
      <Modal
        isOpen={isEditModalOpen}
        onClose={() => {
          setIsEditModalOpen(false);
          setSelectedEmployee(null);
        }}
      >
        {selectedEmployee && (
          <form onSubmit={handleUpdate} className="space-y-5">
            <div>
              <h3 className="text-lg font-bold text-gray-900 dark:text-white">
                Edit Informasi Karyawan
              </h3>
              <p className="mt-1 text-xs text-gray-500 dark:text-gray-400">
                Perbarui data karyawan yang dipilih di bawah ini.
              </p>
            </div>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div>
                <label className="mb-1.5 block text-xs font-semibold text-gray-700 dark:text-gray-300">
                  Nama Lengkap
                </label>
                <input
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  type="text"
                  className="w-full rounded-lg border border-gray-200 bg-transparent px-3.5 py-2 text-sm focus:outline-none focus:ring-1 focus:ring-blue-500 dark:border-gray-700 dark:text-white"
                />
              </div>
              <div>
                <label className="mb-1.5 block text-xs font-semibold text-gray-700 dark:text-gray-300">
                  Email Address
                </label>
                <input
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  type="email"
                  className="w-full rounded-lg border border-gray-200 bg-transparent px-3.5 py-2 text-sm focus:outline-none focus:ring-1 focus:ring-blue-500 dark:border-gray-700 dark:text-white"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div>
                <label className="mb-1.5 block text-xs font-semibold text-gray-700 dark:text-gray-300">
                  Password
                </label>
                <input
                  name="password"
                  value={formData.password}
                  onChange={handleChange}
                  type="password"
                  placeholder="Kosongkan jika tidak diubah"
                  className="w-full rounded-lg border border-gray-200 bg-transparent px-3.5 py-2 text-sm focus:outline-none focus:ring-1 focus:ring-blue-500 dark:border-gray-700 dark:text-white"
                />
              </div>
              <div>
                <label className="mb-1.5 block text-xs font-semibold text-gray-700 dark:text-gray-300">
                  Role
                </label>
                <select
                  name="role"
                  value={formData.role}
                  onChange={handleChange}
                  className="w-full rounded-lg border border-gray-200 bg-transparent px-3.5 py-2 text-sm focus:outline-none focus:ring-1 focus:ring-blue-500 dark:border-gray-700 dark:bg-gray-900 dark:text-white"
                >
                  <option value="admin">Admin</option>
                  <option value="employee">Employee</option>
                </select>
              </div>
            </div>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div>
                <label className="mb-1.5 block text-xs font-semibold text-gray-700 dark:text-gray-300">
                  Position
                </label>
                <input
                  name="position"
                  value={formData.position}
                  onChange={handleChange}
                  type="text"
                  className="w-full rounded-lg border border-gray-200 bg-transparent px-3.5 py-2 text-sm focus:outline-none focus:ring-1 focus:ring-blue-500 dark:border-gray-700 dark:text-white"
                />
              </div>
              <div>
                <label className="mb-1.5 block text-xs font-semibold text-gray-700 dark:text-gray-300">
                  Department
                </label>
                <input
                  name="department"
                  value={formData.department}
                  onChange={handleChange}
                  type="text"
                  className="w-full rounded-lg border border-gray-200 bg-transparent px-3.5 py-2 text-sm focus:outline-none focus:ring-1 focus:ring-blue-500 dark:border-gray-700 dark:text-white"
                />
              </div>
            </div>

            <div className="flex justify-end gap-2.5 border-t border-gray-100 pt-4 dark:border-gray-800">
              <button
                type="button"
                onClick={() => {
                  setIsEditModalOpen(false);
                  setSelectedEmployee(null);
                }}
                className="rounded-lg border border-gray-200 px-4 py-2 text-sm text-gray-700 hover:bg-gray-50 dark:border-gray-700 dark:text-gray-300 dark:hover:bg-gray-800 transition-colors"
              >
                Batal
              </button>
              <button
                type="submit"
                className="rounded-lg bg-blue-600 px-4 py-2 text-sm font-medium text-white hover:bg-blue-700 transition-colors shadow-sm"
              >
                Simpan Perubahan
              </button>
            </div>
          </form>
        )}
      </Modal>

      {/* DELETE MODAL */}
      <Modal
        isOpen={isDeleteModalOpen}
        onClose={() => {
          setIsDeleteModalOpen(false);
          setSelectedEmployee(null);
        }}
        className="max-w-md"
      >
        {selectedEmployee && (
          <div className="space-y-5 text-center py-2">
            <div className="mx-auto flex items-center justify-center h-12 w-12 rounded-full bg-red-100 text-red-600 mb-2">
              <Trash2 className="w-6 h-6" />
            </div>
            <div>
              <h3 className="text-lg font-bold text-gray-900 dark:text-white">
                Hapus Employee
              </h3>
              <p className="text-sm text-gray-500 dark:text-gray-400 mt-2">
                Apakah Anda yakin ingin menghapus data{" "}
                <strong>{selectedEmployee.name}</strong>? Tindakan ini tidak
                dapat dibatalkan.
              </p>
            </div>
            <div className="flex items-center justify-center gap-3 pt-4 border-t border-gray-100 dark:border-gray-800">
              <button
                type="button"
                onClick={() => {
                  setIsDeleteModalOpen(false);
                  setSelectedEmployee(null);
                }}
                className="w-1/2 rounded-lg border border-gray-200 px-4 py-2 text-sm font-medium text-gray-700 hover:bg-gray-50 dark:border-gray-700 dark:text-gray-300 dark:hover:bg-gray-800 transition-colors"
              >
                Batal
              </button>
              <button
                type="button"
                onClick={handleDelete}
                className="w-1/2 rounded-lg bg-red-600 px-4 py-2 text-sm font-medium text-white hover:bg-red-700 transition-colors shadow-sm"
              >
                Ya, Hapus
              </button>
            </div>
          </div>
        )}
      </Modal>
    </>
  );
}
