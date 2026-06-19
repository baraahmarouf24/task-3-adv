import React from 'react'
import "./Footer.css"
export interface FooterSection{
    sectionTitle:string,
    items:Array<string>,
}
export interface ContactItem{
    content:string,
    icon:string,
}
export interface SocialLink{
    icon:string,
    href:string,
}
export interface LegalLink{
    href:string,
    name:string,
}
export interface FooterProps{
    contactInfo:ContactItem[],
    footerSections:FooterSection[],
    legalLinks:LegalLink[],
    socialLinks:SocialLink[],

}

const Footer = ({contactInfo,footerSections,legalLinks,socialLinks}:FooterProps) => {
  return (
   <footer className="footer">

            <div className='footer-content'>
                <div className="footer-info">
                    <div className="footer-logo ">
                        <img src= "/assets/img/Logo.png" alt="" />
                        <h3>Little Learners</h3> 
                    </div>
                    <p className="footer-description">
                        We believe in the power of play to foster creativity, problem-solving skills, and imagination.
                    </p>
                    <div className="contact-info">
                        <ul>
                            {
                                contactInfo.map((item,index)=>{
                                    return(
                                     <li  key={index}>
                                <div className="contact-item-icon flex-center">
                                    <img src={item.icon} alt="email" />
                                </div>
                                <span>{item.content}</span>
                            </li>
                                  )  })
                            }
                           
                           
                        </ul>
                    </div>

                    </div>
                {footerSections.map((s,index)=>{
                    return(
                    <div className="footer-section" key={index}>
                        <h4>{s.sectionTitle}</h4>
                        <ul>
                           { s.items.map((item,index)=>{
                            return(
                                <li key={index}>{item}</li>
                            )

                            })
                }</ul>
                    </div>
                       
                )})}
                
                    </div>
                    <hr></hr>
                    <div className='footer-links flex-between'>
                    <div className="legal-links">
                        {legalLinks.map((link,index)=>{
                            return(
                                <a key={index} href={link.href}>
                                    {link.name}
                                </a>


                            )
                        })}
                    </div>
                    <div className='social-links flex-between'>
                        {
                            socialLinks.map((link,index)=>{
                                return(
                                    <div className='icon flex-center' key={index}>
                                        <a href={link.href}><img src={link.icon}/></a>

                                    </div>


                                )
                            })
                        }

                    </div>
                    </div>
                    <hr></hr>

                    <div className="copyright flex-center">
                        <p>Copyright © [2023] Little Learners Academy. All rights reserved.</p>
                    </div>

    
                
                
              </footer>
  
)
}

export default Footer
