import React, { useEffect, useContext } from 'react'
import { Navigate, useNavigate } from 'react-router-dom'
import { UserDataContext } from '../context/UserContext.jsx'

const ProtectedRoute = ({ children, allowedRoles }) => {
  const { userDetail, setUserDetail, loading } = useContext(UserDataContext)

  const navigate = useNavigate()

  // useEffect(() => {
  //   console.log(userDetail)
  //   if (userDetail == null) {
  //     navigate('/login')
  //   }
  //   else if (userDetail || userDetail.role == 'director') {
  //     console.log('object')
  //     navigate('/director/dashboard')
  //   } else if (userDetail || userDetail.role == 'teacher') {
  //     navigate('/teacher/dashboard')
  //   } else if (userDetail || userDetail.role == 'student') {
  //     navigate('/student/dashboard')
  //   }

  // }, [])

  if (loading) {
    return (<div className="d-flex justify-content-center align-items-center vh-100">
      <div className="spinner-border text-primary" role="status">
        <span className="visually-hidden">Loading...</span>
      </div>
    </div>) // spinner or skeleton
  }

  if (!userDetail) {
    return <Navigate to="/login" replace />;
  }

  if (allowedRoles && !allowedRoles.includes(userDetail.role)) {
    return <Navigate to={`/${userDetail.role}/dashboard`} replace />;
  }
  return (
    <>
      {children}
    </>
  )
}

export default ProtectedRoute
