import React from 'react'

export default function Nav() {
  return (
    <div className='grid grid-cols-5 justify-between items-center border bg-amber-100 w-full sticky top-0 '>
        <p className='ml-2'>Name</p>
        <p>Organization</p>
        <p>Attacks</p>
        <p>Status</p>
        <p>Description</p>
    </div>
  )
}
