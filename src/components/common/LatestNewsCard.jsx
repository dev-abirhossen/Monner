import React from 'react'
import Paragraph from '../utils/Paragraph'
import Image from '../utils/Image'
import Heading from '../utils/Heading'
import { FaArrowRightLong } from "react-icons/fa6";
import { NavLink } from 'react-router-dom';



const LatestNewsCard = ({ img, description, brand, title, date, btn = false }, servicePage = true) => {
    return (
        <>
            {servicePage ?
                <div className='max-w-87.5 '>
                    <div className='max-w-86.25 h-65 rounded-xl overflow-hidden'>
                        <Image className={"bg-cover object-cover size-full"} src={img} alt='img' />
                    </div>
                    <div className='flex items-center gap-4 mt-3.5'>
                        <p className='font-bold font-lato text-sm text-gray2 '>By <span className='text-blue4'>{brand}</span></p>
                        <div className='flex items-center gap-1'>
                            <Paragraph className={"text-gray2 text-sm font-lato font-bold"} text={"Published on:"} />
                            <Paragraph className={"text-black2 text-sm font-bold font-lato"} text={date} />
                        </div>
                    </div>
                    <Heading className={"mt-2.75 mb-1.25 font-Monts font-bold text-base text-black1 leading-6 tracking-[0.33px]"} variant='h4' text={title} />
                    <Paragraph className={"font-normal font-lato text-base text-gray2 leading-7"} text={description} />
                    {btn &&
                        <NavLink className={"font-bold font-lato text-blue text-base leading-6.25 flex gap-0.75 items-center "}>Read More  <span className='text-blue4 mt-1 '><FaArrowRightLong /></span></NavLink>
                    }
                </div>
                : <div className='max-w-full'>
                    <div className='max-w-full h-65 rounded-xl overflow-hidden'>
                        <Image className={"bg-cover object-cover size-full"} src={img} alt='img' />
                    </div>
                    <div className='flex items-center gap-4 mt-3.5'>
                        <p className='font-bold font-lato text-sm text-gray2 '>By <span className='text-blue4'>{brand}</span></p>
                        <div className='flex items-center gap-1'>
                            <Paragraph className={"text-gray2 text-sm font-lato font-bold"} text={"Published on:"} />
                            <Paragraph className={"text-black2 text-sm font-bold font-lato"} text={date} />
                        </div>
                    </div>
                    <Heading className={"mt-2.75 mb-1.25 font-Monts font-bold text-base text-black1 leading-6 tracking-[0.33px]"} variant='h4' text={title} />
                    <Paragraph className={"font-normal font-lato text-base text-gray2 leading-7"} text={description} />
                    {btn &&
                        <NavLink className={"font-bold font-lato text-blue text-base leading-6.25 flex gap-0.75 items-center "}>Read More  <span className='text-blue4 mt-1 '><FaArrowRightLong /></span></NavLink>
                    }
                </div>
            }

        </>
    )
}

export default LatestNewsCard