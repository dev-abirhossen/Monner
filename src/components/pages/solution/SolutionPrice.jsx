import React from 'react'
import Container from '../../common/Container'
import Breadcrumb from '../../common/Breadcrumb'
import Paragraph from '../../utils/Paragraph'
import { FaCoins } from "react-icons/fa6";

const SolutionPrice = () => {
  return (
    <section>
        <Breadcrumb label={"Prices and Solutions"} rootPage={"Home"}/>
        <Container>
            <div className='text-center '>
                <h4 className='font-Monts font-bold text-[34px] text-black1 '>Blockchain solutions</h4>
                <Paragraph className={"font-normal font-lato text-gray2 leading-6.5 max-w-181 inline-block"} text={"Nullam vestibulum, justo vitae varius interdum, nibh turpis eleifend tellus, sit amet porttitor orci erat vitae odio. Duis sapien metus, egestas rhoncus metus id, dignissim malesuada eros. Aenean mattis nisl sit amet. vestibulum in erat et dapibus"}/>
            </div>
            <div className='max-w-86.5 text-center'>
                <span className='inline-block bg-icon bg-clip-text text-2xl '><FaCoins /></span>
                <h5 className='font-bold font-Monts text-xl text-black1 leading-6.5 tracking-[0.07px]'>Blockchain Trade Finance Solutions</h5>
                <Paragraph className={"font-normal font-lato text-base text-gray2 leading-6.5"} text={"Aenean varius ultricies dapibus. Vivamus et tortor et libero cursus facilisis et a tortor. Etiam eleifend eleifend"}/>
            </div>
        </Container>
    </section>
  )
}

export default SolutionPrice