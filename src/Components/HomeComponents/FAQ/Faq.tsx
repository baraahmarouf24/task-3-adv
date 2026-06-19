import React, { useState, type ReactNode } from 'react'
import "./faq.css"
import { FiMinus, FiPlus } from "react-icons/fi";


export interface faqItem{
    id:number,
    question:string,
    answer:string,
}
export interface faqProps{
    children:ReactNode,
    faqItems:faqItem[],
    
}

const Faq = ({faqItems,children}:faqProps) => {
 const [activeIndex, setActiveIndex] = useState<number | null>(null);

  const toggleAccordion = (index: number) => {
    setActiveIndex(activeIndex === index ? null : index);
  };
  return (
    <section className='faq'>
        {children}
      <div className='faq-container'>
       { faqItems.map((item) =>{
        return(
         <div  key={item.id} style={{background:activeIndex === item.id?"#ffffff":"#FFEFE5"}} className='faq-item'> 
          <div className='question flex-between'  onClick={() => toggleAccordion(item.id)}>
              
              <p>{item.question}</p>

              <button className='faq-btn' >
                {activeIndex === item.id?<FiMinus /> : <FiPlus />}</button>
          </div>
          {activeIndex === item.id &&
          <div className='answer'>
            
          <p>
            {item.answer}
          </p>
       
          </div>}

         </div>
        )




        })
        }
      </div>  
      
    </section>
  )
}

export default Faq
