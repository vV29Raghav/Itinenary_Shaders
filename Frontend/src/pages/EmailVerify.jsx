import React, { useContext, useEffect } from 'react'
import { assets } from '../assets/assets'
import axios from 'axios';
import { AppContent } from '../context/AppContext';
import { toast } from 'react-toastify';
import { useNavigate } from 'react-router-dom';
const EmailVerify = () => {
  
  const {backendUrl, isLoggedin, userData, getUserData} = useContext(AppContent)
  axios.defaults.withCredentials = true;
  const navigate = useNavigate();
  const inputRefs = React.useRef([]);

  const handleInput = (e, index)=> {
    //it handles automatically shifting of cursor to next input field
    if(e.target.value.length > 0 && index < inputRefs.current.length - 1) {
      inputRefs.current[index + 1].focus();
    }
  }

  const handleKeyDown = (e, index) =>{
    if(e.key === 'Backspace' && e.target.value === '' && index > 0){
      inputRefs.current[index - 1].focus();
    }
  }

  const handlePaste= (e) =>{
    const paste = e.clipboardData.getData('text');
    const pasteArray = paste.split('');
    pasteArray.forEach((char, index) => {
      if(inputRefs.current[index]) {
        inputRefs.current[index].value = char;
      }
    });
  }

  useEffect(()=> {
    isLoggedin && userData && userData.isAccountVerified && navigate('/')
  },[isLoggedin, userData])
   
  const onSubmitHandler = async (e) =>{
    try {
      e.preventDefault();
      const otpArray = inputRefs.current.map(e => e.value);
      const otp = otpArray.join('')
      const {data} = await axios.post(backendUrl + '/api/auth/verify-account', {otp})
      if(data.success) {
        toast.success(data.message);
        getUserData();
        navigate('/')
      }
      else{
        toast.error(data.message);
      }
    }
    catch(error) {
      toast.error(error.message);
    }
  }
  return (
    <div className='min-h-screen bg-gradient-to-br from-blue-200 to-purple-400 flex items-center justify-center'>
       <img src={assets.travel} onClick = {() => navigate('/')} alt="" className='absolute  top-5 sm:left-4 w-9 sm:w-33 cursor-pointer'/>
      <form className='bg-slate-900 p-8 rounded-lg shadow-lg w-96 text-sm' onSubmit={onSubmitHandler}>
        <h1 className='text-white text-2xl font-semibold text-center mb-4'>
          Verify OTP
        </h1>
        <p className='text-center mb-6 text-indigo-300'>Eneter 6-Digit code sent to your email id</p>
        <div className='flex justify-between mb-8' onPaste={handlePaste}>
          {Array(6).fill(0).map((_, index) =>(
            <input type="text" ref={e => inputRefs.current[index] = e} maxLength='1' key = {index} required className='w-12 h-12 bg-[#333A5C] text-white text-center text-xl rounded-md' onInput={(e) => handleInput(e, index)} onKeyDown={(e) => handleKeyDown(e, index)} />
          ))}
        </div>
        <button className='w-full py-3 bg-gradient-to-r from-indigo-500 to-indigo-900 text-white rounded-full' >Verify Email</button>
      </form>
    </div>
  )
}

export default EmailVerify
