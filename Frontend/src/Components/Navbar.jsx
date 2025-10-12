import React, { useContext } from 'react'
import { assets } from '../assets/assets'
import { useNavigate } from 'react-router-dom'
import {AppContent} from '../context/AppContext'
import { toast } from 'react-toastify'
import axios from 'axios'
const Navbar = () => {
  const navigate = useNavigate();
  const {userData, backendUrl, setUserData, setIsLoggedIn} = useContext(AppContent);
  
  const sendVerificationOtp = async ()=> {
    try {
      axios.defaults.withCredentials = true;
      const {data} =await axios.post(backendUrl + '/api/auth/send-verify-otp')
      if(data.success) {
        navigate('/email-verify')
        toast.success(data.message);
      }
    } catch (error) {
      toast.error(error.message)
    }
  }
  
  const logout = async ()=>{
    try {
      axios.defaults.withCredentials = true;
      const {data} = await axios.post(backendUrl + '/api/auth/logout')
      data.success && setIsLoggedIn(false);
      data.success && setUserData(false);
      navigate('/')
    } catch (error) {
      
    }
  }

  return (
     <nav className="w-full flex justify-between items-center fixed top-0 left-0 z-50 px-4 py-3 sm:px-8 sm:py-4 ">
      <img
        src={assets.travel}
        alt="Travel Logo"
        className="w-9 sm:w-33 cursor-pointer"
      />
      <div className='flex items-center gap-10 sm:gap-14'> 
      <ul className=" hidden 
        sm:flex sm:gap-20 sm:text-base 
        md:flex md:gap-35 md:text-lg
        lg:flex lg:gap-32 lg:text-lg
      text-white font-medium items-center">
        <li
          className="cursor-pointer hover:text-teal-600 transition text-black"
          onClick={() => navigate('/blog')}
        >
          Blog
        </li>
        <li
          className="cursor-pointer hover:text-teal-600 transition text-black"
          onClick={() => navigate('/destination')}
        >
          Destination
        </li>
        <li
          className="cursor-pointer hover:text-teal-600 transition text-black"
          onClick={() => navigate('/contact')}
        >
          Contact Us
        </li>
      </ul>

      {userData ? <div className='w-8 h-8 flex justify-center items-center rounded-full bg-black text-white relative group'>
        {userData.name[0].toUpperCase()}
        <ul className='list-none m-0 p-2 bg-gray-100 text-sm'>
          {!userData.isAccountVerified && <li onClick={sendVerificationOtp} className='py-1 px-2 hover:bg-gray-200 cursor-pointer'>Verify Email</li>}
          <li onClick={logout} className='py-1 px-2 hover:bg-gray-200 cursor-pointer'>Logout</li>
        </ul>
        <div className='absolute hidden group-hover:block top-0 right-0 z-10 text-black rounded pt-10'>
        </div>
      </div> : 
      <button onClick={()=>navigate('/Login')} className="flex items-center p-10 gap-2 border border-gray-400 rounded-full px-5 py-2 text-black bg-teal-500/90 transition-all cursor-pointer mr-8">
        Login
        <img src={assets.arrow_icon} alt="arrow" className="w-4" />
      </button>
      }
      </div>
    </nav>
  )
}

export default Navbar;
