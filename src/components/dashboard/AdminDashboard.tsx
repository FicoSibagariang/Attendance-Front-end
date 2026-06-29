import { useEffect, useState } from "react";
import { BoxIconLine, GroupIcon } from "../../icons";

import {
  getDashboardMetrics,
  DashboardMetrics,
} from "../../services/dashboardService";

export default function EcommerceMetrics() {
  const [metrics, setMetrics] = useState<DashboardMetrics>({
    total_employee: 0,
    present_today: 0,
    late_today: 0,
  });

  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchMetrics = async () => {
      try {
        const data = await getDashboardMetrics();

        console.log("Dashboard Metrics:", data);

        setMetrics(data);
      } catch (error) {
        console.error("Gagal mengambil dashboard metrics", error);
      } finally {
        setLoading(false);
      }
    };

    fetchMetrics();
  }, []);

  if (loading) {
    return (
      <div className="flex items-center justify-center h-40">
        Loading...
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 gap-4 md:grid-cols-3 md:gap-6 w-full">

      {/* Total Employee */}
      <div className="rounded-2xl border border-gray-200 bg-white p-5 dark:border-gray-800 dark:bg-white/[0.03] md:p-6">
        <div className="flex items-center justify-center w-12 h-12 bg-gray-100 rounded-xl dark:bg-gray-800">
          <GroupIcon className="text-gray-800 size-6 dark:text-white/90" />
        </div>

        <div className="mt-5">
          <span className="text-sm text-gray-500">
            Total Employees
          </span>

          <h4 className="mt-2 font-bold text-gray-800 text-title-sm dark:text-white">
            {metrics.total_employee}
          </h4>
        </div>
      </div>

      {/* Present Today */}
      <div className="rounded-2xl border border-gray-200 bg-white p-5 dark:border-gray-800 dark:bg-white/[0.03] md:p-6">
        <div className="flex items-center justify-center w-12 h-12 bg-green-100 rounded-xl">
          <BoxIconLine className="text-green-600 size-6" />
        </div>

        <div className="mt-5">
          <span className="text-sm text-gray-500">
            Present Today
          </span>

          <h4 className="mt-2 font-bold text-gray-800 text-title-sm dark:text-white">
            {metrics.present_today}
          </h4>
        </div>
      </div>

      {/* Late Today */}
      <div className="rounded-2xl border border-gray-200 bg-white p-5 dark:border-gray-800 dark:bg-white/[0.03] md:p-6">
        <div className="flex items-center justify-center w-12 h-12 bg-yellow-100 rounded-xl">
          <BoxIconLine className="text-yellow-600 size-6" />
        </div>

        <div className="mt-5">
          <span className="text-sm text-gray-500">
            Late Today
          </span>

          <h4 className="mt-2 font-bold text-gray-800 text-title-sm dark:text-white">
            {metrics.late_today}
          </h4>
        </div>
      </div>

    </div>
  );
}