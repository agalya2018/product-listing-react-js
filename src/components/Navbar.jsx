import React from 'react'
import { navLinks } from '../Data/navbarData'

function Navbar() {
  console.log(navLinks)
  return (
    <nav className='bg-slate-600 text-white p-4 shadow-md'>
        <div className='max-w-6xl mx-auto flex justify-between items-center'>
            <h1 className='text-xl font-bold'>WELCOME</h1>

        <ul className='flex gap-4'>
          {
navLinks.map(data => (
  <li key={data.id}>
    <a href= "">{data.name}</a>
  </li>
))
          }
<button className='bg-white text-black px-4 py-1 rounded-lg'>Login</button>
        </ul>
        </div>
    </nav>
  )
}

export default Navbar