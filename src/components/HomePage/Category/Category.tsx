"use client";
// import { Categories } from '@/components/HomePage/Categories/Categories';
import React from 'react'
import { GiTakeMyMoney } from "react-icons/gi";
import { IoMegaphoneOutline } from "react-icons/io5";
import { PiPaintBrushDuotone } from "react-icons/pi";
import { FaLaptopCode } from "react-icons/fa6";
import { LuRocket } from "react-icons/lu";
import { RiCustomerService2Fill } from "react-icons/ri";
import { MdOutlineMedicalServices } from "react-icons/md";
import { LiaCarSideSolid } from "react-icons/lia";
import Sectionheading from '../../Helper/Sectionheading';
import CategoryCard from './CategoryCard';
const categoryData=[
    {
        id:1,
        categoryName:"Accounting/ Finance",
        openPosition:2,
        icon: <GiTakeMyMoney className="w-10 h-10 text-purple-500 dark:texxt-white"/>
    },
    {
        id:2,
        categoryName:"Marketing",
        openPosition:86,
        icon: <IoMegaphoneOutline className="w-10 h-10 text-purple-500 dark:texxt-white"/>
    },
    {
        id:3,
        categoryName:"Design",
        openPosition:43,
        icon: <PiPaintBrushDuotone className="w-10 h-10 text-purple-500 dark:texxt-white"/>
    },
    {
        id:4,
        categoryName:"Development",
        openPosition:12,
        icon: <FaLaptopCode className="w-10 h-10 text-purple-500 dark:texxt-white"/>
    },
    {
        id:5,
        categoryName:"Project Management",
        openPosition:2,
        icon: <LuRocket className="w-10 h-10 text-purple-500 dark:texxt-white"/>
    },
    {
        id:6,
        categoryName:"Customer Service",
        openPosition:2,
        icon: <RiCustomerService2Fill className="w-10 h-10 text-purple-500 dark:texxt-white"/>
    },
    {
        id:7,
        categoryName:"Health and Care",
        openPosition:25,
        icon: <MdOutlineMedicalServices className="w-10 h-10 text-purple-500 dark:texxt-white"/>
    },
    {
        id:8,
        categoryName:"Automotive Jobs",
        openPosition:92,
        icon: <LiaCarSideSolid className="w-10 h-10 text-purple-500 dark:texxt-white"/>
    },

]
const Categories = () => {
  return (
    <div className="pt-16 pb-16">
    <Sectionheading heading="Popular Job Categories" subHeading="2020 jobs live - 293 added today." />
    <div className=' w-[80%] mx-auto mt-16 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-3 xl:grid-cols-4 gap-6'>
    {categoryData.map((category,index)=>{
        return(
            <div key={category.id} data-aos="fade-right" data-aos-anchor-placement="top-center" data-aos-delay={index*100}>
            <CategoryCard category={category}/>
        </div>
        )
    })}
    </div>
    </div>
  )
}

export default Categories