import React from 'react'
import { GraduationCap } from 'lucide-react'


const Navbar = () => {
  return (
   <header className='fixed top-0 left-0 w-full z-10 bg-[#333]'>
      <nav className="flex justify-between items-center px-[10%]">
        <div className="flex items-center gap-2 text-white font-semibold text-xl">
            <GraduationCap size={50} />
            <span className='text-3xl'>Educity</span>
        </div>

        <ul className='hidden md:flex items-center gap-8 text-white'>
          <li>Home</li>
          <li>Program</li>
          <li>About us</li>
          <li>Campus</li>
          <li>Testimonials</li>
          <li><button className='bg-white rounded-[30px] px-[14px] py-[10px] text-[#333]'>Contact us</button></li>
        </ul>
      </nav>
   </header>
  )
}

export default Navbar