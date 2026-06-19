import React from 'react'
import "./SubjectCard.css"
export interface SubjectCardProps{
    cardImage:string;
    cardTitle:string;
    cardDescription:string;
  
}

const SubjectCard = ({cardImage,cardTitle,cardDescription}:SubjectCardProps) => {
  return (
    <div className='subject-card '>
        <div className='card-image'>
            <img src={cardImage} alt="" />
       </div>
       <div className='card-content'>
         <h2>{cardTitle}</h2>
         <p>{cardDescription}</p>
       </div>
      
    </div>
  )
}

export default SubjectCard
