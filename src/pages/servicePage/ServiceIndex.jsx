import React from 'react'
import Breadcrumb from '../../components/common/Breadcrumb'
import Project from '../../components/pages/service/Project'
import Roadmap from '../../components/pages/service/Roadmap'
import LatestNews from '../../components/pages/service/LatestNews'

const ServiceIndex = () => {
  return (
    <>
       <Breadcrumb label={"Services"} rootPage={"Home"}/> 
       <Project/>
       {/* <Roadmap/> */}
       <LatestNews/>
    </>
  )
}

export default ServiceIndex