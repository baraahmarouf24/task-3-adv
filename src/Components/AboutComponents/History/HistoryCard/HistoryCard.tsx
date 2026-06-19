import React from 'react'
import "./HistoryCard.css"
export interface HistoryCardProps{
    year:string;
    title:string;
    description:string;
}

const HistoryCard = ({year,title,description}:HistoryCardProps) => {
  return (
    <div className='history-card'>
            
           <div className="year-box">
            <div className="line-connector">
            </div>
         <img src="/public/assets/img/history.png" alt="" />
         <h3 className="year">{year}</h3>
        </div>
       
        
        <div className="card-text">
            <h4 className="title">{title}</h4>
            <p className="description">{description}</p>
        </div>


      
    </div>
  )
}

export default HistoryCard
