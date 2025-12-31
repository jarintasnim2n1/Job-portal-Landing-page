import { Navlink } from '@/constant/constant'
import Link from 'next/link'
import React from 'react'
import { GiTireIronCross } from "react-icons/gi";
type Props={
  showNav:boolean;
  closeNav:()=>void;
}
const MobileNav = ({closeNav, showNav}:Props) => {
 const navOpen= showNav?"translate-x-0": "translate-x-[100%]";
  return (
   <>
     <div className={`fixed inset-0 transform right-0 ${navOpen} transition-all duration-500 bg-black opacity-70 w-full h-screen z-10002`}></div>
    <div className={`text-white ${navOpen} fixed justify-center flex transform transition-all duration-500 delay-300 w-[80%] sm:w-[60%] flex-col h-full bg-purple-500 space-y-6 z-1000050 right-0  `}>
    {Navlink.map((link)=>{
      return <Link key={link.id} href={link.url}> <p className='text-white w-fit text-lg ml-12 pb-1 sm:text-30px hover:text-cyan-700 hover:text-2xl transition-all duration-300'> {link.label}</p></Link>
    })}
    <GiTireIronCross onClick={closeNav} className='absolute top-[0.7rem] right-[1.4rem] sm:w-8 sm:h-8 w-6 h-6 text-cyan-200' />
    </div>
   </>
  )
}

export default MobileNav