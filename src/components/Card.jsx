import React from 'react'

const Card = ({ data }) => {
  return (
<div className='w-72 h-80 rounded-2xl bg-gray-300 overflow-hidden border border-gray-200 shadow-md'>
      <img 
        className='w-full h-48 object-cover' 
        src={data.img} 
        alt={data.title} 
      />
      <div className='p-3'>
        <h2 className='text-lg font-semibold text-gray-800'>{data.title}</h2>
        <h3 className='text-md font-medium text-gray-700'>{data.category}</h3>
        <p className='text-sm text-gray-600 mt-1 line-clamp-3'>{data.description}</p>
      </div>
    </div>
  )
}

export default Card
