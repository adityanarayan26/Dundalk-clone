import Image from 'next/image'
import React from 'react'
import Header from './Header'

const Hero = () => {
  return (
    <div className='bg-dundalk-green relative pb-24 md:pb-32'>
      <Header />


      <div className='w-full max-w-7xl mx-auto px-6 md:px-12 pt-8 md:pt-16 flex flex-col md:flex-row relative'>
        

        <div className='w-full md:w-1/2 space-y-8 z-10'>
          <h1 className='text-5xl md:text-6xl lg:text-7xl font-serif text-white leading-[1.1]'>
            Find the best bars <br className="hidden md:block" /> & pubs in Dundalk
          </h1>
          <p className='text-lg font-sans text-white/80 font-light max-w-md leading-relaxed'>
            Have a wander through local favourites and hidden gems.
          </p>


          <div className='flex bg-white w-full max-w-md rounded-lg p-1.5 shadow-xl mt-8'>
            <input 
              type="search" 
              className='flex-1 text-dundalk-charcoal font-sans font-medium px-4 outline-none placeholder:text-gray-400 bg-transparent' 
              placeholder='Find something...' 
            />
            <button className='py-3 px-6 bg-dundalk-green font-sans font-bold text-white rounded-md hover:bg-[#0b543c] transition-colors'>
              Search
            </button>
          </div>
        </div>


        <div className='mt-12 md:mt-0 relative w-full md:w-auto md:absolute md:right-12 md:top-10 md:z-20 flex justify-center md:block'>
          <div className='w-full max-w-sm bg-white p-3 rounded-2xl shadow-2xl rotate-2 md:rotate-3 hover:rotate-0 transition-transform duration-500'>
             <div className="relative h-64 w-full">
                <Image 
                  className='rounded-xl object-cover' 
                  src={'https://images.unsplash.com/photo-1567880905822-56f8e06fe630?q=80&w=2670&auto=format&fit=crop'} 
                  alt='The Harp' 
                  fill
                />
             </div>
             <div className='relative px-2 pt-4 pb-2 flex justify-between items-end'>
                <div>
                    <h1 className='font-serif font-bold text-2xl text-dundalk-charcoal'>The Harp</h1>
                    <h1 className='text-sm text-gray-500 font-sans mt-1'>Pub • Dundalk</h1>
                </div>
                <span className='bg-dundalk-amber text-[#8a6a28] font-bold px-3 py-1 rounded-md text-xs shadow-sm'>Top</span>
             </div>
          </div>
        </div>

      </div>
    </div>
  )
}

export default Hero