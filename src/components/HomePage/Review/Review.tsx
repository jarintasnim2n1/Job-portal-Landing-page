"use client";
import React from 'react'
import Sectionheading from '../../Helper/Sectionheading';
import Carousel from 'react-multi-carousel';
import 'react-multi-carousel/lib/styles.css';
import ReviewCard from './ReviewCard';

const responsive = {
  desktop: {
    breakpoint: { max: 3000, min: 1324 },
    items: 1,
    slidesToSlide: 1 // optional, default to 1.
  },
  tablet: {
    breakpoint: { max: 1324, min: 764 },
    items: 1,
    slidesToSlide: 1 // optional, default to 1.
  },
  mobile: {
    breakpoint: { max: 764, min: 0 },
    items: 1,
    slidesToSlide: 1 // optional, default to 1.
  }
};
const Review = () => {
  return (
    <div className="pt-16 pb-16">
    <Sectionheading heading="Testimonials From Customers" subHeading="Lorem ipsum dolor sit amet elit, sed do eiusmod tempor"/>
    <div className="w-[80%] mx-auto mt-16"> 
      <Carousel
      showDots={false}
      responsive={responsive}
      infinite={true}
      autoPlay={true}
      autoPlaySpeed={4000} 
    >
     <ReviewCard image="/image/u1.png" title="Great Quality!" username="Jarin tasnim" userRole="App Developer" />
     <ReviewCard image="/image/u2.png" title="Awesome Work!" username="Tanha tasnim" userRole="Web Developer" />
     <ReviewCard image="/image/u3.png" title="Best Work!" username="Ali  " userRole="Blockchain Developer" />
    </Carousel>
    </div>
    </div>
  )
}

export default Review