import React from 'react'
import Sectionheading from '../../Helper/Sectionheading';
import JobCard from './JobCard';

const jobs=[

{
    id: 1,
    image:"/image/j1.png",
    title:"Software Engineer",
    Location:"London, UK",
    jobType:"Full Time",
    urgency:"Urgent"
},
{
    id: 2,
    image:"/image/j2.png",
    title:"Recruiting Coordinator",
    Location:"Manchester, UK",
    jobType:"Part Time",
    urgency:"Urgent"
},
{
    id: 3,
    image:"/image/j3.png",
    title:"Marketing Specialist",
    Location:"Birmingham, UK",
    jobType:"Contract",
    urgency:"Urgent"
},
{
    id: 4,
    image:"/image/j4.png",
    title:"Senior Product Designer",
    Location:"Bristol, UK",
    jobType:"Full Time",
    urgency:"Urgent"
},
{
    id: 5,
    image:"/image/j5.png",
    title:"Product Manager, Risk",
    Location:"Edinburgh, UK",
    jobType:"Contract",
    urgency:"Private"
},
{
    id: 6,
    image:"/image/j6.png",
    title:"Technical Architect",
    Location:"Leeds, UK",
    jobType:"Full Time",
    urgency:"Private"
},
{
    id: 7,
    image:"/image/j7.png",
    title:"Web Developer",
    Location:"Brighton, UK",
    jobType:"Full Time",
    urgency:"Urgent"
},
{
    id: 8,
    image:"/image/j8.png",
    title:"Senior Product Designer",
    Location:"Glasgow, UK",
    jobType:"Contract",
    urgency:"Private"
},
{
    id: 9,
    image:"/image/j9.png",
    title:"Senior BI Analyst",
    Location:"Sheffield, UK",
    jobType:"Full Time",
    urgency:"Private"
}
]
const Job = () => {
  return (
    <div className="pt-16 pb-16">
    <Sectionheading heading="Featured Jobs"  subHeading="Know your worth and find the job that qualify your life"/>
   <div className="w-[95%] sm:w-[80%] mt-16 mx-auto grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-10 items-center">
    {jobs.map((job,index)=>{
    return (<div key={job.id} data-aos="fade-up" data-aos-anchor-placement="top-center" data-aos-delay={index*100}> <JobCard job={job}/> </div>)
   })}
   </div>
   <div className="mt-10 text-center">
   <button className="px-6 py-4 bg-purple-700 text-white cursor-pointer rounded-lg hover:bg-purple-800 transition-all duration-200">Load More Listing..</button>
  </div>
   </div>
  )
}

export default Job