import React from 'react'


export default function ProfileCard(props) {
  console.log(props);
  
  return (
    <div className=' flex  gap-5 mt-4  justify-between js border-2 shadow-2xl  w-screen  bg-emerald-500'>
      <img className='w-20 h-20 rounded-full object-cover mx-auto border-2' src={props.person.imageUrl} alt="" />
      <p >{props.person.name}</p>
      <p className='text-center text-gray-500 '>{props.person.organization}</p>
      <p>{props.person.attacksCount}</p>
      <p>{props.person.status}</p>
      <p>{props.person.relationToIsraelSummary}</p>
    </div>
  )
}