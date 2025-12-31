
import React from 'react'
import Sectionheading from '../../Helper/Sectionheading';
import PriceCard from './PriceCard';

const Price = () => {
  return (
    <div className="pb-16 pt-16">
    <Sectionheading heading="Pricing Packages" subHeading="Lorem ipsum dolor sit amet elit, sed do eiusmod tempor." />
    <div className="w-[80%] mx-auto mt-16 ">
    <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6 ">
    <div data-aos="fade-right" data-aos-anchor-placement="top-center" data-aos-delay={0}>
    <PriceCard type="Basic" price="199" />
    </div>
    <div data-aos="fade-left" data-aos-anchor-placement="top-center" data-aos-delay={100}>
    <PriceCard type="Standard" price="399" />
    </div>
    <div data-aos="fade-left" data-aos-anchor-placement="top-center" data-aos-delay={200}>
    <PriceCard type="Extended" price="799" />
    </div>
    </div>
    </div>
    </div>
  )
}

export default Price