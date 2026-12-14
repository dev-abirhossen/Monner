import React from 'react'
import Heading from '../utils/Heading'
import Paragraph from '../utils/Paragraph'
import { NavLink } from 'react-router-dom'
import { FaArrowRightLong } from 'react-icons/fa6'
import Image from '../utils/Image'

const ServicesBox = ({icon,heading, desc }) => {
    return (
        <div className='group hover:bg-bluebiolate rounded-sm transition-all duration-300 max-w-86.5 py-9 px-7.75 text-center flex flex-col justify-center items-center shadow-2xl'>
            <div className='size-19'><Image src={icon} alt='img' /></div>
            <Heading className={"group-hover:text-white transition-all duration-300 mt-6.25 mb-5.75 font-bold font-Monts text-xl text-black1"} variant='h4' text={heading} />
            <Paragraph className={"group-hover:text-white transition-all duration-300 font-lato font-normal text-base text-gray2 leading-6.5"} text={desc} />
            <NavLink to={"#"} className='flex items-center gap-4.25 mt-1.5'>
                <NavLink className={"group-hover:text-white text-blue4 font-Monts font-bold text-sm"}>Read More</NavLink>
                <span className='mt-1 text-blue4 group-hover:text-white'><FaArrowRightLong /></span>
            </NavLink>
        </div>
    )
}

export default ServicesBox