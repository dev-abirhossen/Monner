import React from 'react'
import Container from '../../common/Container'
import Heading from '../../utils/Heading'
import Paragraph from '../../utils/Paragraph'
import { serviceScore } from '../../../dummyData/serviceScore'
import servicesImg from "../../../assets/images/serviceIcon.png"
import ServicesBox from '../../common/ServicesBox'
import { serviceBoxData } from '../../../dummyData/serviceBoxData'

const Project = () => {
  return (
    <section className='mt-24 mb-25'>
      <Container>
        <div className='flex flex-col items-center  mb-8'>
          <div className="max-w-181.25  text-center">
            <Heading className=" font-bold font-Monts text-[34px] text-black1 " variant="h3" text="Best Services for Crypto Projects" />
            <Paragraph className={"font-lato font-normal text-base text-gray1 leading-6.5"} text={"Nullam vestibulum, justo vitae varius interdum, nibh turpis eleifend tellus, sit amet porttitor orci erat vitae odio. Duis sapien metus, egestas rhoncus metus id, dignissim malesuada eros"} />
          </div>
        </div>
        <div className='flex items-center justify-center gap-25'>
          {serviceScore.map((item, index) => (
            <div key={index} className='max-w-44.75 last:after:w-0 text-center relative after:content-"[]" after:absolute after:w-[2px] after:h-19.5 after:bg-gray2 after:-right-12.5 after:top-3 '>
              <Heading className={"text-red1 text-[38px] font-Monts font-bold tracking-[0.13px]"} text={item.heading} />
              <Paragraph className={"font-bold font-lato text-black1 text-base "} text={item.desc} />
            </div>
          ))}
        </div>
        <div  className='mt-25 grid grid-cols-3 gap-y-9 '>
        {serviceBoxData.map((item, index) => (
            <ServicesBox key={index} icon={item.icon} heading={item.heading} desc={item.description} />
          ))}
          </div>
      </Container>
    </section>
  )
}

export default Project