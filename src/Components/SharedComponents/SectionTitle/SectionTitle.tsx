import React from 'react'
import "./SectionTitle.css"
interface SectionTitleProps{
    subTitle:string;
    title:string;
    paragraph:string;

}

const SectionTitle = ({subTitle,title,paragraph}:SectionTitleProps) => {
  return (
     <div className='section-title'>
       <span className="sub-title">{subTitle}</span>
        <h2 className="main-title">{title}</h2>
        <p>{paragraph}</p>

   </div>
  )
}

export default SectionTitle
