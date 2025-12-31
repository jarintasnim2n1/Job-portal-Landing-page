import React from 'react'
import { LuNetwork } from "react-icons/lu";
const Footer = () => {
  return (
    <div className= "pt-16 pb-16 bg-gray-200 dark:bg-gray-900">
    <div className="w-[90%] mx-auto grid grid-cols-1 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-6 gap-10 items-start "> 
    <div className="xl:col-span-2">
    <div className="flex items-center mb-4 space-x-2">
                <div className="w-10 h-10 ml-5  rounded-full flex bg-cyan-700 items-center justify-center flex-col">
                  <LuNetwork className="w-5 h-5 text-fuchsia-200/90" />
                </div>
                <h1 className="text-clip hidden sm:block md:text-2xl font-bold text-cyan-900">BlockHire</h1>
              </div> 
              <p className="mt-5 text-sm text-gray-600 dark:text-gray-400">Lorem ipsum dolor sit amet consectetur adipisicing elit. Temporibus animi, omnis ad beatae necessitatibus quaerat! Atque fugiat </p>
              <div className="mt-5">
              <h1 className="lg:text-xl text-base text-gray-700 dark:text-gray-300 font-medium"> Call Us </h1>
             <p className="mt-1 text-gray-600 dark:text-gray-300 lg:text-lg text-base font-bold"> 01877852964</p>
              </div>
              <p className="text-sm text-gray-600 dark:text-gray-400 mt-4">Moulvibaar, Sylhet </p>
              <p className="text-sm text-gray-600 dark:text-gray-400 mt-4">Moulvibaar, Sylhet , Bangladesh</p>
              <p className="text-sm text-gray-600 dark:text-gray-400 mt-4">jarintasnim2n1@gmail.com</p>
              
              </div>
            <div className="space-y-6" >
            <h1 className="text-lg font-bold text-gray-800 dark:text-gray-200"> For Candidates </h1>
            <p className="text-gray-600 dark:text-gray-400 text-sm cursor-pointer w-fit hover:text-sky-700"> Browse Job </p>
            <p className="text-gray-600 dark:text-gray-400 text-sm cursor-pointer w-fit hover:text-sky-700"> Browse Categories </p>
            <p className="text-gray-600 dark:text-gray-400 text-sm cursor-pointer w-fit hover:text-sky-700">Candidate Dashboard</p>
            <p className="text-gray-600 dark:text-gray-400 text-sm cursor-pointer w-fit hover:text-sky-700"> Job Alerts </p>
            <p className="text-gray-600 dark:text-gray-400 text-sm cursor-pointer w-fit hover:text-sky-700"> My Bookmarks </p>
            </div>
            <div className="space-y-6" >
            <h1 className="text-lg font-bold text-gray-800 dark:text-gray-200"> For Employers </h1>
            <p className="text-gray-600 dark:text-gray-400 text-sm cursor-pointer w-fit hover:text-sky-700"> Browse Candidates </p>
            <p className="text-gray-600 dark:text-gray-400 text-sm cursor-pointer w-fit hover:text-sky-700"> Employer Dashboard </p>
            <p className="text-gray-600 dark:text-gray-400 text-sm cursor-pointer w-fit hover:text-sky-700">Add Job</p>
            <p className="text-gray-600 dark:text-gray-400 text-sm cursor-pointer w-fit hover:text-sky-700"> Job Packages </p>
            </div>
            <div className="space-y-6" >
            <h1 className="text-lg font-bold text-gray-800 dark:text-gray-200"> About Us </h1>
            <p className="text-gray-600 dark:text-gray-400 text-sm cursor-pointer w-fit hover:text-sky-700"> Job page </p>
            <p className="text-gray-600 dark:text-gray-400 text-sm cursor-pointer w-fit hover:text-sky-700"> Job Page Alternative </p>
            <p className="text-gray-600 dark:text-gray-400 text-sm cursor-pointer w-fit hover:text-sky-700">Resume Page</p>
            <p className="text-gray-600 dark:text-gray-400 text-sm cursor-pointer w-fit hover:text-sky-700"> Blog </p>
            <p className="text-gray-600 dark:text-gray-400 text-sm cursor-pointer w-fit hover:text-sky-700"> Contact </p>
            </div>
            <div className="space-y-6" >
            <h1 className="text-lg font-bold text-gray-800 dark:text-gray-200">Helpful Resourses</h1>
            <p className="text-gray-600 dark:text-gray-400 text-sm cursor-pointer w-fit hover:text-sky-700"> Site Map </p>
            <p className="text-gray-600 dark:text-gray-400 text-sm cursor-pointer w-fit hover:text-sky-700"> Terms of Use</p>
            <p className="text-gray-600 dark:text-gray-400 text-sm cursor-pointer w-fit hover:text-sky-700">Privacy Center</p>
            <p className="text-gray-600 dark:text-gray-400 text-sm cursor-pointer w-fit hover:text-sky-700"> Security Center </p>
            <p className="text-gray-600 dark:text-gray-400 text-sm cursor-pointer w-fit hover:text-sky-700"> Accessibility Center </p>
            </div>
    </div>

    <div className="pt-6 mt-10 border-t w-[90%] mx-auto border-gray-300 dark:border-gray-400">
    <p className="text-gray-500">© 2025 JarinTasim. All Right Reserved.</p>
    </div>
    </div>
  )
}

export default Footer