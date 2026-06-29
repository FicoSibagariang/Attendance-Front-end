import React, { useState } from "react";
import ComponentCard from "../common/ComponentCard";

interface CheckoutResponse {
  id: number;
  user_id: number;
  attendance_date: string;
  check_in: string;
  check_out: string;
  status: string;
  notes?: string;
}

const EmployeeCheckOut: React.FC = () => {
  const [loading, setLoading] = useState(false);
  const [response, setResponse] =
    useState<CheckoutResponse | null>(null);

  const handleCheckOut = async () => {
    const token = localStorage.getItem("access_token");

    if (!token) {
      alert("Silakan login terlebih dahulu");
      return;
    }

    try {
      setLoading(true);

      const res = await fetch(
        "http://localhost:3000/attendance/check-out",
        {
          method: "PUT",
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      const data = await res.json();

      if (!res.ok) {
        throw new Error(
          data.message || "Gagal melakukan check-out"
        );
      }

      setResponse(data);

      alert("Check-out berhasil");
    } catch (error: any) {
      console.log(error);
      alert(error.message || "Terjadi kesalahan");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-3xl mx-auto p-4">
      <ComponentCard title="Check-Out Karyawan">
        <div className="space-y-6">

          <div className="rounded-xl border border-gray-200 bg-gray-50 p-6 text-center">
            <h3 className="text-xl font-semibold mb-2">
              Selesai Bekerja?
            </h3>

            <p className="text-gray-500 mb-6">
              Tekan tombol di bawah untuk melakukan check-out.
            </p>

            <button
              onClick={handleCheckOut}
              disabled={loading}
              className={`rounded-xl px-6 py-3 font-semibold text-white transition
                ${
                  loading
                    ? "bg-gray-400 cursor-not-allowed"
                    : "bg-red-600 hover:bg-red-700"
                }`}
            >
              {loading
                ? "Memproses..."
                : "Check-Out Sekarang"}
            </button>
          </div>

          {response && (
            <div className="rounded-xl border border-emerald-200 bg-emerald-50 p-5 space-y-4">
              <h4 className="font-semibold text-lg text-emerald-700">
                Check-Out Berhasil
              </h4>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">

                <div>
                  <strong>Tanggal:</strong>
                  <br />
                  {response.attendance_date}
                </div>

                <div>
                  <strong>Check In:</strong>
                  <br />
                  {response.check_in
                    ? new Date(
                        response.check_in
                      ).toLocaleTimeString("id-ID")
                    : "-"}
                </div>

                <div>
                  <strong>Check Out:</strong>
                  <br />
                  {response.check_out
                    ? new Date(
                        response.check_out
                      ).toLocaleTimeString("id-ID")
                    : "-"}
                </div>

                <div>
                  <strong>Status:</strong>
                  <br />
                  <span
                    className={`inline-flex rounded-full px-3 py-1 text-xs font-medium ${
                      response.status === "late"
                        ? "bg-yellow-100 text-yellow-700"
                        : "bg-green-100 text-green-700"
                    }`}
                  >
                    {response.status}
                  </span>
                </div>
              </div>
            </div>
          )}
        </div>
      </ComponentCard>
    </div>
  );
};

export default EmployeeCheckOut;