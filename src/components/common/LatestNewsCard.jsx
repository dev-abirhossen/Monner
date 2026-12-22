import React from 'react'
import Paragraph from '../utils/Paragraph'
import Image from '../utils/Image'
import Heading from '../utils/Heading'
import { FaArrowRightLong } from "react-icons/fa6";
import { NavLink } from 'react-router-dom';

const variants = {
    service: {
        card: "max-w-87.5",
        imgBox: "max-w-86.25 h-65",
        title: "text-base leading-6",
        desc: "text-base leading-7",
    },
    full: {
        card: "max-w-full",
        imgBox: "max-w-full h-449px",
        title: "text-base leading-6",
        desc: "text-base leading-7",
    },
}

const LatestNewsCard = ({ img, description, brand, title, date, btn = false, to = "#", variant = "service" }) => {
    const styles = variants[variant]

    return (
        <div className={styles.card}>
            <div className={`${styles.imgBox} rounded-xl overflow-hidden`}>
                <Image className="object-cover size-full" src={img} alt={title} />
            </div>
            <div className='flex items-center gap-4 mt-3.5'>
                <p className='font-bold font-lato text-sm text-gray2'>By <span className='text-blue4'>{brand}</span></p>
                <div className='flex items-center gap-1'>
                    <Paragraph className="text-gray2 text-sm font-lato font-bold" text="Published on:" />
                    <Paragraph className="text-black2 text-sm font-bold font-lato" text={date} />
                </div>
            </div>
            <Heading className={`mt-2.75 mb-1.25 font-Monts font-bold text-black1 tracking-[0.33px] ${styles.title}`} variant='h4' text={title} />
            <Paragraph className={`font-normal font-lato text-gray2 ${styles.desc}`} text={description} />
            {btn &&
                <NavLink to={to} className="font-bold font-lato text-blue text-base leading-6.25 flex gap-0.75 items-center">
                    Read More <span className='text-blue4 mt-1'><FaArrowRightLong /></span>
                </NavLink>
            }
        </div>
    )
}

export default LatestNewsCard