import React from 'react'
import "./VisionCard.css"
export interface VisionCardProps{
  icon:string;
  cardTitle:string;
  cardDescription:string;

  }
const VisionCard = ({icon,cardTitle,cardDescription}:VisionCardProps) => {
  return (
    <div className="vision-card">
        <div className="card-header flex-between">
            <h2>{cardTitle}</h2>
            <img src={icon}/>
        </div>
        <p>{cardDescription}</p>
      
    </div>
  )
}

export default VisionCard
