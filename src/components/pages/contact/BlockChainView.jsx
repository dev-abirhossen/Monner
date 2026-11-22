import React from 'react'
import Container from '../../common/Container'
import { blockChainData } from '../../../dummyData/blockChainData'
import Image from '../../utils/Image'

const BlockChainView = () => {
  return (
    <section>
        <Container>
             <div className='flex justify-center mt-12.75 mb-22.75'>
                <div className='w-276'>
                <div className='flex items-center gap-12 justify-center'>
                    {blockChainData.map((item, index)=>(
                    <div className='w-33.5 h-31.5 overflow-hidden' key={index}>
                        <Image className={" object-cover size-full"} src={item.img} alt={item.alt}/>
                    </div>
                ))}
                </div>
            </div>
            </div>
        </Container>
    </section>
  )
}

export default BlockChainView