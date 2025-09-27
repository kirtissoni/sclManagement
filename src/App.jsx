import React, { useContext } from "react";
import { Routes, Route, Navigate } from "react-router-dom";
import { UserDataContext } from "./context/UserContext.jsx";
import Login from "./components/auth/Login";
import LandingPage from "./components/LandingPage";
import AdminDashboard from "./components/admin/AdminDashboard";
import TeacherDashboard from "./components/teacher/TeacherDashboard";
import StudentDashboard from "./components/student/StudentDashboard";
import StudentsList from "./components/student/StudentsList";
import StudentAdd from "./components/student/StudentAdd.jsx";
import StudentInvoice from "./components/admin/StudentInvoice";
import TeacherSalary from "./components/admin/TeacherSalary";
import StudentViewInvoice from "./components/admin/StudentViewInvoice";
import Hostel from "./components/Hostel";
import AddRoom from "./components/AddRoom";
import Library from "./components/Library";
import AddBooks from "./components/AddBooks";
import Fees from "./components/Fees";
import AddFees from "./components/addFees";
import Exam from "./components/Exam";
import AddExam from "./components/AddExam";
import NotFound from "./components/NotFound";
import RequestForgotPass from "./components/auth/RequestForgotPass.jsx";
import ResetPassword from "./components/auth/ResetPassword.jsx";
import LoginByPassword from "./components/auth/LoginByPassword.jsx";
import LoginWithOtp from "./components/auth/LoginWithOtp.jsx";
import CreatePassword from "./components/auth/CreatePassword.jsx";
import ProtectedRoute from "./components/ProtectedRoute.jsx";
import PublicRoute from "./components/PublicRoute.jsx";
import TeacherList from "./components/teacher/TeacherList.jsx";
import TeacherAdd from "./components/teacher/TeacherAdd.jsx";

const App = () => {
  const { userDetail, setUserDetail, loading } = useContext(UserDataContext);
  return (
    <Routes>
      <Route path="/" element={<LandingPage />} />
      <Route
        path="/login"
        element={
          <PublicRoute>
            <Login />
          </PublicRoute>
        }
      />
      <Route
        path="/login-with-otp"
        element={
          <PublicRoute>
            <LoginWithOtp />
          </PublicRoute>
        }
      />
      <Route
        path="/create-password"
        element={
          <PublicRoute>
            <CreatePassword />
          </PublicRoute>
        }
      />
      <Route
        path="/login-with-password"
        element={
          <PublicRoute>
            <LoginByPassword />
          </PublicRoute>
        }
      />
      <Route
        path="/request-forgot-password"
        element={
          <PublicRoute>
            <RequestForgotPass />
          </PublicRoute>
        }
      />
      <Route
        path="/reset-password"
        element={
          <PublicRoute>
            <ResetPassword />
          </PublicRoute>
        }
      />
      <Route
        path="/director/dashboard"
        element={
          <ProtectedRoute allowedRoles={["director"]}>
            <AdminDashboard />
          </ProtectedRoute>
        }
      />
      <Route
        path="/teacher/dashboard"
        element={
          <ProtectedRoute allowedRoles={["teacher"]}>
            <TeacherDashboard />
          </ProtectedRoute>
        }
      />
      <Route
        path="/student/dashboard"
        element={
          <ProtectedRoute allowedRoles={["student"]}>
            <StudentDashboard />
          </ProtectedRoute>
        }
      />
      <Route
        path="/students"
        element={
          <ProtectedRoute>
            <StudentsList />
          </ProtectedRoute>
        }
      />
      <Route
        path="/student/add"
        element={
          <ProtectedRoute>
            <StudentAdd />
          </ProtectedRoute>
        }
      />
      <Route
        path="/director/teacher/invoice"
        element={
          <ProtectedRoute allowedRoles={["director"]}>
            <TeacherSalary />
          </ProtectedRoute>
        }
      />
      <Route
        path="/director/student/invoice"
        element={
          <ProtectedRoute allowedRoles={["director"]}>
            <StudentInvoice />
          </ProtectedRoute>
        }
      />
      <Route
        path="/director/student/invoice/view"
        element={
          <ProtectedRoute allowedRoles={["director"]}>
            <StudentViewInvoice />
          </ProtectedRoute>
        }
      />
      <Route
        path="/director/teachers"
        element={
          <ProtectedRoute allowedRoles={["director"]}>
            <TeacherList />
          </ProtectedRoute>
        }
      />
      <Route
        path="/director/teachers/add"
        element={
          <ProtectedRoute allowedRoles={["director"]}>
            <TeacherAdd />
          </ProtectedRoute>
        }
      />
      <Route
        path="/hostel"
        element={
          <ProtectedRoute>
            <Hostel />
          </ProtectedRoute>
        }
      />
      <Route
        path="/library"
        element={
          <ProtectedRoute>
            <Library />
          </ProtectedRoute>
        }
      />
      <Route
        path="/hostel/addRoom"
        element={
          <ProtectedRoute>
            <AddRoom />
          </ProtectedRoute>
        }
      />
      <Route
        path="/library/addBooks"
        element={
          <ProtectedRoute>
            <AddBooks />
          </ProtectedRoute>
        }
      />
      <Route
        path="/fees"
        element={
          <ProtectedRoute>
            <Fees />
          </ProtectedRoute>
        }
      />
      <Route
        path="/addFees"
        element={
          <ProtectedRoute>
            <AddFees />
          </ProtectedRoute>
        }
      />
      <Route
        path="/exam"
        element={
          <ProtectedRoute>
            <Exam />
          </ProtectedRoute>
        }
      />
      <Route
        path="/addExam"
        element={
          <ProtectedRoute>
            <AddExam />
          </ProtectedRoute>
        }
      />
      <Route path="*" element={<NotFound />} />
    </Routes>
  );
};

export default App;
