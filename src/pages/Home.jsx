import React from 'react'
import { Link } from 'react-router-dom'

const Home = () => {
  return (
    <div className='h-screen flex flex-col items-center justify-center bg-gradient-to-r from-green-400 to-blue-500 text-white'>
        <h1 className='text-4xl font-bold mb-6'>Welcome to Home</h1>

        <Link to='/login' className='px-6 py-2 bg-white text-blue-600 font-semibold rounded-lg'>Go to Login</Link>
    </div>
  )
}

export default Home