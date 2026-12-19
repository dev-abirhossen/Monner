import React from 'react'
import Breadcrumb from '../../components/common/Breadcrumb'
import Project from '../../components/pages/service/Project'
import Roadmap from '../../components/pages/service/Roadmap'
import LatestNews from '../../components/pages/service/LatestNews'
import ServiceImg from '../../components/pages/service/ServiceImg'

const ServiceIndex = () => {
  return (
    <>
       <Breadcrumb label={"Services"} rootPage={"Home"}/> 
       <Project/>
       {/* <Roadmap/> */}
       <LatestNews/>
       <ServiceImg/>
    </>
  )
}

export default ServiceIndex