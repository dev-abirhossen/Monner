import React from 'react'
import Container from '../../common/Container'
import { serviceImgData } from '../../../dummyData/serviceImgData'
import Image from '../../utils/Image'

const ServiceImg = () => {
    return (
        <section className='mt-26.75 mb-18.5'>
            <Container>
                <div className='flex gap-14.75'>
                    {serviceImgData.map((item, index) => (
                        <div key={index} className='w-33.5 h-31.5 rounded-xl overflow-hidden'>
                            <Image className={"object-cover bg-cover size-full "} src={item.img} alt='img'/>
                        </div>
                    ))}
                </div>

            </Container>
        </section>
    )
}

export default ServiceImg