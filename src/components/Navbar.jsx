import React, { useContext, useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { UserDataContext } from '../context/UserContext.jsx'
import './Navbar.css'


const Navbar = () => {
  const { userDetail, setUserDetail, serverUrl, collapsed, setCollapsed } = useContext(UserDataContext)
  const [active, setActive] = useState('dashboard')
  const location = useLocation(); // <-- Get current URL
  console.log(!!userDetail)
  console.log(collapsed)

  // Function to check if link is active
  const isActive = (path) => {
    return location.pathname === path;
  };
  return (
    <div className={`sidebar bg-white vh-100 border-end transition ${collapsed ? "sidebar-collapsed" : "sidebar-expanded"}`} id="sidebar">
      <div className="sidebar-inner slimscroll">
        <div id="sidebar-menu" className="sidebar-menu">
          <ul>
            <li className="menu-title">
              <span className={collapsed ? "d-none" : "d-inline"}>Main Menu</span>
            </li>
            <li className={`submenu nav-item ${isActive(`/${userDetail?.role}/dashboard`) ? 'active bg-primary text-white' : ''}`} onClick={() => setActive('dashboard')}>
              <Link to={`${userDetail ? `/${userDetail.role}/dashboard` : ""}`} className="nav-link d-flex align-items-center"><i className="feather-grid me-2" /> <span className={collapsed ? "d-none" : "d-inline"}> Dashboard</span> <span className={collapsed ? "" : "menu-arrow"} /></Link>
            </li>
            {userDetail?.role == "teacher" && (
              <li className={`submenu nav-item ${isActive(`/${userDetail?.role}s`) ? 'active bg-primary text-white' : ''}`} onClick={() => setActive('students')}>
                <Link to={`${userDetail ? `/${userDetail.role}/students` : ""}`} className="nav-link d-flex align-items-center"><i className="fas fa-graduation-cap me-2" /> <span className={collapsed ? "d-none" : "d-inline"}> Students</span> <span className={collapsed ? "" : "menu-arrow"} /></Link>
              </li>
            )}
            <li className={`submenu nav-item ${isActive(`/${userDetail?.role}/teachers`) ? 'active bg-primary text-white' : ''} ${isActive(`/${userDetail?.role}/teachers/add`) ? 'active bg-primary text-white' : ''}`} onClick={() => setActive('teachers')}>
              <Link to={`${userDetail ? `/${userDetail.role}/teachers` : ""}`} className="nav-link d-flex align-items-center"><i className="fas fa-chalkboard-teacher me-2" /> <span className={collapsed ? "d-none" : "d-inline"}> Teachers</span> <span className={collapsed ? "" : "menu-arrow"} /></Link>
              <ul>
                <li><Link to="teachers.html">Teacher List</Link></li>
                <li><Link to="teacher-details.html">Teacher View</Link></li>
                <li><Link to="add-teacher.html">Teacher Add</Link></li>
                <li><Link to="edit-teacher.html">Teacher Edit</Link></li>
              </ul>
            </li>
            <li className="submenu">
              <Link to={`${userDetail ? `/${userDetail.role}/departments` : ""}`}><i className="fas fa-building" /> <span className={collapsed ? "d-none" : "d-inline"}> Departments</span> <span className={collapsed ? "" : "menu-arrow"} /></Link>
              <ul>
                <li><Link to="departments.html">Department List</Link></li>
                <li><Link to="add-department.html">Department Add</Link></li>
                <li><Link to="edit-department.html">Department Edit</Link></li>
              </ul>
            </li>
            <li className="submenu">
              <Link to={`${userDetail ? `/${userDetail.role}/subjects` : ""}`}><i className="fas fa-book-reader" /> <span className={collapsed ? "d-none" : "d-inline"}> Subjects</span> <span className={collapsed ? "" : "menu-arrow"} /></Link>
              <ul>
                <li><Link to="subjects.html">Subject List</Link></li>
                <li><Link to="add-subject.html">Subject Add</Link></li>
                <li><Link to="edit-subject.html">Subject Edit</Link></li>
              </ul>
            </li>
            <li className="submenu">
              <Link to={`${userDetail ? `/${userDetail.role}/invoices` : ""}`}><i className="fas fa-clipboard" /> <span className={collapsed ? "d-none" : "d-inline"}> Invoices</span> <span className={collapsed ? "" : "menu-arrow"} /></Link>
              <ul>
                <li><Link to="invoices.html">Invoices List</Link></li>
                <li><Link to="invoice-grid.html">Invoices Grid</Link></li>
                <li><Link to="add-invoice.html">Add Invoices</Link></li>
                <li><Link to="edit-invoice.html">Edit Invoices</Link></li>
                <li><Link to="view-invoice.html">Invoices Details</Link></li>
                <li><Link to="invoices-settings.html">Invoices Settings</Link></li>
              </ul>
            </li>
            <li className="menu-title">
              <span className={collapsed ? "d-none" : "d-inline"}>Management</span>
            </li>
            <li className="submenu">
              <Link to={`${userDetail ? `/${userDetail.role}/accounts` : ""}`}><i className="fas fa-file-invoice-dollar" /> <span className={collapsed ? "d-none" : "d-inline"}> Accounts</span> <span className={collapsed ? "" : "menu-arrow"} /></Link>
              <ul>
                <li><a href="fees-collections.html">Fees Collection</a></li>
                <li><a href="expenses.html">Expenses</a></li>
                <li><a href="salary.html">Salary</a></li>
                <li><a href="add-fees-collection.html">Add Fees</a></li>
                <li><a href="add-expenses.html">Add Expenses</a></li>
                <li><a href="add-salary.html">Add Salary</a></li>
              </ul>
            </li>
            <li>
              <Link to={`${userDetail ? `/${userDetail.role}/holiday` : ""}`}><i className="fas fa-holly-berry" /> <span className={collapsed ? "d-none" : "d-inline"}>Holiday</span></Link>
            </li>
            <li>
              <Link to={`${userDetail ? `/${userDetail.role}/fees` : ""}`}><i className="fas fa-comment-dollar" /> <span className={collapsed ? "d-none" : "d-inline"}>Fees</span></Link>
            </li>
            <li>
              <Link to={`${userDetail ? `/${userDetail.role}/exam` : ""}`}><i className="fas fa-clipboard-list" /> <span className={collapsed ? "d-none" : "d-inline"}>Exam list</span></Link>
            </li>
            <li>
              <Link to={`${userDetail ? `/${userDetail.role}/event` : ""}`}><i className="fas fa-calendar-day" /> <span className={collapsed ? "d-none" : "d-inline"}>Events</span></Link>
            </li>
            <li>
              <Link to={`${userDetail ? `/${userDetail.role}/time-table` : ""}`}><i className="fas fa-table" /> <span className={collapsed ? "d-none" : "d-inline"}>Time Table</span></Link>
            </li>
            <li>
              <a href="library.html"><i className="fas fa-book" /> <span className={collapsed ? "d-none" : "d-inline"}>Library</span></a>
            </li>
            <li className="submenu">
              <Link to={`${userDetail ? `/${userDetail.role}/blogs` : ""}`}><i className="fa fa-newspaper" /> <span className={collapsed ? "d-none" : "d-inline"}> Blogs</span>
                <span className="menu-arrow" />
              </Link>
              <ul>
                <li><a href="blog.html">All Blogs</a></li>
                <li><a href="add-blog.html">Add Blog</a></li>
                <li><a href="edit-blog.html">Edit Blog</a></li>
              </ul>
            </li>
            <li>
              <Link to={`${userDetail ? `/${userDetail.role}/settings` : ""}`}><i className="fas fa-cog" /> <span className={collapsed ? "d-none" : "d-inline"}>Settings</span></Link>
            </li>
            {/* <li className="menu-title">
              <span className={collapsed ? "d-none" : "d-inline"}>Pages</span>
            </li> */}
            {/* <li className="submenu">
              <Link to={`${userDetail ? `/${userDetail.role}/authentication` : ""}`}><i className="fas fa-shield-alt" /> <span className={collapsed ? "d-none" : "d-inline"}> Authentication </span> <span className={collapsed ? "" : "menu-arrow"} /></Link>
              <ul>
                <li><a href="login.html">Login</a></li>
                <li><a href="register.html">Register</a></li>
                <li><a href="forgot-password.html">Forgot Password</a></li>
                <li><a href="error-404.html">Error Page</a></li>
              </ul>
            </li> */}
            {/* <li>
              <Link to={`${userDetail ? `/${userDetail.role}/blank-page` : ""}`}><i className="fas fa-file" /> <span className={collapsed ? "d-none" : "d-inline"}>Blank Page</span></Link>
            </li> */}
            <li className="menu-title">
              <span className={collapsed ? "d-none" : "d-inline"}>Others</span>
            </li>
            <li>
              <Link to={`${userDetail ? `/${userDetail.role}/sports` : ""}`}><i className="fas fa-baseball-ball" /> <span className={collapsed ? "d-none" : "d-inline"}>Sports</span></Link>
            </li>
            <li>
              <Link to={`${userDetail ? `/${userDetail.role}/hostel` : ""}`}><i className="fas fa-hotel" /> <span className={collapsed ? "d-none" : "d-inline"}>Hostel</span></Link>
            </li>
            <li>
              <Link to={`${userDetail ? `/${userDetail.role}/transport` : ""}`}><i className="fas fa-bus" /> <span className={collapsed ? "d-none" : "d-inline"}>Transport</span></Link>
            </li>
            <li className="submenu">
              <Link to={''}><i className="fas fa-code" /> <span className={collapsed ? "d-none" : "d-inline"}>Multi Level</span> <span className={collapsed ? "" : "menu-arrow"} /></Link>
            </li>
          </ul>
        </div>
      </div>

    </div>
  )
}

export default Navbar
