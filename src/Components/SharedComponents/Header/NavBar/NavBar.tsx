import { HiBars3BottomRight } from "react-icons/hi2";
import "./NavBar.css"
import { useState } from "react";
import { NavLink } from "react-router-dom";
export interface NavItem{
  path:string;
  content:string;
}
export interface NavBarProps{
    logo:string;
    items:Array<NavItem>;

}

const NavBar = ({logo,items}:NavBarProps) => {
   const[open,setIsOpen]=useState(false);
  return (
    <nav>
      <div className="logo flex-center">
        <img src={logo} alt="" />
        <p> Little Leaners</p>
       
      </div>
            
           <ul  className={`${open?"active":""}`}>
          {items.map((item,index)=>{
            return(
              <li key={index}>
                <NavLink className={({isActive})=>isActive ?"active":""} to={item.path}>{item.content}</NavLink>
              </li>)})
          
          }
        </ul>

       <button className="bars"  onClick={()=>{setIsOpen(!open)}}><HiBars3BottomRight size={28}/></button>        
    
    </nav>
  )
}

export default NavBar
