import { createContext, useState,useEffect } from "react";
import axios from "axios";

export const UserDataContext = createContext();

function UserContext({ children }) {
  const serverUrl = "http://localhost:8000";
  const [userDetail, setUserDetail] = useState(null);
  const [userEmail,setUserEmail]=useState("")
  const [collapsed, setCollapsed] = useState(false);
  const [loading, setLoading] = useState(true);


  const handleCurrentUser = async () => {
    try {
      console.log('userCurrent')
      const result = await axios.get(`${serverUrl}/api/auth/v1/current`,{
        withCredentials:true
      })
      setUserDetail(result.data.user)
      console.log(result.data)
    } catch (error) {
      setUserDetail(null)
      console.log(error)
    }
  }

  //  useEffect(()=>{
  //   handleCurrentUser()
  // },[])

   useEffect(() => {
    // Load user from localStorage
    const storedUser = localStorage.getItem("userDetail");
    if (storedUser) {
      setUserDetail(JSON.parse(storedUser));
    }
    setLoading(false);
  }, []);

  useEffect(() => {
    // Save to localStorage whenever userDetail changes
    if (userDetail) {
      localStorage.setItem("userDetail", JSON.stringify(userDetail));
    } else {
      localStorage.removeItem("userDetail");
    }
  }, [userDetail]);
  return (
    <UserDataContext.Provider value={{ serverUrl,userEmail,setUserEmail,userDetail,setUserDetail,collapsed, setCollapsed,handleCurrentUser,loading }}>
      {children}
    </UserDataContext.Provider>
  );
};

export default UserContext;