import React from 'react'
import Image from '../../utils/Image'
import LatestNewsCard from '../../common/LatestNewsCard'
import { latestNewsCardData } from '../../../dummyData/latestNewsData'
import { Swiper, SwiperSlide } from 'swiper/react';
import 'swiper/css/pagination';
import { Pagination } from 'swiper/modules';


const BlogContent = () => {
    const pagination = {
        clickable: true,
        renderBullet: function (index, className) {
            return '<span class="' + className + '">' + (index + 1) + '</span>';
        },
    };
    return (
        <section>
            <div className='grid grid-cols-1 gap-y-14.25'>
                <Swiper
                        pagination={pagination}
                        modules={[Pagination]}
                        className="mySwiper"
                    >
                {latestNewsCardData.slice(0,3).map((item, index) => (
                        <SwiperSlide>
                            <div>
                                <LatestNewsCard variant='full' img={item.img} servicePage={false} btn={true} brand={item.brand} title={item.title} description={item.description} date={item.date} />
                            </div>
                        </SwiperSlide>
                    ))}
                    </Swiper>
                    
                    </div>
        </section>
    )
}

export default BlogContent