import React from 'react'
import Questions from '../../components/pages/faq/Questions'
import FaqLayout from '../../components/layout/FaqLayout'
import Breadcrumb from '../../components/common/Breadcrumb'

const FaqIndex = () => {
  return (
    <>
      <Breadcrumb rootPage={"Home"} label={"FAQ"}/>
      <FaqLayout />
    </>
  )
}

export default FaqIndex