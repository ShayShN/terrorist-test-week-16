import React from 'react'


export default function SearchInput(props) {

  return (
    <div className=''>
      <input className='border' type="text" placeholder='🔍 Search by name' onChange={props.input1} />
      <input className='border' type="number" placeholder='Search by attack' onChange={props.input2} />
      <input className='border' type="text" placeholder='Status Filter' onChange={props.input3} />
      <button className='bg-blue-300 cursor-pointer rounded-2xl' onClick={props.btn1}>Find most Dengeures</button>
    </div>

  )
}
