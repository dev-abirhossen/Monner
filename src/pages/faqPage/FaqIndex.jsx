import React from 'react'
import Breadcrumb from '../../components/common/Breadcrumb'
import Answer from '../../components/pages/faq/Answer'
import Questions from '../../components/pages/faq/Questions'

const FaqIndex = () => {
  return (
    <>
      <Breadcrumb rootPage={"Home"} label={"FAQ"}/>
      <Questions/>
      <Answer/>
    </>
  )
}

export default FaqIndex