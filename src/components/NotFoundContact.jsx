import React from 'react'

const NotFoundContact = () => {
  return (
    <div className='flex justify-center gap-4 h-[80vh] items-center'>
        <div>
            <img src="/notfound.png" alt="" />
        </div>
        <h3 className='text-white font-semibold text-2xl'>Contact Not Found</h3>
    </div>
  )
}

export default NotFoundContact