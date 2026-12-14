import React from 'react'
import Breadcrumb from '../../components/common/Breadcrumb'
import Project from '../../components/pages/service/Project'
import Roadmap from '../../components/pages/service/Roadmap'

const ServiceIndex = () => {
  return (
    <>
       <Breadcrumb label={"Services"} rootPage={"Home"}/> 
       <Project/>
       <Roadmap/>
    </>
  )
}

export default ServiceIndex