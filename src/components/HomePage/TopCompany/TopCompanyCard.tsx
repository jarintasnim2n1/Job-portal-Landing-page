import React from 'react'
import Image from 'next/image';
import { GrLocation } from "react-icons/gr";
type Props={ data: { 
    id: number; 
    image: string;
     name: string;
      location: string;
       position: string;
     }
    }
const TopCompanyCard = ({data}:Props) => {
  return (
    <div className="shadow-lg bg-gray-100 dark:bg-gray-800 rounded-lg p-6 m-3">
    <Image src={data.image} alt={data.name} width={80} height={80} className="object-cover shadow-lg rounded-full mx-auto"/>
    <h1 className="text-lg font-medium mt-4 text-center text-gray-800 dark:text-gray-200">{data.name}</h1>
    <div className="text-sm text-gray-500 dark:text-gray-400 flex items-center space-x-1 justify-center mt-3 text-center" >
    <GrLocation/>
    <p > {data.location}</p>
    </div>
    <div className="px-5 py-3 w-50 items-center bg-purple-700/10 cursor-pointer shadow-md hover:bg-purple-800 transition-all duration-300 hover:text-white text-purple-800 dark:text-gray-200 rounded-lg mt-4 ml-15 text-sm text-center" > 
    {data.position} Open Position {" "}
    </div>
    </div>
  )
}

export default TopCompanyCard