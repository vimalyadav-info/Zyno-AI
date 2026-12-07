
import React, { useState } from 'react'
import { Outlet, useNavigate } from 'react-router-dom'
import { assets } from '../assets/assets'
import { X, Menu } from 'lucide-react'
import Sidebar from '../components/Sidebar'

const Layout = () => {

    const navigate = useNavigate()
    const [sidebar, setSidebar] = useState(false)

    return (
        <div className='flex flex-col h-screen overflow-hidden'>

            {/* Navbar */}
            <nav className='w-full px-8 min-h-14 shrink-0 flex items-center justify-between border-b border-gray-200 bg-white'>

                <img
                    src={assets.logo}
                    alt='Zyno AI Logo'
                    onClick={() => navigate('/')}
                    className='w-32 cursor-pointer'
                />

                {sidebar ? (
                    <X
                        onClick={() => setSidebar(false)}
                        className='w-6 h-6 text-gray-600 sm:hidden cursor-pointer'
                    />
                ) : (
                    <Menu
                        onClick={() => setSidebar(true)}
                        className='w-6 h-6 text-gray-600 sm:hidden cursor-pointer'
                    />
                )}

            </nav>

            {/* Sidebar and Main Content */}
            <div className='flex flex-1 min-h-0 w-full overflow-hidden'>

                <Sidebar
                    sidebar={sidebar}
                    setSidebar={setSidebar}
                />

                <main className='flex-1 min-w-0 overflow-y-auto bg-[#F4F7FB]'>
                    <Outlet />
                </main>

            </div>

        </div>
    )
}

export default Layout
