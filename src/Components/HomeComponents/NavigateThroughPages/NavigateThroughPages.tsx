import React, { type ReactNode } from 'react'
import "./NavigateThroughPages.css"
import { HiArrowNarrowRight } from 'react-icons/hi';
export interface NavigateCard{
    id:number;
    title:string,
    description:string,
    link:string,
}
export interface NavigateThroughPagesProps{
    children:ReactNode,
    cards:NavigateCard[],
}
const NavigateThroughPages = ({cards,children}:NavigateThroughPagesProps) => {
  return (
    <section className='navigate-through-pages'>
        {children}
        <div className='navigate-cards'>

       {
        cards.map((card)=>{
            return(
                <div className='card  ' key={card.id}>
                    <h3 className='title'>{card.title}</h3>
                    <div className="divider">
                        
                    </div>
                     <p>{card.description}</p>   
                     <button className='card-btn flex-center'>
                        <a href={card.link}></a>Learn More
                         <HiArrowNarrowRight />
                        </button>             
                  </div>

            )
        }

        )
       }
       </div>



    </section>
      

  )
}

export default NavigateThroughPages
