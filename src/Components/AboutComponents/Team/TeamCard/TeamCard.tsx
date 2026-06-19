import React from 'react'
import "./TeamCard.css"
export interface TeamCardProps
{
    image:string,
    name:string,
    qualification:string,
    description:string,



}

const TeamCard = ({image,name,qualification,description}:TeamCardProps) => {
  return (
    <div className='team-card'>
        <div className="card-header flex-between">
          <div className="profile">
            <img src={image} alt="" />
            <h4>{name}</h4>
          </div>
             <img className="email-img" src='/public/assets/img/Email.png'/>
        </div>
        <div className="card-body">
           <h4 className='qualification'>Qualification:{qualification}</h4>
            <p>{description}</p>

        </div>

      
    </div>
  )
}

export default TeamCard
