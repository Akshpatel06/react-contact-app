import React from 'react'
import {AiOutlineClose} from 'react-icons/ai'
import {createPortal} from "react-dom"

const Modal = ({isOpen,onClose,children}) => {
  return createPortal (
    <>
        {isOpen && (
            <div  className='grid place-items-center absolute backdrop-blur top-0 h-screen w-screen z-40'>
               <div className='relative z-50 m-auto bg-white min-h-[200px] min-w-[80%] p-4'>
                 <div className='flex justify-end'>
                    <AiOutlineClose className='text-2xl ' onClick={onClose}/>
                 </div>
                 {children}
                </div>
                 
            </div>
        
        )}
    </>,
  document.getElementById("modal-root") 
 );
}

export default Modal