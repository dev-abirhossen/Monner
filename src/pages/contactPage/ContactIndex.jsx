import React from 'react'
import Location from '../../components/pages/contact/Location'
import BlockChain from '../../components/pages/contact/BlockChain'
import BlockChainView from '../../components/pages/contact/BlockChainView'
import Breadcrumb from '../../components/common/Breadcrumb'

const ContactIndex = () => {
  return (
    <>
        <Breadcrumb rootPage={"Home"} label={"Contact Us"}/>
        <Location/>
        <BlockChain/>
        <BlockChainView/>
    </>
  )
}

export default ContactIndex