"use client";
import Link from 'next/link';
import { Navlink } from '@/constant/constant';
import React, { useEffect, useState } from 'react';
import { LuNetwork } from "react-icons/lu";
import { HiBars3BottomRight } from "react-icons/hi2";
import ThemeToggler from '@/components/Helper/Page';
type Props={
  openNav:()=>void;
}
const Nav = ({openNav}:Props) => {
  const [navBg, setNavBg]=useState(false);
  useEffect(()=>{
    const handler=()=>{

      if(window.scrollY>=90)setNavBg(true);
      if(window.scrollY<90)setNavBg(false);
    }
    window.addEventListener("scroll",handler);
    return()=>window.removeEventListener("scroll",handler);

  },[])
  return (
   <>
    <div className={`bg-purple-400/20 ${navBg?"opacity-70 shadow-md":"fixed"} transition-all duration-200 h-[12vh] z-1000 fixed w-full`}>
      <div className="flex items-center h-full justify-between w-[92%] mx-auto">
        <div className="flex items-center sm:space-x-20">
          <div className="flex items-center space-x-2">
            <div className="w-10 h-10 ml-5 rounded-full flex bg-cyan-700 items-center justify-center flex-col">
              <LuNetwork className="w-5 h-5 text-fuchsia-200/90" />
            </div>
            <h1 className="text-clip hidden sm:block md:text-2xl font-bold dark:text-cyan-600 text-cyan-900">BlockHire</h1>
          </div>
          <div className="hidden lg:flex items-center space-x-10">
            {Navlink.map((link) => (
              <Link key={link.id} href={link.url} className="text-base hover:text-purple-900 hover:text-2xl dark:hover:text-purple-500 font-bold transition-all duration-200">
                {link.label}
              </Link>
            ))}
          </div>
        </div>
        <div className="flex items-center space-x-4"> 
        <button className="px-8 py-2.5 text-xs sm:text-sm rounded-lg cursor-pointer bg-gray-400 hover:bg-gray-500 transition-all duration-300">Login / Register </button>
        <button className="px-8 py-2.5 text-xs hidden sm:block text-white sm:text-sm rounded-lg cursor-pointer bg-cyan-700 hover:bg-cyan-900 transition-all duration-300"> Job Post </button>
         <HiBars3BottomRight onClick={openNav} className="w-8 h-8 cursor-pointer dark:text-white lg:hidden text-black" />
         <ThemeToggler/>  
        </div>
      </div>
    </div>
   </>
  );
};

export default Nav;