import React from 'react'
import type { ReactNode } from "react";
import type { HistoryCardProps } from "./HistoryCard/HistoryCard";
import HistoryCard from './HistoryCard/HistoryCard';
import "./History.css"

export interface HistoryProps{
    children:ReactNode;
    historyCards:HistoryCardProps[];

}


const History = ({children,historyCards}:HistoryProps) => {
  return (
 <section>
     {children}
     <div className="history">
        <div className="cards-container">
         {historyCards.map((card,index)=>{
              return (
              <HistoryCard key={index} 
              year={card.year}
              title={card.title}
              description={card.description}
              />)


       
            })
          }
     </div>
     </div>
   </section>
  )
}

export default History
