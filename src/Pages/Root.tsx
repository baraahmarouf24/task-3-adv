import React from 'react'
import { Outlet } from 'react-router-dom'
import Header from '../Components/SharedComponents/Header/Header'
import NavBar from '../Components/SharedComponents/Header/NavBar/NavBar'
import { contactData, footerSectionsData, legalLinksData, navItems, socialLinksData } from '../Data/data'
import Footer from '../Components/SharedComponents/Footer/Footer'

const Root = () => {
  return (
    <div className="container">
     <Header>
      <NavBar logo="/assets/img/Logo.png" items={navItems} ></NavBar>  
     </Header>
        <Outlet/>
        <Footer contactInfo={contactData} footerSections={footerSectionsData}
       legalLinks={legalLinksData} socialLinks={socialLinksData}></Footer>
      
    </div>
  )
}

export default Root
