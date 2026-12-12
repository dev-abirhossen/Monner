import React from 'react'
import Breadcrumb from '../../components/common/Breadcrumb'
import Project from '../../components/pages/service/Project'

const ServiceIndex = () => {
  return (
    <>
       <Breadcrumb label={"Services"} rootPage={"Home"}/> 
       <Project/>
    </>
  )
}

export default ServiceIndex