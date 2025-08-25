import React from 'react'
import { Link } from 'react-router-dom'

const Navbar = () => {
  return (
    <div className='flex justify-between items-center p-4 bg-gray-800 text-white'>
      <h1 className='text-2xl font-bold'>My Website</h1>
      <nav>
        <ul className='flex space-x-4'>
          <li>
            <Link to="/" className='text-blue-400 hover:text-blue-600'>Home</Link>
          </li>
          <li>
            <Link to="/about" className='text-blue-400 hover:text-blue-600'>About</Link>
          </li>
          <li>
            <Link to="/contact" className='text-blue-400 hover:text-blue-600'>Contact</Link>
          </li>
        </ul>
      </nav>
    </div>
  )
}

export default Navbar
