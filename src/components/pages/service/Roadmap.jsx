import React from 'react'
import Container from '../../common/Container'
import roadmap_bg from '../../../assets/images/roadmap-bg.png'
import Heading from '../../utils/Heading'
import Paragraph from '../../utils/Paragraph'
const Roadmap = () => {
    return (
        <section style={{ backgroundImage: `url(${roadmap_bg})` }} className='h-100 w-full'>
            <Container>
                <Heading className={"pt-22.25 text-center font-Monts font-bold text-[34px] text-white leading-12 "} variant='h4' text={"Token Sale Roadmap"} />
                <div className='flex justify-center'>
                    <div className='mt-12.25 py-7 px-27.75 max-w-133.75 bg-blue rounded-xl '>
                        <Heading variant='h5' className={"text-center text-pink1 text-lg font-Monts font-bold"} text={"Pre-Sale ICO starts in "} />
                        <div className='max-w-79.25 flex gap-6.5'>
                            <div className='flex flex-col justify-center'>
                                <div className='flex items-center gap-6.5'>
                                <Heading className={"text-red1 text-[28px] font-Monts font-bold tracking-[0.09px]"} variant='h5' text={"46"} />
                                <div className='flex flex-col gap-1'>
                                    <div className='size-1 bg-red1 rounded-full ' />
                                    <div className='size-1 bg-red1 rounded-full ' />
                                </div>
                            </div>
                            <Paragraph className={'ml-1 font-bold font-lato text-sm text-pink1'} text={"Days"}/>
                            </div>
                            <div>
                                <div className='flex items-center gap-6.5'>
                                <Heading className={"text-red1 text-[28px] font-Monts font-bold tracking-[0.09px]"} variant='h5' text={"12"} />
                                <div className='flex flex-col gap-1'>
                                    <div className='size-1 bg-red1 rounded-full ' />
                                    <div className='size-1 bg-red1 rounded-full ' />
                                </div>
                            </div>
                            <Paragraph className={'ml-1 font-bold font-lato text-sm text-pink1'} text={"Hours"}/>
                            </div>
                            <div>
                                <div className='flex items-center gap-6.5'>
                                <Heading className={"text-red1 text-[28px] font-Monts font-bold tracking-[0.09px]"} variant='h5' text={"05"} />
                                <div className='flex flex-col gap-1'>
                                    <div className='size-1 bg-red1 rounded-full ' />
                                    <div className='size-1 bg-red1 rounded-full ' />
                                </div>
                            </div>
                            <Paragraph className={'ml-1 font-bold font-lato text-sm text-pink1'} text={"Min"}/>
                            </div>
                            <div>
                                <div className='flex items-center gap-6.5'>
                                <Heading className={"text-red1 text-[28px] font-Monts font-bold tracking-[0.09px]"} variant='h5' text={"56"} />
                            </div>
                            <Paragraph className={'ml-1 font-bold font-lato text-sm text-pink1'} text={"Sec"}/>
                            </div>
                        </div>
                    </div>
                </div>
            </Container>
        </section>
    )
}

export default Roadmap