"use client";
import React, { useState } from 'react'
import MobileNav from './MobileNav';
import Nav from './Nav';

const ResponsiveNav = () => {
  const [showNav, setShowNav]=useState<boolean>(false);
const openNavhandler=():void=>setShowNav(true);
const closeNavhandler=():void=>setShowNav(false);
  return (
    <div>
    <Nav openNav={openNavhandler} />
    <MobileNav showNav={showNav} closeNav={closeNavhandler}/>
    </div>
  )
}

export default ResponsiveNav