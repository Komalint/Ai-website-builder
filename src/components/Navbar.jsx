import React from 'react'
import { FaUser } from 'react-icons/fa'
import { IoMdMoon, IoMdSunny } from 'react-icons/io' // Import IoMdSunny

// Accept theme and toggleTheme as props
const Navbar = ({ theme, toggleTheme }) => { 
  return (
    <>
      <div className='nav flex items-center justify-between px-[120px] h-[70px]'>
        <div className='logo'>
            <h3 className='text-[25px] font-bold bg-gradient-to-br from-cyan-400 to-purple-700 bg-clip-text text-transparent'>Nirman.AI</h3>
        </div>
        <div className='icons flex items-center gap-[15px]'>
            {/* Theme Toggle Button */}
            <i 
              className='icon bg-transparent hover:bg-gradient-to-br from-blue-500 to-purple-700 cursor-pointer' 
              onClick={toggleTheme}
            >
              {/* Show Sun if in Dark Mode, show Moon if in Light Mode */}
              {theme === 'dark' ? <IoMdSunny /> : <IoMdMoon />}
            </i>
            {/* User Icon */}
            <i className='icon bg-transparent hover:bg-gradient-to-br from-blue-500 to-purple-700'><FaUser /></i>
        </div>
      </div>
    </>
  )
}

export default Navbar