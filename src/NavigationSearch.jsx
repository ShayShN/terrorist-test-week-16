import React from 'react'


export default function SearchInput(props) {

  return (
    <div className='bg-emerald-100 mt-1 p-1.5 space-x-2'>
      <input className='border rounded-2xl p-0.5' type="text" placeholder='🔍 Search by name' onChange={props.input1} />
      <input className='border rounded-2xl p-0.5' type="number" placeholder='Search by attack' onChange={props.input2} />
      <label id='select' className='border border-r rounded-2xl p-0.5 space-x-2'>Status Filter: 
        <select className='p-1.5 text-center' id='select' onClick={props.input3} >
          <option value="">All</option>
          <option value="activ">Activ</option>
          <option value="quiet">Quiet</option>
          <option value="dead">Dead</option>
          <option value="israeli agent">Israeli Agent</option>
        </select>
      </label>

      {/* <input className='border rounded-2xl p-0.5' type="text" placeholder='Status Filter' onChange={props.input3} /> */}
      <button className='bg-blue-300 cursor-pointer rounded-2xl border p-0.5' onClick={props.btn1}>Find most Dengeures</button>
    </div>

  )
}
