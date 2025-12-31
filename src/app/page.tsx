"use client";
import Hero from "@/components/HomePage/Hero/Hero";
import Category from "@/components/HomePage/Category/Category";
import Job from "@/components/HomePage/Job/Job";
import TopCompany from "@/components/HomePage/TopCompany/TopCompany";
import Info from "@/components/HomePage/Info/Info";
import Price from "@/components/HomePage/Price/Price";
import Review from "@/components/HomePage/Review/Review";
import AOS from 'aos';
import 'aos/dist/aos.css';
import { useEffect } from "react";
export default function Home() {

  useEffect(()=>{
    const initAos= async()=>{
      await import ("aos");
      AOS.init({
        duration:1000,
        easing:"ease",
        once:true,
       anchorPlacement:"top-bottom"
      });
    }
    initAos();
  })
  return (
    <div className="overflow-hidden ">
    <Hero/>
    <Category/>
    <Job/>
    <TopCompany/>
    <Info/>
    <Price/>
    <Review/>
   
    </div>
  );
}
