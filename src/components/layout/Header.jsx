import React, { useEffect, useRef, useState } from 'react'
import Container from '../common/Container'
import logo from '../../assets/images/logo.png'
import Image from '../utils/Image'
import { HomeData, iconDropdown } from '../../dummyData/HomeData'
import { NavLink, useLocation } from 'react-router-dom'
import { FaUser } from "react-icons/fa";
import { FaBarsStaggered } from "react-icons/fa6";


const Header = () => {
  const [show, setshow] = useState(false)
  const location = useLocation().pathname
  const [showDropdown, setshowDropdown] = useState(false)
  const dropDownRef = useRef()

 useEffect(() => {
  const outsideClick = (event) => {
    if (dropDownRef.current && !dropDownRef.current.contains(event.target)) {
      setshowDropdown(false);
    }
  };

  document.addEventListener("mousedown", outsideClick);

  return () => {
    document.removeEventListener("mousedown", outsideClick);
  };
}, []);


  return (
    <header className='bg-blue2 w-full pt-6.25 pb-3.5 px-5 lg:px-3 relative'>
      <div className={`h-screen w-60 bg-black1/40 -translate-x-1/2 -right-30 top-0 absolute z-40 transition-all duration-300 ${show ? "block  " : "hidden"}`}>
        <ul className='flex flex-col mt-13 items-center gap-14.75'>
          {HomeData.map((item, index) => (
            <li key={index}>
              <NavLink to={item.url} className={`relative font-lato font-black text-base after:content-"" after:absolute after:w-0 after:h-0.75 after:bg-red-500 after:left-1/2 after:-bottom-1.5 after:-translate-x-1/2 hover:after:w-full after:transition-all after:duration-300 ${location === item.url ? "text-red-500" : "text-white"}`} >{item.label}</NavLink>
            </li>
          ))}
          <span className='text-white text-2xl cursor-pointer'><FaUser /></span>
        </ul>
      </div>
      <Container className={'container'}>
        <div className='flex justify-between items-center'>
          <div>
            <NavLink to={"/"}> <Image src={logo} alt='img' /></NavLink>
          </div>
          <div className='z-50 xl:hidden' onClick={() => setshow(!show)}>
            <span className='text-2xl font-bold text-white cursor-pointer '><FaBarsStaggered /></span>
          </div>
          <div className='hidden xl:block' >
            <ul className='flex items-center gap-14.75'>
              {HomeData.map((item, index) => (
                <li key={index}>
                  <NavLink to={item.url} className={`relative font-lato font-black text-base after:content-"" after:absolute after:w-0 after:h-0.75 after:bg-red-500 after:left-1/2 after:-bottom-1.5 after:-translate-x-1/2 hover:after:w-full after:transition-all after:duration-300 ${location === item.url ? "text-red-500" : "text-white"}`} >{item.label}</NavLink>
                </li>
              ))}
              <div ref={dropDownRef} className='relative'>
                <span onClick={() => setshowDropdown(!showDropdown)} className='text-white text-2xl cursor-pointer'><FaUser /></span>
                {showDropdown &&
                  <div className="absolute bg-white top-10 right-0 z-99 w-40">
                    {iconDropdown.map((item, index) => (
                      <NavLink key={index} to={item.url} className='border-b px-8 py-2 last:border-b-0 text-base  block'>{item.label}</NavLink>
                    ))}
                  </div>
                }
              </div>
            </ul>
          </div>
        </div>
      </Container>
    </header>
  )
}

export default Header