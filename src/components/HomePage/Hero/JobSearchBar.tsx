import React from 'react'
import { MdSearch } from "react-icons/md";
import { FaMap } from "react-icons/fa";
const JobSearchBar = () => {
  return (
    <div className="w-full max-w-4xl mx-auto mt-8">
     <div className="flex flex-col md:flex-row bg-white dark:bg-gray-900 drop-shadow-md rounded-lg overflow-hidden">
     <div className="flex items-center border-b md:border-b-0 md:border-r border-gray-200 dark:border-gray-700 px-4 sm:py-6 py-3 w-full md:w-1/2">
     <MdSearch className="text-gray-500 text-xl mr-2" />
     <input className="w-full outline-none" type="text" placeholder="Job title or company" />
     </div>
     <div className="flex items-center border-b md:border-b-0 border-gray-200 dark:border-gray-600 px-4 sm:py-6 py-3 w-full md:w-1/2">
      <FaMap className="text-gray-500 text-xl mr-2" />
     <input type="text" placeholder="City or postCode" className="w-full outline-none"/>
     </div>
     <div>
     <button className="bg-purple-600 text-white px-8 sm:py-6 py-3 cursor-pointer md:w-auto min-w-140px whitespace-nowrap hover:bg-purple-700 transition text-sm md:text-base w-full "> Find Jobs</button>
     </div>
     </div>
    </div>
  )
}

export default JobSearchBar