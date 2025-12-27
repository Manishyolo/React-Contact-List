import React, { useState } from 'react'
import { IoMdClose } from "react-icons/io";


const App = () => {

 const [ContactList,SetContactList] = useState([]);
 const [Name,SetName] = useState("");
 const [Phone,SetPhone] = useState("");
 const [Profile,SetProfile] = useState("");


const HandleSubmit = (e)=>{
       e.preventDefault()
       SetContactList([...ContactList,{Name, Phone, Profile}]);

       SetName("");
        SetPhone("");
        SetProfile("");
  console.log(e);
  
   
}
const RemoveContact = (index)=>{
  SetContactList((prev)=>prev.filter((_,i)=>i!==index))
}

console.log(ContactList);



  return (
    <div className='w-full h-screen bg-neutral-900'>
     <form onSubmit={(e)=>{
         HandleSubmit(e)
     }} className='w-full h-[20vh] p-[2vw] flex flex-row gap-[1.5vw] items-end'>
             <label htmlFor="Name" className='flex flex-col gap-[.5vw] text-white'>Name
 <input type="text" required value={Name} onChange={(e)=>{
       SetName(e.target.value)
 }} className='w-[20vw] px-[1vw] py-[1vw] outline-[none] focus:outline-none focus:ring-0 border-[none] bg-[#262626] rounded-[.8vw] text-white placeholder:text-white ' placeholder='Name' />
             </label>
            <label htmlFor="Phone Number" className='flex flex-col gap-[.5vw] text-white'>Phone Number
 <input type="text" required  value={Phone} onChange={(e)=>{
       SetPhone(e.target.value)
 }} className='w-[20vw] px-[1vw] py-[1vw] outline-[none] focus:outline-none focus:ring-0 border-[none] bg-[#262626] rounded-[.8vw] text-white placeholder:text-white ' placeholder='Phone Number' />
             </label>
              <label htmlFor="Profile Pic" className='flex flex-col gap-[.5vw] text-white'>Profile Pic
 <input type="text" required  value={Profile} onChange={(e)=>{
       SetProfile(e.target.value)
 }} className='w-[20vw] px-[1vw] py-[1vw] outline-[none] focus:outline-none focus:ring-0 border-[none] bg-[#262626] rounded-[.8vw] text-white placeholder:text-white ' placeholder='Profile Pic' />
             </label>
           <button className='w-[10vw] cursor-pointer h-[7vh] outline-none border-none rounded-[.8vw] text-white bg-emerald-700'>Create</button>
     </form>
     
     <div className='w-full h-fit flex flex-row flex-wrap   gap-[1vw] p-[2vw]'>
      {
        ContactList.map(({Name,Phone,Profile},index)=>{

          return (  <div key={index} className='w-[30vw] h-[20vh] relative bg-[#262626] rounded-[.8vw] flex gap-[1.5vw] items-center px-[1.9vw]'>

              <span onClick={()=>{
                 RemoveContact(index)
              }} className='p-[.7vw] rounded-full absolute right-[1vw] top-[1vw] block bg-[#404040]'><IoMdClose className='text-white text-[1.4vw]' /></span> 

          <div className='w-[6vw] h-[6vw] rounded-full bg-red-500 overflow-hidden'>
            <img className='w-full h-full object-cover' src={Profile} alt="" />
          </div>

          <div className=''>
            <h1 className='text-white text-[1.8vw]'>{Name}</h1>
            <h2 className='text-white text-[1.2vw]'>{Phone}</h2>
          </div>
        </div>)
          
        })
      }
        
        
      

     </div>
      
    </div>
  )
}

export default App