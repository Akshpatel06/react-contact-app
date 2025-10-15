import React from 'react'

const Navbar = () => {
  return (
    <div className='h-[60px] text-xl font-medium bg-white my-4 rounded-lg flex justify-center items-center gap-3'>
        <img src="/logo.svg" alt="" />
        <h1>Firebase Contact App</h1>
    </div>
  )
}

export default Navbar