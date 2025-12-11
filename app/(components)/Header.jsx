import React from 'react'
import { Menu } from 'lucide-react'

const Header = () => {
  return (
    <div className='w-full py-6 flex items-center justify-between px-6 md:px-12 relative z-20'>

      <div>
        <h1 className='text-3xl font-serif font-bold text-white tracking-tight'>Dundalk</h1>
      </div>


      <div className='hidden md:flex items-center font-sans justify-center gap-x-8 text-white/90 font-medium text-sm'>
        <h1 className='cursor-pointer hover:text-white transition-colors'>Near You</h1>
        <h1 className='cursor-pointer hover:text-white transition-colors'>Pubs & Bars</h1>
        <h1 className='cursor-pointer hover:text-white transition-colors'>Offers</h1>
        <button className='rounded-lg px-5 py-2 font-medium border-white/30 border-[1px] hover:bg-white hover:text-dundalk-green transition-all'>
          Signin
        </button>
      </div>


      <div className='md:hidden text-white cursor-pointer'>
        <Menu size={28} />
      </div>
    </div>
  )
}

export default Header