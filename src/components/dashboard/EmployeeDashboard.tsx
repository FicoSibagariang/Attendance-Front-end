import { useEffect, useState } from "react";

import {
  Clock,
  CalendarDays,
  CircleAlert,
  Building2,
  User,
} from "lucide-react";

import {
  EmployeeDashboardData,
  getEmployeeDashboard,
} from "../../services/dashboardService";

export default function EmployeeDashboard() {
  const [dashboard, setDashboard] = useState<EmployeeDashboardData>({
    employee_name: "",
    department: "",
    today_status: "",
    check_in: null,
    check_out: null,
    total_attendance_month: 0,
    total_late_month: 0,
  });

  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchDashboard();
  }, []);

  const fetchDashboard = async () => {
    try {
      const data = await getEmployeeDashboard();

      console.log(data);

      setDashboard(data);
    } finally {
      setLoading(false);
    }
  };

  const getStatusColor = () => {
    switch (dashboard.today_status) {
      case "present":
        return "bg-green-100 text-green-700";

      case "late":
        return "bg-yellow-100 text-yellow-700";

      default:
        return "bg-red-100 text-red-700";
    }
  };

  const metrics = [
    {
      title: "Check In",
      value: dashboard.check_in ?? "--:--",
      icon: <Clock className="text-blue-600" />,
      bg: "bg-blue-100",
    },

    {
      title: "Check Out",
      value: dashboard.check_out ?? "--:--",
      icon: <Clock className="text-green-600" />,
      bg: "bg-green-100",
    },

    {
      title: "Attendance This Month",
      value: dashboard.total_attendance_month,
      icon: <CalendarDays className="text-indigo-600" />,
      bg: "bg-indigo-100",
    },

    {
      title: "Late This Month",
      value: dashboard.total_late_month,
      icon: <CircleAlert className="text-yellow-600" />,
      bg: "bg-yellow-100",
    },
  ];

  if (loading) {
    return (
      <div className="flex h-60 items-center justify-center">
        Loading...
      </div>
    );
  }

  return (
    <div className="space-y-6">

      {/* Welcome Card */}
      <div className="rounded-3xl bg-gradient-to-r from-blue-600 to-indigo-600 p-8 text-white shadow-lg">
        <h2 className="text-3xl font-bold">
          Welcome Back,
        </h2>

        <p className="mt-2 text-xl">
          {dashboard.employee_name}
        </p>

        <div className="mt-6 flex flex-wrap gap-6">

          <div className="flex items-center gap-2">
            <Building2 size={18} />
            {dashboard.department}
          </div>

          <div className="flex items-center gap-2">
            <User size={18} />

            <span
              className={`rounded-full px-3 py-1 text-sm font-semibold ${getStatusColor()}`}
            >
              {dashboard.today_status.replace("_", " ").toUpperCase()}
            </span>

          </div>

        </div>
      </div>

      {/* Cards */}
      <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-4">
        {metrics.map((item) => (
          <div
            key={item.title}
            className="rounded-3xl border border-gray-200 bg-white p-6 shadow-sm transition hover:-translate-y-1 hover:shadow-lg"
          >
            <div
              className={`flex h-14 w-14 items-center justify-center rounded-2xl ${item.bg}`}
            >
              {item.icon}
            </div>

            <p className="mt-5 text-sm text-gray-500">
              {item.title}
            </p>

            <h3 className="mt-2 text-2xl font-bold">
              {item.value}
            </h3>
          </div>
        ))}
      </div>
    </div>
  );
}