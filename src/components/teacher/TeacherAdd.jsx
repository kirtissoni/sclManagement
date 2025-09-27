import React, { useState, useContext } from 'react'
import Header from '../Header'
import Navbar from '../Navbar'
import DatePicker from "react-datepicker";
import "react-datepicker/dist/react-datepicker.css";
import './TeacherAdd.css'
import { UserDataContext } from '../../context/UserContext.jsx'
import axios from 'axios';

const TeacherAdd = () => {
  const { serverUrl } = useContext(UserDataContext)
  const [teacherId, setTeacherId] = useState('');
  const [name, setName] = useState('');
  const [gender, setGender] = useState('');
  const [dateOfBirth, setDateOfBirth] = useState(null);
  const [phone, setPhone] = useState('');
  const [emailID, setEmailID] = useState('');
  const [graduation, setGraduation] = useState('');
  const [postGraduation, setPostGraduation] = useState('');
  const [mainSubject, setMainSubject] = useState('');
  const [otherSubjects, setOtherSubjects] = useState('');
  const [joiningDate, setJoiningDate] = useState(null);
  const [experience, setExperience] = useState('');
  const [address, setAddress] = useState('');
  const [city, setCity] = useState('');
  const [state, setState] = useState('');
  const [zipCode, setZipCode] = useState('');
  const [documents, setDocuments] = useState({
    photo: null,
    aadharCard: null,
    tenthMarksheet: null,
    twelfthMarksheet: null,
    graduationMarksheet: null,
    postGraduationMarksheet: null
  })

  // Function to handle date change and format it for backend
  const handleDateChange = (date) => {
    if (date) {
      // Format date to YYYY-MM-DD for backend
      const formattedDate = date.toISOString().split("T")[0];
      console.log("Send to backend:", formattedDate);
      setDateOfBirth(formattedDate)
    }
  };
  const handleJoiningDateChange = (date) => {
    if (date) {
      // Format date to YYYY-MM-DD for backend
      const formattedDate = date.toISOString().split("T")[0];
      console.log("Send to backend:", formattedDate);
      setJoiningDate(formattedDate)
    }
  };

  const handleFileChange = (e) => {
    console.log(e.target.files[0])
    setDocuments({ ...documents, [e.target.name]: e.target.files[0] })
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    try {
      const data = new FormData();
      data.append("id", teacherId)
      data.append("name", name);
      data.append("gender", gender);
      data.append("dob", dateOfBirth?.toString() || '');
      data.append("phone", phone);
      data.append("email", emailID);
      data.append("graduation", graduation);
      data.append("postGraduation", postGraduation);
      data.append("mainSubject", mainSubject);
      data.append("otherSubjects", otherSubjects);
      data.append("joiningDate", joiningDate?.toString() || "");
      data.append("experience", experience)
      data.append("address", address);
      data.append("city", city);
      data.append("state", state);
      data.append("zipCode", zipCode);

      // append files
      Object.keys(documents).forEach((key) => {
        if (documents[key]) {
          data.append(key, documents[key]);
        }
      });

      const res = await axios.post(`${serverUrl}/api/teacher/v1/teachers`, data, {
        headers: { "Content-Type": "multipart/form-data" },
        withCredentials: true, // if using cookies for auth
      });

      alert("Teacher created successfully ✅");
      console.log(res.data);
    } catch (error) {
      console.error(error);
      alert("Error creating teacher ❌");
    }
  }
  return (
    <div>
      <div className="main-wrapper">
        <Header />
        <Navbar />
        <div className="page-wrapper">
          <div className="content container-fluid">
            <div className="page-header">
              <div className="row align-items-center">
                <div className="col">
                  <h3 className="page-title">Add Teachers</h3>
                </div>
              </div>
            </div>
            <div className="row">
              <div className="col-sm-12">
                <div className="card">
                  <div className="card-body">
                    <form onSubmit={handleSubmit}>
                      <div className="row">
                        <div className="col-12">
                          <h5 className="form-title"><span>Basic Details</span></h5>
                        </div>
                        <div className="col-12 col-sm-4">
                          <div className="form-group local-forms">
                            <label>Teacher ID <span className="login-danger">*</span></label>
                            <input name='teacherId' value={teacherId} onChange={(e) => setTeacherId(e.target.value)} type="text" className="form-control" placeholder="Teacher ID" />
                          </div>
                        </div>
                        <div className="col-12 col-sm-4">
                          <div className="form-group local-forms">
                            <label>Name <span className="login-danger">*</span></label>
                            <input name='name' value={name} onChange={(e) => setName(e.target.value)} type="text" className="form-control" placeholder="Enter Name" />
                          </div>
                        </div>
                        <div className="col-12 col-sm-4">
                          <div className="form-group local-forms">
                            <label>Gender <span className="login-danger">*</span></label>
                            <select className="form-control select" value={gender} onChange={(e) => setGender(e.target.value)}>
                              <option value="">Select Gender</option>
                              <option value="male">Male</option>
                              <option value="female">Female</option>
                              <option value="others">Others</option>
                            </select>
                          </div>
                        </div>
                        {/* <div className="col-12 col-sm-4">
                          <div className="form-group local-forms calendar-icon">
                            <label>Date Of Birth <span className="login-danger">*</span></label>
                            <input className="form-control datetimepicker" type="date" placeholder="DD-MM-YYYY" />
                          </div>
                        </div> */}
                        <div className="col-12 col-sm-4">
                          <div className="form-group local-forms calendar-icon" style={{ cursor: 'pointer' }}>
                            <label>Date of Birth <span className="login-danger">*</span></label>
                            <DatePicker
                              selected={dateOfBirth}
                              onChange={handleDateChange}
                              dateFormat="dd-MM-yyyy"
                              placeholderText="DD-MM-YYYY"
                              className="form-control pr-5"
                              showYearDropdown
                              showMonthDropdown
                              dropdownMode="select" // makes year/month dropdowns
                              // popperPlacement="bottom-start"   // ensures it opens below
                              // popperModifiers={[
                              //   {
                              //     name: "offset",
                              //     options: {
                              //       offset: [0, 10], // add some spacing
                              //     },
                              //   },
                              // ]}
                            />
                          </div>
                        </div>
                        <div className="col-12 col-sm-4">
                          <div className="form-group local-forms">
                            <label>Mobile <span className="login-danger">*</span></label>
                            <input name='phone' value={phone} onChange={(e) => setPhone(e.target.value)} type="text" className="form-control" placeholder="Enter Phone" />
                          </div>
                        </div>
                        <div className="col-12 col-sm-4">
                          <div className="form-group local-forms">
                            <label>Email ID <span className="login-danger">*</span></label>
                            <input name='emailID' value={emailID} onChange={(e) => setEmailID(e.target.value)} type="email" className="form-control" placeholder="Enter Mail ID" />
                          </div>
                        </div>
                        <div className="col-12">
                          <h5 className="form-title"><span>Academic Details</span></h5>
                        </div>
                        <div className="col-12 col-sm-4">
                          <div className="form-group local-forms">
                            <label>Graduation <span className="login-danger">*</span></label>
                            <input name='graduation' value={graduation} onChange={(e) => setGraduation(e.target.value)} type="text" className="form-control" placeholder="Enter Graduation" />
                          </div>
                        </div>
                        <div className="col-12 col-sm-4">
                          <div className="form-group local-forms">
                            <label>Post Graduation <span className="login-danger">*</span></label>
                            <input name='postGraduation' value={postGraduation} onChange={(e) => setPostGraduation(e.target.value)} type="text" className="form-control" placeholder="Enter Post Graduation" />
                          </div>
                        </div>
                        <div className="col-12 col-sm-4">
                          <div className="form-group local-forms">
                            <label>Main Subject <span className="login-danger">*</span></label>
                            <input name='mainSubject' value={mainSubject} onChange={(e) => setMainSubject(e.target.value)} type="text" className="form-control" placeholder="Enter Main Subject" />
                          </div>
                        </div>
                        <div className="col-12 col-sm-4">
                          <div className="form-group local-forms">
                            <label>Other Subjects <span className="login-danger">*</span></label>
                            <input name='otherSubjects' value={otherSubjects} onChange={(e) => setOtherSubjects(e.target.value)} type="text" className="form-control" placeholder="Enter Other Subjects" />
                          </div>
                        </div>
                        <div className="col-12 col-sm-4">
                          <div className="form-group local-forms calendar-icon" style={{ cursor: 'pointer' }}>
                            <label>Joining Date <span className="login-danger">*</span></label>
                            <DatePicker
                              selected={joiningDate}
                              onChange={handleJoiningDateChange}
                              dateFormat="dd-MM-yyyy"
                              placeholderText="DD-MM-YYYY"
                              className="form-control pr-5"
                              showYearDropdown
                              showMonthDropdown
                              dropdownMode="select" // makes year/month dropdowns
                            />
                          </div>
                        </div>
                        <div className="col-12 col-sm-4">
                          <div className="form-group local-forms">
                            <label>Experience <span className="login-danger">*</span></label>
                            <input name='experience' value={experience} onChange={(e) => setExperience(e.target.value)} className="form-control" type="text" placeholder="Enter Experience" />
                          </div>
                        </div>
                        <div className="col-12">
                          <h5 className="form-title"><span>Documents</span></h5>
                        </div>
                        <div className="col-12 col-sm-4">
                          <div className="form-group students-up-files">
                            <label>Upload Photo (150px X 150px) <span className="login-danger">*</span></label>
                            <div className="uplod">
                              <label className="file-upload image-upbtn mb-0">
                                Choose File <input type="file" name='photo' onChange={handleFileChange} />
                              </label>
                            </div>
                          </div>
                        </div>
                        <div className="col-12 col-sm-4">
                          <div className="form-group students-up-files">
                            <label>Aadhar Card <span className="login-danger">*</span></label>
                            <div className="uplod">
                              <label className="file-upload image-upbtn mb-0">
                                Choose File <input type="file" name='aadharCard' onChange={handleFileChange} />
                              </label>
                            </div>
                          </div>
                        </div>
                        <div className="col-12 col-sm-4">
                          <div className="form-group students-up-files">
                            <label>Tenth Marksheet <span className="login-danger">*</span></label>
                            <div className="uplod">
                              <label className="file-upload image-upbtn mb-0">
                                Choose File <input type="file" name='tenthMarksheet' onChange={handleFileChange} />
                              </label>
                            </div>
                          </div>
                        </div>
                        <div className="col-12 col-sm-4">
                          <div className="form-group students-up-files">
                            <label>Twelfth Marksheet <span className="login-danger">*</span></label>
                            <div className="uplod">
                              <label className="file-upload image-upbtn mb-0">
                                Choose File <input type="file" name='twelfthMarksheet' onChange={handleFileChange} />
                              </label>
                            </div>
                          </div>
                        </div>
                        <div className="col-12 col-sm-4">
                          <div className="form-group students-up-files">
                            <label>Graduation Marksheet <span className="login-danger">*</span></label>
                            <div className="uplod">
                              <label className="file-upload image-upbtn mb-0">
                                Choose File <input type="file" name='graduationMarksheet' onChange={handleFileChange} />
                              </label>
                            </div>
                          </div>
                        </div>
                        <div className="col-12 col-sm-4">
                          <div className="form-group students-up-files">
                            <label>Post Graduation Marksheet <span className="login-danger">*</span></label>
                            <div className="uplod">
                              <label className="file-upload image-upbtn mb-0">
                                Choose File <input type="file" name='postGraduationMarksheet' onChange={handleFileChange} />
                              </label>
                            </div>
                          </div>
                        </div>
                        <div className="col-12">
                          <h5 className="form-title"><span>Address</span></h5>
                        </div>
                        <div className="col-12">
                          <div className="form-group local-forms">
                            <label>Address <span className="login-danger">*</span></label>
                            <input name='address' value={address} onChange={(e) => setAddress(e.target.value)} type="text" className="form-control" placeholder="Enter address" />
                          </div>
                        </div>
                        <div className="col-12 col-sm-4">
                          <div className="form-group local-forms">
                            <label>City <span className="login-danger">*</span></label>
                            <input name='city' value={city} onChange={(e) => setCity(e.target.value)} type="text" className="form-control" placeholder="Enter City" />
                          </div>
                        </div>
                        <div className="col-12 col-sm-4">
                          <div className="form-group local-forms">
                            <label>State <span className="login-danger">*</span></label>
                            <input name='state' value={state} onChange={(e) => setState(e.target.value)} type="text" className="form-control" placeholder="Enter State" />
                          </div>
                        </div>
                        <div className="col-12 col-sm-4">
                          <div className="form-group local-forms">
                            <label>Zip Code <span className="login-danger">*</span></label>
                            <input name='zipCode' value={zipCode} onChange={(e) => setZipCode(e.target.value)} type="text" className="form-control" placeholder="Enter Zip" />
                          </div>
                        </div>
                        <div className="col-12">
                          <div className="student-submit">
                            <button type="submit" className="btn btn-primary">Submit</button>
                          </div>
                        </div>
                      </div>
                    </form>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default TeacherAdd