import React from 'react'
import Image from '../../utils/Image'
import LatestNewsCard from '../../common/LatestNewsCard'
import { latestNewsCardData } from '../../../dummyData/latestNewsData'
import Slider from "react-slick";
const SlickSlider = Slider?.default ?? Slider;
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";

const BlogContent = () => {

    const settings = {
        dots: true,
        infinite: true,
        speed: 500,
        slidesToShow: 3,
        slidesToScroll: 1,
        appendDots: dots => (
            <div
                style={{

                    borderRadius: "10px",
                    padding: "10px"
                }}
            >
                <ul style={{ margin: "0px" }}> {dots} </ul>
            </div>
        ),
        customPaging: i => (
            <div
                style={{
                    width: "30px",
                    color: "blue",
                    border: "1px blue solid"
                }}
            >
                {i + 1}
            </div>
        )
    };
    return (
        <section>
            <div className=''>
                <SlickSlider {...settings}>
                    {latestNewsCardData.map((item, index) => (
                        <div key={index}>
                            <LatestNewsCard variant='full' img={item.img} servicePage={false} btn={true} brand={item.brand} title={item.title} description={item.description} date={item.date} />
                        </div>
                    ))}
                </SlickSlider>
            </div>
        </section>
    )
}

export default BlogContent