import React from 'react'
import "./Hero.css"
export interface HeroProps {
   button:string;
   title:string;
  paragraph:string;    
}

const Hero = ({button,title,paragraph}:HeroProps) => {
  return (
<section className="hero">
  <img src="/public/assets/img/Hero.png" alt=""  />
 <div className="hero-split">
  <button>{button}</button>
  <h2 className="hero-title">{title}</h2>
 </div>

 <div className='hero-split'>
    <p>{paragraph}</p>
  </div>

 
 
 
 


</section>
  )
}

export default Hero
