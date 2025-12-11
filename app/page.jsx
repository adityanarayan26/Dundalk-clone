import React from 'react'
import Header from './(components)/Header'
import Hero from './(components)/Hero'
import Features from './(components)/Features'

const page = () => {
  return (
    <div className='min-h-screen font-serif w-full bg-dundalk-grey'>
   
      <Hero/>
      <Features/>
    </div>
  )
}

export default page
