import React from 'react'
import Container from '../../common/Container'
import roadmap_bg from '../../../assets/images/roadmap-bg.png'
import Heading from '../../utils/Heading'
const Roadmap = () => {
  return (
    <section style={{ backgroundImage: `url(${roadmap_bg})` }} className='h-100 w-full'>
        <Container>
            <Heading className={"pt-22.25 text-center font-Monts font-bold text-[34px] text-white leading-12 "} variant='h4' text={"Token Sale Roadmap"}/>
            <div className='max-w-133.75 '>

            </div>
        </Container>
    </section>
  )
}

export default Roadmap