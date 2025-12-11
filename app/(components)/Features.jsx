import Image from 'next/image'
import React from 'react'
import { MapPin } from 'lucide-react'

const Features = () => {
  return (
    <div className='w-full max-w-7xl mx-auto px-6 md:px-12 py-16 md:py-24 space-y-20'>
      

      <section>
        <div className='flex justify-between items-end mb-8'>
          <h2 className='text-3xl font-serif font-bold text-dundalk-charcoal'>Featured</h2>
          <button className='text-sm font-bold text-dundalk-charcoal font-sans hover:underline decoration-2 underline-offset-4'>
            See all
          </button>
        </div>


        <div className='grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8'>
          {Array.from({ length: 3 }).map((_, index) => (
            <div key={index} className="group cursor-pointer">

              <div className="relative w-full h-56 overflow-hidden rounded-xl shadow-sm border border-gray-100">
                <Image
                  className="object-cover transition-transform duration-700 group-hover:scale-105"
                  src="https://images.unsplash.com/photo-1567880905822-56f8e06fe630?q=80&w=2670&auto=format&fit=crop"
                  alt="Pub Image"
                  fill
                />
                <span className="absolute top-3 right-3 bg-dundalk-amber text-[#5A4616] text-xs font-bold px-2 py-1 rounded shadow-sm z-10">
                    Top PCS
                </span>
              </div>
              

              <div className="pt-4 px-1">
                <h3 className="font-serif font-bold text-xl text-dundalk-charcoal group-hover:text-dundalk-green transition-colors">
                    The Harp
                </h3>
                <p className="text-sm text-gray-500 font-sans mt-1">Pub • Dundalk</p>
              </div>
            </div>
          ))}
        </div>
      </section>



      <section className='bg-dundalk-amber rounded-2xl p-8 md:p-12 flex flex-col md:flex-row justify-between items-start md:items-center shadow-sm relative overflow-hidden'>
          <div className='z-10 max-w-lg mb-6 md:mb-0'>
              <h3 className='font-serif font-bold text-2xl md:text-3xl text-[#4A3B18] mb-3 leading-tight'>
                  Snag a great deal before it's gone.
              </h3>
              <p className='font-sans font-medium text-[#6B5A2E]'>
                  Exclusive offers at local favorites.
              </p>
          </div>
          <div className='z-10 w-full md:w-auto'>
            <button className='w-full md:w-auto py-3.5 px-8 bg-dundalk-green font-sans font-bold text-white rounded-lg shadow-lg hover:bg-[#0b543c] hover:scale-105 transition-all'>
                Claim Offer
            </button>
          </div>

          <div className="absolute -right-10 -bottom-20 w-64 h-64 bg-white opacity-20 rounded-full blur-3xl"></div>
      </section>



      <section>
        <div className='flex justify-between items-end mb-8'>
            <h2 className='text-3xl font-serif font-bold text-dundalk-charcoal'>Near You</h2>
            <button className='text-sm font-medium flex items-center gap-2 text-gray-500 hover:text-dundalk-green transition-colors font-sans'>
                Show on map <MapPin size={16}/>
            </button>
        </div>

        <div className='grid grid-cols-1 md:grid-cols-3 gap-5'>
            {[{title: 'The Loyal Stag', type: 'Pub • 3km away'}, {title: "Leavy's", type: 'Pub • 4km away'}, {title: "Kelly's", type: 'Pub • 5km away'}].map((place, idx) => (
                <div key={idx} className='flex flex-col p-6 rounded-xl border border-gray-100 bg-white hover:border-dundalk-green/30 hover:shadow-md transition-all cursor-pointer group'>
                    <div className="flex justify-between items-start">
                        <h4 className='font-serif font-bold text-lg text-dundalk-charcoal group-hover:text-dundalk-green transition-colors'>
                            {place.title}
                        </h4>

                        <span className="text-xs font-sans bg-gray-50 text-gray-500 px-2 py-1 rounded border border-gray-100">
                            {place.type.split('•')[1]}
                        </span>
                    </div>
                    <p className='text-sm text-gray-400 mt-2 font-sans'>{place.type.split('•')[0]}</p>
                </div>
            ))}     
        </div>
      </section>

    </div>
  )
}

export default Features