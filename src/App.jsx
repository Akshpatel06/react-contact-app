
import './App.css'
import Navbar from './components/Navbar'
import {FiSearch} from 'react-icons/fi'
import{AiFillPlusCircle} from 'react-icons/ai'
import{HiOutlineUserCircle} from 'react-icons/hi'
import {RiEditCircleLine} from 'react-icons/ri'
import {IoMdTrash} from 'react-icons/io'
import { useEffect, useState } from 'react'
import {collection, getDocs, onSnapshot} from 'firebase/firestore'
import {db} from "./config/firebase"
import ContactCard from './components/ContactCard'
import Modal from './components/Modal'
import AddAndUpdateContact from './components/AddAndUpdateContact'
import useDisclose from './hooks/useDisclose'
  import { ToastContainer, toast } from 'react-toastify';
import NotFoundContact from './components/NotFoundContact'

function App() {
  const [contacts,setContacts]=useState([])
   const {onClose,onOpen,isOpen} = useDisclose();
  useEffect(()=>{
    const getContacts=async()=>{
      try {
        const contactsRef=collection(db,"contacts");
         onSnapshot(contactsRef,(snapshot)=>{
            const contactLists = snapshot.docs.map((doc)=>{
          return{
            id:doc.id,
            ...doc.data()
          }
        });
        setContacts(contactLists)
        return contactLists
         })
      } catch (error) {
        
      }
    }
    getContacts()
  },[])
  const filterContact=(e)=>{
    const value=e.target.value
    const contactsRef=collection(db,"contacts");
     onSnapshot(contactsRef,(snapshot)=>{
            const contactLists = snapshot.docs.map((doc)=>{
          return{
            id:doc.id,
            ...doc.data()
          }
        });
        const filteredContacts=contactLists.filter((contact)=>contact.name.toLowerCase().includes(value.toLowerCase()));
        setContacts(filteredContacts)
        return filteredContacts
         })
  }

  return (
    <>
      <div className='max-w-[370px] mx-auto px-4'>
        <Navbar/>
        <div className='flex gap-2'>
          <div className='flex relative flex-grow items-center'>
            <FiSearch  className='absolute text-3xl text-white pl-1'/>
            <input onChange={filterContact} type="text" placeholder='Search Contacts...' className='border rounded-lg bg-transparent text-white pl-9 border-white h-10 flex-grow'/>
          </div>
          <AiFillPlusCircle onClick={onOpen} className='text-white text-5xl cursor-pointer'/>
        </div>
        <div className='mt-4 flex flex-col gap-3'>
          {contacts.length<=0?<NotFoundContact/>:contacts.map((contact)=> (
            <ContactCard key={contact.id} contact={contact}/>
          ))}
        </div>
      </div>
      <AddAndUpdateContact isOpen={isOpen}
      onClose={onClose}/>
      <ToastContainer position='bottom-center'/>
    </>
  )
}

export default App
