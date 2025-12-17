import React from 'react'

function CategoryCard({ icon, iconbg, name, description, transactions, totalAmount }) {
  return (
    <div className='bg-white rounded-2xl p-6 shadow-md hover:shadow-xl transition-all duration-300 border border-gray-100 group'>
        <div className={`flex items-center justify-center mb-4 p-2 rounded-lg shadow-md text-white w-12 h-12 ${iconbg}`}>
            {icon}
        </div>
        <div className=''>
            <h2 className='text-lg font-bold mb-2'>{name}</h2>
            <p className='text-sm text-smalltext mb-4'>{description}</p>
            <p className='text-sm text-smalltext flex items-center justify-between'>Transactions: <span className='font-medium text-gray-900'>{transactions}</span></p>
            <p className='text-sm text-smalltext flex items-center justify-between'>Total Amount: <span className='font-bold text-gray-900'> ${totalAmount}</span></p>
        </div>
    </div>
  )
}

export default CategoryCard