import React from 'react'
import { FaUser } from 'react-icons/fa'
import { HiSun, HiMoon } from 'react-icons/hi'
import { RiSettings3Fill } from 'react-icons/ri'


const Navbar = ({ theme, setTheme }) => {
  return (
    <div className="flex items-center justify-between px-10 h-[80px] border-b bg-white dark:bg-[#0B0B10]">
      <h3 className="text-2xl font-bold ">GenUI</h3>
      <div className="flex items-center gap-4">
        <button
          onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}
          className="p-2 rounded-full hover:bg-gray-200 dark:hover:bg-gray-800"
        >
          {theme === 'dark' ? <HiSun /> : <HiMoon />}
        </button>
        <FaUser />
        <RiSettings3Fill />
      </div>
    </div>
  )
}


export default Navbar