import React from 'react'
import Container from '../../common/Container'
import Heading from '../../utils/Heading'
import Paragraph from '../../utils/Paragraph'

const LatestNews = () => {
    return (
        <section>
            <Container>
                <div className='text-center flex flex-col items-center'>
                    <Heading className={"font-Monts font-bold text-[34px] text-black1 "} variant='h4' text={"Latest News"} />
                    <Paragraph className={"w-181.5 font-normal font-lato text-base text-gray2 leading-6.5"} text={"Phasellus sodales est id sapien condimentum sagittis. Vivamus eget lorem augue. Nunc ut diam tellus. Fusce mattis luctus sem, sollicitudin tincidunt ante ullamcorper non. Ut feugiat dictum consequat. Aenean varius, augue malesuada eleifend faucibus"}/>
                </div>
                {/* <div>
                    <div className='max-w-34 '>
                        <Heading className={"font-Monts font-bold text-2xl text-blue2 "} variant='h5' text={"4.5"}/>
                    </div>
                </div> */}
            </Container>
        </section>
    )
}

export default LatestNews