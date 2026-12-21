import React from 'react'
import Image from '../../utils/Image'
import LatestNewsCard from '../../common/LatestNewsCard'
import { latestNewsCardData } from '../../../dummyData/latestNewsData'

const BlogContent = () => {
  return (
    <section>
        <div className='grid grid-cols-1 gap-y-14.25'>
            {latestNewsCardData.map((item,index)=>(
                <div>
                    <LatestNewsCard img={item.img} servicePage={false} btn={true} brand={item.brand} title={item.title} description={item.description} date={item.date}/>
                </div>
            ))}
        </div>
    </section>
  )
}

export default BlogContent