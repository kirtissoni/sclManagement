import React, { useContext } from "react";
import { Navigate } from "react-router-dom";
import { UserDataContext } from "../context/UserContext.jsx";

const PublicRoute = ({children}) => {
  const { userDetail, loading } = useContext(UserDataContext);

  if (loading) {
    return (
      <div className="d-flex justify-content-center align-items-center vh-100">
        <div className="spinner-border text-primary" role="status">
          <span className="visually-hidden">Loading...</span>
        </div>
      </div>
    );
  }

  if (userDetail) {
    return <Navigate to={`/${userDetail.role}/dashboard`} replace />;
  }

  return children;
}

export default PublicRoute
