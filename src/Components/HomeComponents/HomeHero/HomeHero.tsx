import './HomeHero.css';
export interface StatItem{
  value:string;
  label:string;
  }


export interface HomeHeroProps {
  title: string;
   highlightedTitle:string;
  description: string;
  stats:StatItem[]
}

const HomeHero = ({ title, highlightedTitle, description,stats}:HomeHeroProps) => {
  return (
    <section >
      <div className="home-hero ">
        <div className="home-hero-image ">
          <img src="/public/assets/img/HomeHero.png" alt=""  />
        
        </div>
        
        <div className="home-hero-text">
          <span className='welcome-span'>Welcome to Little Learners Academy</span>
          <h1 className="title">{title}
            <span className='highlighted-title'>{highlightedTitle}</span>
          </h1>

          <p>{description}</p>
          <div className="home-hero-stats">
            {stats.map((stat,index)=>{
              return <div key={index} className='stats-item'>
                <h2>{stat.value}</h2>
                <p>{stat.label}</p>
              </div> 
            })
            }


          </div>
          
         
        </div>
      </div>
    </section>
  );
};




export default HomeHero
