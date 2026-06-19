import React, { useEffect, useState, type ReactNode } from 'react'
import "./Testimonials.css"
import { HiArrowNarrowLeft, HiArrowNarrowRight } from 'react-icons/hi';


export interface Testimonial{
  id:number;
  avatar:string;
  name:string;
  rating:number;
  feedback:string;

}
export interface TestimonialsProps {

    testimonialsItems:Testimonial[]
   children:ReactNode;
}
const Testimonials = ({testimonialsItems,children}:TestimonialsProps) => {
  const [currentIndex,setCurrentIndex]=useState<number>(0);
  const[cardsToShow,setCardsToShow]=useState<number>(3);
  const [gap,setGap]=useState<number>(50);
  useEffect(()=>{
    const handleResize=()=>{
      if(window.innerWidth<=992){
        setCardsToShow(1);
        setGap(50)
        
      }
       else if(window.innerWidth<=1440){
        setCardsToShow(3);
        setGap(40);
        
      }
      else {
        setCardsToShow(3);
        setGap(50);
      }
    };
    handleResize();
    window.addEventListener("resize",handleResize);
    return()=>
      window.removeEventListener("resize",handleResize);
  },[]);
  const totalCards=testimonialsItems.length;

 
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
   <section className="testimonials">
    {children}
    <div className="s-main-row">
       <button 
    className="s-nav-btn flex-center" 
    onClick={prevSlide} 
    disabled={currentIndex === 0}
    style={{ opacity: currentIndex === 0 ? 0.3 : 1, cursor: currentIndex === 0 ? 'not-allowed' : 'pointer' }}
  >
        <HiArrowNarrowLeft/>
  </button>
    
     <div className='s-viewPort'>
      <div className='s-wrapper' style={{display:"flex",
      gap:`${gap}px`,transform:`translateX(calc(-${currentIndex * (100 / cardsToShow)}% - ${currentIndex * (gap / cardsToShow)}px))`,
    width:"100%"}}>
      {
        testimonialsItems.map((item)=>{
        const showRating = () => {
    const stars = [];

    for (let i = 0; i<item.rating; i++) {
      stars.push(
        <img key={i} src="/assets/img/StarIcon.png" alt=""className="star-icon" />
      );
    }
    return stars;
  };
          return(
          <div key={item.id} className='s-card-container'
          style={{width:`calc((100% - ${(cardsToShow -1 ) * gap}px) / ${cardsToShow})`,flexShrink:"0"}}>
             <div className='s-card flex-center'>
            <div className='s-card-header'>
        <div className="s-card-avatar">
          <img src={item.avatar} alt="" />
          </div>
      
        <h4 className="s-card-name">{item.name}</h4>
        </div>
    
       
      <div className="s-card-rating center-flex">
        {showRating()}
      </div>

      <p className="s-card-feedback">{item.feedback}</p>
    </div></div>
  );
        })
      }

      </div>

     </div>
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
    
   </section>
  )
}

export default Testimonials
