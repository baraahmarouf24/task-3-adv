import React, { useEffect, useState, type ReactNode } from 'react'
import type { RoomsCardProps } from './RoomsCard/RoomsCard'
import RoomsCard from './RoomsCard/RoomsCard'
import "./RoomsGallery.css"
export interface FilterBtn{
    id:number;
    label:string;
}
export interface RoomsGalleryProps{
    filterBtns:FilterBtn[];
    roomsCategories:RoomsCardProps[];
    children:ReactNode;


}

const RoomsGallery = ({filterBtns,roomsCategories,children}:RoomsGalleryProps) => {
    const[activeFilter,setActiveFilter]=useState<string>("All");
     const filtersCategories=activeFilter==="All"?roomsCategories:roomsCategories.filter((roomsCat)=>roomsCat.category.toLowerCase()==activeFilter.toLowerCase());
  

    
  return (
    <section className="rooms-gallery">
        {children}
        <div className='filter-btns flex-center'>
            
             {filterBtns.map(btn=>{
                 return(
              <button
              onClick={()=>setActiveFilter(btn.label)}
              key={btn.id} className={activeFilter==btn.label? "active": ""}>{btn.label}</button>
             
              
             )
                
             })}
            

        </div>
        <div className='rooms-categories'>
              {filtersCategories.map((cat,index)=>{
                 return(
               <RoomsCard key={index} 
               images={cat.images}
               category={cat.category}
               description={cat.description}
               />
             
              
             )
                
             })}
        </div>

     

    </section>
  )
}

export default RoomsGallery
