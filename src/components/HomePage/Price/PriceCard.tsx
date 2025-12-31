import React from 'react'
import { BiCheck } from "react-icons/bi";

type Props={
    type:string;
    price: string;
}
const PriceCard = ({type,price}:Props) => {
  return (
    <div  className="bg-gray-100  dark:bg-gray-700 p-10 rounded-lg relative">
    {type=== "Standard" && (
        <div className="absolute top-7 right-7 px-6 py-1.5 bg-green-800 text-white rounded-full text-xs"> Recomended 
        </div>
    )}
    <h1 className="mt-6 text-xl font-bold text-purple-900 dark:text-purple-300"> {type}</h1>
    <div className="mt-3">
    <span className="text-4xl font-bold text-purple-800 dark:text-white"> ${price}</span> /Monthly
    </div>

    <div className="mt-12">
    <div className="flex items-center mb-6 space-x-1 ">
    <BiCheck className="w-7 h-7 text-purple-700" />
    <span className="text-gray-700 dark:text-300 dark:text-black">1 Job Posting</span>
    </div>
    <div className="flex items-center mb-6 space-x-1">
    <BiCheck className="w-7 h-7 text-purple-700" />
    <span className="text-gray-700 dark:text-300 dark:text-black">0 featured job </span>
    </div>
    <div className="flex items-center mb-6 space-x-1">
    <BiCheck className="w-7 h-7 text-purple-700 " />
    <span className="text-gray-700 dark:text-300 dark:text-black">Job displayed for 20 days </span>
    </div>
    <div className="flex items-center mb-6 space-x-1">
    <BiCheck className="w-7 h-7 text-purple-700" />
    <span className="text-gray-700 dark:text-300 dark:text-black">Premium Support 24/7 </span>
    </div>
    </div>

    <div className="mt-8 text-center">
    <button className="w-full py-3 bg-purple-900/15 dark:bg-gray-100 text-purple-700 rounded-full hover:bg-purple-700 hover:text-white transition-all duration-300 cursor-pointer">View Profile </button>
    </div>
    </div>
  )
}

export default PriceCard