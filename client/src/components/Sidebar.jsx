import React from 'react'
import { NavLink } from 'react-router-dom'
import { useClerk, useUser } from '@clerk/react'
import { Eraser, FileText, Hash, House, Image, Scissors, SquarePen, Users } from 'lucide-react';


const navItems = [
    { to: '/ai', label: 'Dashboard', Icon: House },
    { to: '/ai/write-article', label: 'Write Article', Icon: SquarePen },
    { to: '/ai/blog-titles', label: 'Blog Title', Icon: Hash },
    { to: '/ai/generate-images', label: 'Generate Image', Icon: Image },
    { to: '/ai/remove-background', label: 'Remove Background', Icon: Eraser },
    { to: '/ai/remove-object', label: 'Remove Object', Icon: Scissors },
    { to: '/ai/review-resume', label: 'Review Resume', Icon: FileText },
    { to: '/ai/community', label: 'Community', Icon: Users },
]

const Sidebar = ({ sidebar, setSidebar }) => {

    const { user, isLoaded } = useUser()
    const { signOut, openUserProfile } = useClerk()



    return (
        <div className={`w-60 bg-white border-r border-gray-200
            flex flex-col justify-between items-center max-sm:absolute
            top-14 bottom-0
            ${sidebar ? 'translate-x-0' :
                'max-sm:-translate-x-full'}
            transition-all duration-300 ease-in-out`}>

            {/* User Profile */}
            <div className='my-7 w-full'>

                <img
                    src={
                        isLoaded && user?.imageUrl}
                    alt='User avatar'
                    className='w-14 h-14 rounded-full object-cover mx-auto'
                />

                <h1 className='mt-1 text-center font-medium'>
                    {isLoaded ? user?.fullName || user?.username || 'User' : 'Loading...'}
                </h1>

                <div className='px-6 mt-5 text-sm text-gray-600 font-medium'>
                    {navItems.map(({ to, label, Icon }) => (

                        <NavLink key={to} to={to} end={to === '/ai'} onClick={() => setSidebar(false)}
                            className={({ isActive }) =>
                                `px-3.5 py-2.5 flex items-center gap-3 rounded
                            ${isActive ? 'bg-gradient-to-r from-[#3C81F6] to-[#9234EA] text-white' : ''}`}>
                            {({ isActive }) => (
                                <>
                                    <Icon className={`w-4 h-4 ${isActive ? 'text-white' : ''}
                                    `} />
                                    {label}
                                </>
                            )}

                        </NavLink>
                    ))}
                </div>
            </div>

        </div>
    )
}

export default Sidebar
