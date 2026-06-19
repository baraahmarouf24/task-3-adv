import "./MainCard.css"
export interface MainCardProps{
  icon:string;
  cardTitle:string;
  cardDescription:string;

  }


const MainCard = ({icon,cardTitle,cardDescription}:MainCardProps) => {
  return (
     <div  className='card'>
                <div className="card-icon flex-center">
                <img src={icon} alt="" />
                </div>
                <h3>{cardTitle}</h3>
                <p>{cardDescription}</p>
                
              </div> 
  )
}

export default MainCard
