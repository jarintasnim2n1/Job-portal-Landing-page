
import React from 'react'
import JobSearchBar from './JobSearchBar'
import Image from 'next/image';

const Hero = () => {
  return (
    <div className="relative w-full h-screen flex justify-center flex-col">
      <div className="w-90% md:w-[80%] mx-auto items-center grid grid-cols-1 xl:grid-cols-2 gap-10">
        <div data-aos="fade-right">
          <h1 className="text-2xl md:text-3xl lg:text-4xl text-black dark:text-white font-bold">
            Join us & Explore Thousands of Jobs
          </h1>
          <p className="mt-4 text-sm sm:text-lg font-medium text-gray-700 dark:text-gray-400">
            Find Jobs, Employment & Career Opportunities
          </p>
          <JobSearchBar />
          <div className="text-base font-semibold text-gray-700 dark:text-gray-300 mt-6 flex items-center space-x-6">
            <span>Popular Searches : </span>
            <span className="text-sm text-gray-900 dark:text-gray-300 font-light">
              Designer, Developer, Web, IOS, PHP, Senior, Engineer
            </span>
          </div>
        </div>
        <div data-aos="fade-left" data-aos-delay="150">
          {/* Image placeholder - add your image here */}
          <Image src="/image/hero.png" alt="hero image" width={900} height={900}  />
        </div>
      </div>
    </div>
  )
}

export default Hero