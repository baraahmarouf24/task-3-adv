import React, { type ReactNode } from 'react'
import "./Benefits.css"
import MainCard, {  type MainCardProps } from '../../SharedComponents/MainCard/MainCard';


export interface BenefitsProps {

  BenefitsCards:MainCardProps[],
      children:ReactNode,
  
  
}
const Benefits = ({BenefitsCards,children}:BenefitsProps) => {
  return (
    <>
    <section>
        {children}
      
        <div className='benefits'>
       {BenefitsCards.map((card,index)=>{
              return (
              <MainCard key={index} icon={card.icon}
               cardTitle={card.cardTitle}
               cardDescription={card.cardDescription}
              />)


       
            })
          }
          </div>
            </section>
    
      </>

  )
}

export default Benefits
