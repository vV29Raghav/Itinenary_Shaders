import React, { useContext } from 'react'
import { assets } from '../assets/assets'
import { AppContent } from '../context/AppContext'
import { useNavigate } from "react-router-dom";

const Header = () => {
  const { userData } = useContext(AppContent);
 const navigate = useNavigate();
  return (
   
    <div className='w-full flex flex-col items-start mt-20 px-4 sm:pl-20 text-left text-white z-20 relative'>

      <div className='flex items-center gap-2 mb-6'>
      
        <img 
          src={assets.robot} 
          alt="Robot mascot" 
          className='w-12 h-12 sm:w-16 sm:h-16 rounded-full' 
        />
        <div className='flex flex-col'>
          <h6 className='flex items-center gap-1 text-base sm:text-xl font-medium mt-3'>
            Hey {userData ? userData.name : "Developer"}!
            <img className='w-5 aspect-square' src={assets.wave} alt='Waving hand emoji' />
          </h6>
        </div>
      </div>
      <h1 className='text-5xl sm:text-8xl md:text-9xl font-extrabold mb-0 leading-none opacity-50'>
        EXPLORE
      </h1>

      <h2 className='text-5xl sm:text-7xl md:text-8xl font-extrabold mt-0 leading-none mb-4'>
        THE WORLD
      </h2>

      <p className='mb-8 max-w-sm text-base font-light text-gray-100'>
        Let's start with a quick product tour and we will have you up and running in no time.
      </p>

     
      <button className='bg-white text-teal-600 rounded-full px-8 py-3 font-semibold hover:bg-gray-200 transition-all shadow-lg' onClick={() => navigate("/input")}>
        Get Started
      </button>
    </div>
  )
}

export default Header