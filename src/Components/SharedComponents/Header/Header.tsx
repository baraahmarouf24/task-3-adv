import type { ReactNode } from "react";
import { HiArrowNarrowRight } from "react-icons/hi";
import "./Header.css"

interface HeaderProps{
    children:ReactNode;
}
const Header = ({children}:HeaderProps) => {
  return (
    <header>
      <div className="top-banner">
        <img src="/public/assets/img/TopBanner.png" alt="" />
        <div className="content">
          <a> Admission is Open, Grab your seat now </a>
         
            <HiArrowNarrowRight />

        </div>
         
    </div>
        {children}
      
    </header>
  )
}

export default Header
