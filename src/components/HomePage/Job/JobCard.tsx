"use client";
import React from 'react';
import { BsBookmark } from "react-icons/bs";
import Image from 'next/image';
import { BiBriefcase } from "react-icons/bi";
import { GrLocation } from "react-icons/gr";
const Props = {
    job: {
        id: Number,
        image: String,
        title: String,
        Location: String,
        jobType: String,
        urgency: String
    }
}
const JobCard = ({ job }: Props) => {
    return (
        <div className= "border-[1.5px] border-gray-300 dark:border-gray-700 shadow-md p-6 rounded-lg relative" >
        <div className="w-7 h-7 rounded-full bg-gray-500 dark:bg-gray-300 flex absolute cursor-pointer items-center transition-all justify-center flex-col duration-200 right-4 top-4" >
            <BsBookmark className="w-3 h-3 " />
                </div>
                < div className = "flex items-center space-x-4" >
                    <Image src={ job.image } alt = { job.title } width = { 50} height = { 50} />
                        <div>
                        <h1 className=" text-2xl font-medium" > { job.title } </h1>
                            < div className = "flex items-center space-x-6" >
                                <div className="flex items-center space-x-1 mt-2 text-gray-500" >
                                    <BiBriefcase className="w-5 h-5" />
                                        <p className="text-gray-500 text-md" > Segment </p>
                                            </div>
                                            < div className = "flex items-center space-x-1 mt-2 text-gray-500" >
                                                <GrLocation className="w-5 h-5" />
                                                    <p className="text-gray-500 text-md" > { job.Location } </p>
                                                        </div>
                                                        </div>
                                                        </div>
                                                        </div>

                                                        <div className="flex items-centerspx4 mt-3 gap-3">
                                                          <div className="px-4 py-1 bg-purple-600/40 dark:bg-purple-400/50 rounded-full text-xs text-purple-700 dark:text-purple-300">
                                                            {job.jobType}
                                                          </div>
                                                          <div className={`px-4 py-1 rounded-full text-xs ${job.urgency==="Urgent"? "bg-red-600/30 dark:bg-red-300/30 text-red-700 dark:text-red-300":"bg-green-600/30 dark:bg-green-700 dark:bg-green-300"}`}>
                                                          {job.urgency}
                                                          </div>                

                                                        </div>
                                                        </div>
  )
}

export default JobCard