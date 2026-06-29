import React, { useEffect, useState } from "react";
import { useDropzone } from "react-dropzone";
import ComponentCard from "../common/ComponentCard";

interface AttendanceResponse {
  id: number;
  user_id: number;
  attendance_date: string;
  check_in: string;
  check_out?: string | null;
  photo: string;
  status: string;
  notes?: string | null;
  createdAt: string;
  updatedAt: string;
}

const EmployeeCheckIn: React.FC = () => {
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [previewUrl, setPreviewUrl] = useState<string | null>(null);
  const [notes, setNotes] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [apiResponse, setApiResponse] = useState<AttendanceResponse | null>(
    null,
  );

  // membersihkan memory browser
  useEffect(() => {
    return () => {
      if (previewUrl) {
        URL.revokeObjectURL(previewUrl);
      }
    };
  }, [previewUrl]);

  // upload file
  const onDrop = (acceptedFiles: File[]) => {
    if (acceptedFiles.length === 0) return;

    const file = acceptedFiles[0];

    // validasi ukuran maksimal 5MB
    if (file.size > 5 * 1024 * 1024) {
      alert("Ukuran file maksimal 5 MB");
      return;
    }

    if (previewUrl) {
      URL.revokeObjectURL(previewUrl);
    }

    setSelectedFile(file);
    setPreviewUrl(URL.createObjectURL(file));
  };

  const { getRootProps, getInputProps, isDragActive, fileRejections } =
    useDropzone({
      onDrop,
      accept: {
        "image/png": [],
        "image/jpeg": [],
        "image/webp": [],
      },
      maxSize: 5 * 1024 * 1024,
      multiple: false,
    });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!selectedFile) {
      alert("Silakan upload foto terlebih dahulu.");
      return;
    }

    const token = localStorage.getItem("access_token");

    if (!token) {
      alert("Silakan login terlebih dahulu.");
      return;
    }

    setIsLoading(true);

    try {
      const formData = new FormData();

      formData.append("photo", selectedFile);

      if (notes.trim()) {
        formData.append("notes", notes);
      }

      const response = await fetch(
        "http://localhost:3000/attendance/check-in",
        {
          method: "POST",
          headers: {
            Authorization: `Bearer ${token}`,
          },
          body: formData,
        },
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Gagal melakukan check-in");
      }

      setApiResponse(data);

      alert("Check-in berhasil!");

      // reset form
      setSelectedFile(null);

      if (previewUrl) {
        URL.revokeObjectURL(previewUrl);
      }

      setPreviewUrl(null);
      setNotes("");
    } catch (error: any) {
      console.error(error);
      alert(error.message || "Terjadi kesalahan.");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="max-w-4xl mx-auto p-4 space-y-6">
      <ComponentCard title="Form Check-In Karyawan">
        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Upload Foto */}
            <div className="space-y-2">
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">
                Foto Kehadiran
                <span className="text-red-500"> *</span>
              </label>

              <div className="border border-dashed rounded-xl border-gray-300 hover:border-brand-500 transition">
                <div
                  {...getRootProps()}
                  className={`p-6 rounded-xl min-h-[250px] flex flex-col justify-center items-center cursor-pointer
                  ${
                    isDragActive
                      ? "bg-gray-100 dark:bg-gray-800"
                      : "bg-gray-50 dark:bg-gray-900"
                  }`}
                >
                  <input {...getInputProps()} />

                  {previewUrl ? (
                    <div className="flex flex-col items-center">
                      <img
                        src={previewUrl}
                        alt="Preview"
                        className="max-h-[200px] rounded-lg object-cover mb-4"
                      />

                      <span className="text-sm text-brand-500 underline">
                        Ganti Foto
                      </span>
                    </div>
                  ) : (
                    <>
                      <div className="mb-4">
                        <div className="w-14 h-14 rounded-full bg-gray-200 flex justify-center items-center">
                          📷
                        </div>
                      </div>

                      <h4 className="font-semibold text-gray-800 dark:text-white">
                        {isDragActive
                          ? "Lepaskan Foto"
                          : "Ambil atau Seret Foto"}
                      </h4>

                      <p className="text-xs text-gray-500 mt-2 text-center">
                        Format JPG, PNG, WEBP
                        <br />
                        Maksimal 5 MB
                      </p>
                    </>
                  )}
                </div>
              </div>

              {fileRejections.length > 0 && (
                <p className="text-red-500 text-sm">
                  File harus JPG, PNG, WEBP dan maksimal 5 MB.
                </p>
              )}
            </div>

            {/* Notes */}
            <div className="flex flex-col justify-between space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                  Catatan Tambahan
                </label>

                <textarea
                  rows={6}
                  placeholder="Contoh: Terlambat karena ban bocor..."
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  className="w-full rounded-xl border border-gray-300 p-3 text-sm dark:bg-gray-900 dark:border-gray-700"
                />
              </div>

              <button
                type="submit"
                disabled={isLoading}
                className={`w-full rounded-xl py-3 font-semibold text-white transition
                ${
                  isLoading
                    ? "bg-gray-400 cursor-not-allowed"
                    : "bg-emerald-600 hover:bg-emerald-700"
                }`}
              >
                {isLoading ? "Mengirim..." : "Check-In Sekarang"}
              </button>
            </div>
          </div>
        </form>
      </ComponentCard>

      {/* Response */}
      {apiResponse && (
        <ComponentCard title="Status Kehadiran">
          <div className="rounded-xl border border-emerald-200 bg-emerald-50 p-5 space-y-3">
            <div className="flex justify-between">
              <span>Status</span>

              <span
                className={`px-3 py-1 rounded-full text-xs font-bold
                ${
                  apiResponse.status === "late"
                    ? "bg-yellow-100 text-yellow-700"
                    : "bg-emerald-100 text-emerald-700"
                }`}
              >
                {apiResponse.status === "late" ? "TERLAMBAT" : "HADIR"}
              </span>
            </div>

            <div className="grid grid-cols-2 gap-3 text-sm">
              <div>
                <strong>User ID:</strong> {apiResponse.user_id}
              </div>

              <div>
                <strong>Tanggal:</strong> {apiResponse.attendance_date}
              </div>

              <div>
                <strong>Waktu Masuk:</strong>{" "}
                {apiResponse.check_in
                  ? new Date(apiResponse.check_in).toLocaleTimeString("id-ID")
                  : "-"}
              </div>

              <div>
                <strong>Catatan:</strong> {apiResponse.notes || "-"}
              </div>
            </div>
          </div>
        </ComponentCard>
      )}
    </div>
  );
};

export default EmployeeCheckIn;
