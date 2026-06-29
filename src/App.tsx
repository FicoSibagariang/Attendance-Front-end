import { BrowserRouter as Router, Routes, Route } from "react-router-dom";

import SignIn from "./pages/AuthPages/SignIn";
import SignUp from "./pages/AuthPages/SignUp";
import NotFound from "./pages/OtherPage/NotFound";
import Employees from "./pages/Employees/Home";
import Attendance from "./pages/Attendances/Home";

import UserProfiles from "./pages/UserProfiles";
import Videos from "./pages/UiElements/Videos";
import Images from "./pages/UiElements/Images";
import Alerts from "./pages/UiElements/Alerts";
import Badges from "./pages/UiElements/Badges";
import Avatars from "./pages/UiElements/Avatars";
import Buttons from "./pages/UiElements/Buttons";

import LineChart from "./pages/Charts/LineChart";
import BarChart from "./pages/Charts/BarChart";

import Calendar from "./pages/Calendar";
import BasicTables from "./pages/Tables/BasicTables";
// import EmployeeTable from "./pages/Employees/Home";
// import AttendanceTable from "./pages/Attendances/Home";
import MyAttendance from "./pages/MyAttendances/Home";
import CheckinForm from "./pages/Check-in/Home";
import CheckoutForm from "./pages/Check-out/Home";
import AdminDashboard from "./pages/Dashboard/Home";
import EmployeeDashboard from "./pages/EmployeeDashboard/Home";
import FormElements from "./pages/Forms/FormElements";

import Blank from "./pages/Blank";
import DashboardRedirect from "./routes/DashboardRedirect";

import AppLayout from "./layout/AppLayout";
import { ScrollToTop } from "./components/common/ScrollToTop";
import ProtectedRoute from "./routes/ProtectedRoute";

export default function App() {
  return (
    <Router>
      <ScrollToTop />

      <Routes>
        {/* Dashboard Layout */}
        <Route
          element={
            <ProtectedRoute>
              <AppLayout />
            </ProtectedRoute>
          }
        >
          {/* Dashboard */}
          <Route path="/" element={<DashboardRedirect />} />

          {/* User */}
          <Route path="/users" element={<Employees />} />

          {/* Admin Dashboard */}
          <Route path="/dashboard" element={<AdminDashboard />} />

          {/* Admin Dashboard */}
          <Route path="/dashboard/me" element={<EmployeeDashboard />} />

          {/* Attendance */}
          <Route path="/attendance" element={<Attendance />} />

          {/* Check In */}
          <Route path="/attendance/check-in" element={<CheckinForm />} />

          {/* Check Out */}
          <Route path="/attendance/check-out" element={<CheckoutForm />} />

          {/* My Attendances */}
          <Route path="/attendance/my-attendance" element={<MyAttendance />} />

          {/* Profile */}
          <Route path="/profile" element={<UserProfiles />} />

          {/* Calendar */}
          <Route path="/calendar" element={<Calendar />} />

          {/* Blank Page */}
          <Route path="/blank" element={<Blank />} />

          {/* Forms */}
          <Route path="/form-elements" element={<FormElements />} />

          {/* Tables */}
          <Route path="/basic-tables" element={<BasicTables />} />

          {/* UI Elements */}
          <Route path="/alerts" element={<Alerts />} />
          <Route path="/avatars" element={<Avatars />} />
          <Route path="/badge" element={<Badges />} />
          <Route path="/buttons" element={<Buttons />} />
          <Route path="/images" element={<Images />} />
          <Route path="/videos" element={<Videos />} />

          {/* Charts */}
          <Route path="/line-chart" element={<LineChart />} />
          <Route path="/bar-chart" element={<BarChart />} />
        </Route>

        {/* Authentication */}
        <Route path="/signin" element={<SignIn />} />
        <Route path="/signup" element={<SignUp />} />

        {/* 404 */}
        <Route path="*" element={<NotFound />} />
        {/* <Route path="/users" element={<EmployeeTable />} />
        <Route path="/attendance" element={<AttendanceTable />} />
        <Route path="/attendance/check-in" element={<CheckinForm />} />
        <Route path="/attendance/check-out" element={<CheckoutForm />} />
        <Route path="/attendance/my-attendance" element={<MyAttendance />} /> */}
      </Routes>
    </Router>
  );
}
