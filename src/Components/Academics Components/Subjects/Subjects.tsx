import React, { type ReactNode } from 'react'
import type { SubjectCardProps } from './SubjectCard/SubjectCard';
import SubjectCard from './SubjectCard/SubjectCard';
import "./Subjects.css"
export interface SubjectsProps{
subjects:SubjectCardProps[];
children:ReactNode;
}
const Subjects = ({subjects,children}:SubjectsProps) => {
  return (
     <section>
        {children}
      
        <div className='subjects'>
       {subjects.map((s,index)=>{
              return (
             <SubjectCard key={index} cardImage={s.cardImage} cardTitle={s.cardTitle} 
             cardDescription={s.cardDescription}>
             </SubjectCard>
            )


       
            })
          }
          </div>
            </section>
    
  )
}

export default Subjects
