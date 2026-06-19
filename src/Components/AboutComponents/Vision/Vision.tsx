import React ,{ type ReactNode } from 'react'
import "./Vision.css"
import VisionCard, { type VisionCardProps } from './VisionCard/VisionCard'
export interface VisionProps{
  
       visionCards:VisionCardProps[];
        children:ReactNode;
    

}

const Vision = ({visionCards,children}:VisionProps) => {
  return (
    <>
    <section>
        {children}
      
        <div className='vision'>
       {visionCards.map((card,index)=>{
              return (
              <VisionCard key={index} icon={card.icon}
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

export default Vision
