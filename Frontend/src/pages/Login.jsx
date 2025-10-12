import React, { useContext, useState } from 'react'
import { assets } from '../assets/assets'
import { useNavigate } from 'react-router-dom';
import { AppContent } from '../context/AppContext';
import App from '../App';
import axios from 'axios';
import { toast } from 'react-toastify';

const Login = () => {
  const navigate = useNavigate();

  const {backendUrl, setIsLoggedIn, getUserData} = useContext(AppContent);
  const [state, setState] = useState('Sign Up');
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');


  
  const onSubmitHandler = async (e)=> {
    try{
      e.preventDefault();
      axios.defaults.withCredentials = true;
      if(state === 'Sign Up') {
        const {data} = await axios.post(backendUrl + '/api/auth/register', {name, email, password});
        if(data.success){
          setIsLoggedIn(true);
          getUserData();
          navigate('/')
        }
        else{
          toast.error(data.message)
        }
      }
      else{
        const {data} = await axios.post(backendUrl + '/api/auth/login', {email, password});
        if(data.success){
          setIsLoggedIn(true);
          getUserData();
          navigate('/')
        }
        else{
          toast.error(data.message);
        }
      }
    }
    catch{
      toast.error(data.message);
    }
  }
  return (
    <div className='min-h-screen px-6 sm:px-0 bg-gradient-to-br from-teal-200 to-teal-600 flex items-center justify-center'>
      <img src={assets.travel} onClick = {() => navigate('/')} alt="" className='absolute  top-5 sm:left-4 w-9 sm:w-33 cursor-pointer'/>
      <div className='bg-white p-10 rounded-lg w-full sm:w-96 text-indigo-300 text-sm opacity-90'>
        <h2 className='text-3xl font-semibold text-black text-center mb-3'>{state === 'Sign Up' ? 'Create Account' : 'Login to your acount!'}</h2>
        <p className='text-center text-sm mb-6'>{state === 'Sign Up' ? 'Create your account' : 'Login to your account!'}</p>


        <form onSubmit = {onSubmitHandler}>
          {state === 'Sign Up' && (
            <div className='mb-4 flex items-center gap-3 px-5 py-2.5 rounded-full bg-[#333A5C] w-85'>
            <img src={assets.person} alt=''className='w-5 h-5'/>
            <input onChange={e => setName(e.target.value)} value = {name} className='bg-transparent outline-none border-none text-white' type='text' placeholder='Full Name' required />
            </div>
          )}

          
          <div className='mb-4 flex items-center gap-3 px-5 py-2.5 rounded-full bg-[#333A5C] w-85'>
            <img src={assets.mail} alt=''className='w-5 h-5'/>
            <input onChange={e => setEmail(e.target.value)} value = {email} className='bg-transparent outline-none border-none text-white' type='email' placeholder='Email Id' required />
          </div>
          <div className='mb-4 flex items-center gap-3 px-5 py-2.5 rounded-full bg-[#333A5C] w-85'>
            <img src={assets.lock} alt=''className='w-5 h-5'/>
            <input onChange={e => setPassword(e.target.value)} value = {password} className='bg-transparent outline-none border-none text-white' type='password' placeholder='Password' required />
          </div>
          <p onClick= {() => navigate('/reset-password')} className='mb-4 text-indigo-500 cursor-pointer'>Forgot Password ?</p>
          <button className='w-full py-2.5 rounded-full bg-gradient-to-r from-indigo-500 to-indigo-900'>{state}</button>
          
        </form>
          {state === 'Sign Up' ? (
            <p className='text-gray-400 text-center text-xs mt-4'>Already have an account?{' '}
            <span className='text-blue-400 cursor-pointer underline' onClick={() => setState('Login')}>Login here</span>
            </p>
          ) : (
            <p className='text-gray-400 text-center text-xs mt-4'>Dont't have an account?{' '}
            <span className='text-blue-400 cursor-pointer underline' onClick={() => setState('Sign Up')}>Sign up</span>
            </p>
          )}
      </div>
    </div>
  )
}

export default Login
