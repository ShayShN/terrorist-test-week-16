import React from 'react'


export default function ProfileCard(props) {
  console.log(props);
  
  return (
    <div className=' grid grid-cols-5 items-center  border-2 shadow-2xl  w-full  mt-2 mb-2  bg-orange-100 cursor-pointer hover:bg-orange-300'>
      <figure className='justify-self-start ml-2'>
      <img className='w-20 h-20 rounded-full object-cover mx-auto border-2' src={props.person.imageUrl} alt="" />
      <figcaption className='text-center'>{props.person.name}</figcaption>
      </figure>
      <p className='text-start text-gray-500 '>{props.person.organization}</p>
      <p>{props.person.attacksCount}</p>
      <p>{props.person.status}</p>
      <p>{props.person.relationToIsraelSummary}</p>
    </div>
  )
}