import React from 'react'
import Container from '../../common/Container'
import Heading from '../../utils/Heading'
import Paragraph from '../../utils/Paragraph'
import { latestNewsCardData, latestNewsData } from '../../../dummyData/latestNewsData'
import LatestNewsCard from '../../common/LatestNewsCard'

const LatestNews = () => {
    return (
        <section>
            <Container>
                <div className='text-center flex flex-col items-center'>
                    <Heading className={"font-Monts font-bold text-[34px] text-black1 "} variant='h4' text={"Latest News"} />
                    <Paragraph className={"w-181.5 font-normal font-lato text-base text-gray2 leading-6.5"} text={"Phasellus sodales est id sapien condimentum sagittis. Vivamus eget lorem augue. Nunc ut diam tellus. Fusce mattis luctus sem, sollicitudin tincidunt ante ullamcorper non. Ut feugiat dictum consequat. Aenean varius, augue malesuada eleifend faucibus"} />
                </div>
                <div className='flex justify-center gap-9.25 mb-19.25'>
                    {latestNewsData.map((item, index) => (
                        <div key={index} className='inline-flex flex-col items-center '>
                            <div className='max-w-34 pt-4.5 pb-3 '>
                                <h5 className={"font-Monts font-bold text-2xl text-blue2 "}>{item.number}<span className='font-Monts font-medium text-sm text-blue2 tracking-[0.81px]'>{item.outOf}</span></h5>
                            </div>
                            <div className='px-8 py-2.5 bg-blue inline-block text-center rounded-bl-xl rounded-br-xl'>
                                <Heading className={"font-lato font-bold text-base tracking-[0.93px] text-pink2"} variant='h5' text={item.title} />
                            </div>
                        </div>
                    ))}
                </div>
                <div className='grid grid-cols-3 flex-wrap gap-7.25'>
                    {latestNewsCardData.slice(0,3).map((item, index) => (
                        <LatestNewsCard key={index} img={item.img} brand={item.brand} date={item.date} title={item.title} description={item.description} />
                    ))}
                </div>
            </Container>
        </section>
    )
}

export default LatestNews