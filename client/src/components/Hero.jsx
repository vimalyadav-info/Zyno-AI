
import React from 'react'
import { assets } from '../assets/assets'
import { useNavigate } from 'react-router-dom'

const Hero = () => {

    const navigate = useNavigate()

  return (
    <div
      className='px-4 sm:px-20 xl:px-32 relative flex flex-col
      items-center justify-center w-full min-h-screen
      bg-cover bg-center bg-no-repeat'
      style={{ backgroundImage: `url(${assets.gradientBackground})` }}
    >

      <div className='text-center mb-6 max-w-5xl mx-auto'>

        <h1 className='text-3xl sm:text-5xl md:text-6xl 2xl:text-7xl
        font-semibold mx-auto leading-[1.2] text-center'>
          Create Amazing Content <br /> With <span className='text-primary'>AI Tools</span>
        </h1>

        <p className='text-gray-600 text-base sm:text-lg md:text-xl
        mt-6 max-w-3xl mx-auto leading-relaxed'>
          Transform your content creation with our suite of premium AI tools.
          Write articles, generate images, and enhance your workflow.
        </p>

      </div>

      <div className='flex flex-wrap justify-center gap-4 text-sm max-sm:text-xs'>
        <button onClick={()=> navigate('/ai')} className='bg-primary text-white px-10 py-3 rounded-lg hover:scale-102 active:scale-95 transition cursor-pointer'>Start creating now</button>
        <button className='bg-white px-10 py-3 rounded-lg border border-gray-300 hover:scale-102 active:scale-95 transition cursor-pointer'>Watch demo</button>
      </div>

      <div className='flex items-center gap-4 mt-8 mx-auto text-gray-600'>
        <img src={assets.user_group} alt='' className='h-8' /> Trusted by 11k+ people
      </div>

    </div>
  )
}

export default Hero
