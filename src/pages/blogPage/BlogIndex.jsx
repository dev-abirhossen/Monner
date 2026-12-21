import React from 'react'
import Container from '../../components/common/Container'
import BlogContent from '../../components/pages/blog/BlogContent'
import BlogSiderBar from '../../components/pages/blog/BlogSiderBar'
import Breadcrumb from '../../components/common/Breadcrumb'

const BlogIndex = () => {
  return (
    <>
    <Breadcrumb rootPage={"Home"} label={"Blog"}/>
    <section className='mt-27 mb-25.25'>
        <Container>
            <div className='grid grid-cols-[700px_auto] gap-14.75'>
                <BlogContent/>
                <BlogSiderBar/>
            </div>
        </Container>
    </section>
    </>
  )
}

export default BlogIndex