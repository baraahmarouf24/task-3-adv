import React, { type ReactNode } from 'react'
import type { MainCardProps } from '../../SharedComponents/MainCard/MainCard'
import MainCard from '../../SharedComponents/MainCard/MainCard'
import "./SpecialFeatures.css"
export interface SpecialFeaturesProps {

     featuresCards:MainCardProps[],
      children:ReactNode,
  
  
}

const SpecialFeatures = ({featuresCards,children}:SpecialFeaturesProps) => {
  return (
    <section>
     {children}    
        <div className='special-features'>
       {featuresCards.map((card,index)=>{
              return (
              <MainCard key={index} icon={card.icon}
               cardTitle={card.cardTitle}
               cardDescription={card.cardDescription}
              />)
       
            })
          }
          </div>
    </section>
  )
}

export default SpecialFeatures
