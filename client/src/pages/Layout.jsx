
import React, { useState } from 'react'
import { Outlet, useNavigate } from 'react-router-dom'
import { assets } from '../assets/assets'
import { X, Menu } from 'lucide-react'
import Sidebar from '../components/Sidebar'
import { SignIn, useUser } from '@clerk/react'


const Layout = () => {

    const navigate = useNavigate()
    const [sidebar, setSidebar] = useState(false)
    const { user, isLoaded } = useUser()

    if (!isLoaded) {
        return <div>Loading...</div>
    }


    return user ? (
        <div className='flex flex-col items-start justify-start h-screen'>

            {/* Navbar */}
            <nav className='w-full px-8 h-14 shrink-0 flex items-center justify-between border-b border-gray-200 bg-white'>                <img
                src={assets.logo}
                alt='Zyno AI Logo'
                onClick={() => navigate('/')}
                className='w-32 h-auto cursor-pointer'
            />

                {sidebar ? <X onClick={() => setSidebar(false)}
                    className='w-6 h-6 text-gray-600 sm:hidden cursor-pointer' />
                    :
                    <Menu onClick={() => setSidebar(true)}
                        className='w-6 h-6 text-gray-600 sm:hidden cursor-pointer'
                    />
                }

            </nav>

            {/* Sidebar and Main Content */}
            <div className='flex-1 w-full flex h-[calc(100vh-64px)]'>

                <Sidebar sidebar={sidebar} setSidebar={setSidebar} />

                <main className='flex-1 min-w-0 min-h-0 overflow-y-auto overflow-x-hidden bg-[#F4F7FB]'>
                    <Outlet />
                </main>

            </div>

        </div>
    ) : (
        <div className='flex items-center justify-center h-screen'>
            <SignIn />
        </div>
    )
}


export default Layout
