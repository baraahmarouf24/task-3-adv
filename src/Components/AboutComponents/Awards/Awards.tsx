import React, { useEffect, useState, type ReactNode } from 'react'
import type { MainCardProps } from '../../SharedComponents/MainCard/MainCard';
import { HiArrowNarrowLeft, HiArrowNarrowRight } from 'react-icons/hi';
import MainCard from '../../SharedComponents/MainCard/MainCard';
import "./Awards.css"

export interface AwardsProps {

    awardsCards:MainCardProps[];
   children:ReactNode;
}

const Awards = ({awardsCards,children}:AwardsProps) => {
    const [currentIndex,setCurrentIndex]=useState<number>(0);
    const[cardsToShow,setCardsToShow]=useState<number>(3);
    const [gap,setGap]=useState<number>(40);
      useEffect(()=>{
        const handleResize=()=>{
          if(window.innerWidth<=992){
            setCardsToShow(1);
            setGap(40)
            
            
          }
           else if(window.innerWidth<=1440){
            setCardsToShow(3);
            setGap(30);
            
          }
          else {
            setCardsToShow(3);
            setGap(40);
          }
        };
        handleResize();
        window.addEventListener("resize",handleResize);
        return()=>
          window.removeEventListener("resize",handleResize);
      },[]);
      const totalCards=awardsCards.length;
      const nextSlide = () => {
    if (currentIndex < totalCards - cardsToShow) {
      setCurrentIndex((prev) => prev + 1);
    }
  }
  
  const prevSlide = () => {
    if (currentIndex > 0) {
      setCurrentIndex((prev) => prev - 1);
    }
  };

  return (
    <section className='awards'>
      {children}

      <div className="s-main-row">
            <div className='s-wrapper' style={{display:"flex",alignItems:"stretch",
            gap:`${gap}px`,transform:`translateX(calc(-${currentIndex * (100 / cardsToShow)}% - ${currentIndex * (gap / cardsToShow)}px))`,
          width:"100%"}}>
            {
             awardsCards.map((item,index)=>{
            
       
       
                return(
                <div key={index} className='s-card-container'
                style={{width:`calc((100% - ${(cardsToShow -1 ) * gap}px) / ${cardsToShow})`,flexShrink:"0"}}>
                 
                 <MainCard   icon={item.icon} cardTitle={item.cardTitle} cardDescription={item.cardDescription}
                 ></MainCard>
          
             
          
      
           </div>
        );
              })
            }
      
         
      
           </div>
             
           </div>

           <div className="flex-between">
            <div>
                <h3>8 More Awards</h3>
            </div>

            <div className="s-nav">
            
                   <button 
          className="s-nav-btn flex-center" 
          onClick={prevSlide} 
          disabled={currentIndex === 0}
          style={{ opacity: currentIndex === 0 ? 0.3 : 1, cursor: currentIndex === 0 ? 'not-allowed' : 'pointer' }}
        >
              <HiArrowNarrowLeft/>
        </button>
        <button 
          className="s-nav-btn flex-center" 
          onClick={nextSlide} 
          disabled={currentIndex >= totalCards - cardsToShow}
          style={{ 
            opacity: currentIndex >= totalCards - cardsToShow ? 0.3 : 1, 
            cursor: currentIndex >= totalCards - cardsToShow ? 'not-allowed' : 'pointer' 
          }}>
         <HiArrowNarrowRight />
      
        </button>
            </div>
           </div>

    </section>
  )
}

export default Awards
