import React, { useState } from 'react'
import Container from '../../common/Container'
import { MdKeyboardArrowRight } from "react-icons/md";
import Paragraph from '../../utils/Paragraph';
import Breadcrumb from '../../common/Breadcrumb';
import Heading from '../../utils/Heading';
import { faqBodyData } from '../../../dummyData/faqBodyData';


const Questions = () => {
    const [isActive , setisActive] = useState(faqBodyData[0].keyArt)
    return (
        <>
            <section>
                <Container>
                    <div className='text-center mt-10 lg:mt-26.5'>
                        <h3 className="font-bold font-Monts text-black1 text-[24px] lg:text-[34px] ">Frequently Asked Questions </h3>
                        <Paragraph className={"max-w-181 inline-block font-normal font-lato text-base text-gray2 leading-6.5"} text={"Nullam vestibulum, justo vitae varius interdum, nibh turpis eleifend tellus, sit amet porttitor orci erat vitae odio. Duis sapien metus, egestas rhoncus metus id, dignissim malesuada eros"}/>
                    </div>
                    <div>
                        <div className='grid grid-cols-2 xl:grid-cols-4 justify-center items-center gap-4 lg:gap-19 mt-10.25'>
                            {faqBodyData.map((item,index)=>(
                                <button onClick={()=>setisActive(item.keyArt)} key={index} className={`relative font-Monts inline-block font-bold text-lg  tracking-[0.33px] hover:text-blue4 after:w-0 after:content-[''] after:absolute after:bg-blue4 hover:after:w-full after:left-1/2 after:-translate-1/2 after:-bottom-1 after:h-0.5 after:transition-all after:duration-300 ${item.keyArt === isActive? "text-blue4 after:w-full": "text-gray2"}`}>{item.tablabel}</button>
                            ))}
                        </div>
                        <div className='mt-14 grid grid-cols-2 gap-y-9 gap-x-11'>
                            {faqBodyData.find((item)=>item.keyArt === isActive)?.desc.map((contentItem,contentIndex)=>(
                            <div key={contentIndex}>
                                <Heading className={"font-bold font-Monts text-base text-black1 tracking-[0.33px]"} variant='h4' text={contentItem.title}/>
                                <Paragraph className={"font-normal font-lato text-base text-gray2 leading-6.5"} text={contentItem.descLine}/>
                            </div>
                            ))}
                        </div>
                    </div>
                </Container>
            </section>
        </>
    )
}

export default Questions