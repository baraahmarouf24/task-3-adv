import React, { useEffect, useState } from 'react'
import { HiArrowNarrowLeft, HiArrowNarrowRight } from 'react-icons/hi'
import "./RoomsCard.css"
export interface  RoomsCardProps
{    
    images:string[];
    category:string;
    description:string;

}

const RoomsCard = ({images,category,description}:RoomsCardProps) => {
   const [currentIndex,setCurrentIndex]=useState<number>(0);
      const[cardsToShow,setCardsToShow]=useState<number>(4);
       useEffect(()=>{
              const handleResize=()=>{
                if(window.innerWidth<=992){
                  setCardsToShow(1);
            
                  
                }
                
                else {
                  setCardsToShow(4);
               
                }
              };
              handleResize();
              window.addEventListener("resize",handleResize);
              return()=>
                window.removeEventListener("resize",handleResize);
            },[]);
       const totalCards=images.length;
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
    <div className="rooms-card">
        
              <div className="s-main-row">
                    <div className='s-wrapper' style={{display:"flex",alignItems:"stretch",
                    gap:"40px",transform:`translateX(calc(-${currentIndex * (100 / cardsToShow)}% - ${currentIndex * (40 / cardsToShow)}px))`,
                  width:"100%"}}>
                    {
                     images.map((i,index)=>{
                    
               
               
                        return(
                        <div key={index} className='s-image-container'
                        style={{width:`calc((100% - ${(cardsToShow -1 ) * 40}px) / ${cardsToShow})`,flexShrink:"0"}}>
                        <img src={i} alt=""  />
                         
                     
                  
                     
                  
              
                   </div>
                );
                      })
                    }
              
                 
              
                   </div>
                     
                   </div>
        <div className="card-header flex-between">
          <h2>{category}</h2>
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
        <p>
        {description}
        </p>

      
    </div>
  )
}

export default RoomsCard
