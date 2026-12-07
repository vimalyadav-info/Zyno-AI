
import React from 'react'
import { useClerk, useUser } from '@clerk/react'
import { assets } from '../assets/assets'

const Sidebar = ({ sidebar, setSidebar }) => {

    const { user, isLoaded } = useUser()
    const { signOut, openUserProfile } = useClerk()

    return (
        <div className={`w-60 shrink-0 bg-white border-r border-gray-200
            flex flex-col justify-between items-center max-sm:absolute
            top-14 bottom-0 z-20
            ${sidebar ? 'translate-x-0' : 'max-sm:-translate-x-full'}
            transition-all duration-300 ease-in-out`}>

            {/* User Profile */}
            <div className='my-7 w-full'>

                <img
                    src={
                        isLoaded && user?.imageUrl
                            ? user.imageUrl
                            : assets.profile_img_1
                    }
                    alt='User avatar'
                    className='w-12 h-12 rounded-full object-cover mx-auto'
                />

                <h1 className='mt-2 text-center font-medium'>
                    {isLoaded ? user?.fullName || 'User' : 'Loading...'}
                </h1>

            </div>

            {/* Account Actions */}
            <div className='w-full p-4 border-t border-gray-200'>

                <button
                    onClick={() => openUserProfile()}
                    className='w-full py-2 text-gray-600 hover:bg-gray-100 rounded-lg'
                >
                    Manage Account
                </button>

                <button
                    onClick={() => signOut()}
                    className='w-full py-2 text-red-500 hover:bg-red-50 rounded-lg'
                >
                    Sign Out
                </button>

            </div>

        </div>
    )
}

export default Sidebar
