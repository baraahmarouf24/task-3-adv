import React, { type ReactNode } from 'react'
import type { TeamCardProps } from './TeamCard/TeamCard'
import TeamCard from './TeamCard/TeamCard'
import "./Team.css"
export interface TeamProps{
    children:ReactNode;
    TeamCards:TeamCardProps[];

}

const Team = ({children,TeamCards}:TeamProps) => {
  return (
   <section>
     {children}
     <div className="team">
         {TeamCards.map((card,index)=>{
              return (
              <TeamCard key={index} image={card.image}
              name={card.name}
    qualification={card.qualification}
    description={card.description}
              />)


       
            })
          }
     </div>
   </section>
  )}
export default Team
