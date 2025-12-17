import React from 'react'

function InfoCard({icon, iconbg, name, totalNum, tag, tagcolor}) {
  return (
    <div className='rounded-md shadow p-4 flex justify-between items-center w-full'>
      <div className={`p-2 rounded-md ${iconbg}`}>
        {icon}
      </div>
      <div className='flex-1 mx-4'>
        <h2 className='font-bold'>{name}</h2>
         <div className='text-lg font-bold'>{totalNum}</div>
        
      </div>
     <p className={`font-bold ${tagcolor}`}>{tag}</p>
    </div>
  )
}

export default InfoCard