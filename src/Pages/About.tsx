import React from 'react'
import Hero from '../Components/SharedComponents/Hero/Hero'
import { awardsData, historyData, teamData, visionData } from '../Data/data'
import Vision from '../Components/AboutComponents/Vision/Vision'
import SectionTitle from '../Components/SharedComponents/SectionTitle/SectionTitle'
import Team from '../Components/AboutComponents/Team/Team'
import History from '../Components/AboutComponents/History/History'
import Awards from '../Components/AboutComponents/Awards/Awards'

const About = () => {
  return (
    <div>
        <Hero button="Overview" title="Welcome to Little Learners Academy" 
         paragraph="A leading kinder garden school dedicated to providing a nurturing and stimulating environment for young learners. With a commitment to excellence in early education, we believe in shaping curious minds and building a strong foundation for a lifelong love of learning. Our holistic approach fosters intellectual, social, emotional, and physical development, ensuring that each child reaches their full potential.">

        </Hero>
        <Vision visionCards={visionData} >
           <SectionTitle subTitle='Mission & Visions' title='Our Mission & Visions'
          paragraph="We are here to provide a nurturing and inclusive environment where young minds can thrive, fostering a love for learning and personal growth.">

          </SectionTitle>

        </Vision>
         <Awards awardsCards={awardsData}>
          <SectionTitle subTitle='Our Achievements' title='Our Awards and Recognitions' 
          paragraph="Little Learners Academy takes pride in our commitment to delivering high-quality education and outstanding student experiences. We are honored to have received various awards and recognitions for our dedication to early childhood education. These accolades reflect our team's relentless efforts in creating an exceptional learning environment for our students.">

          </SectionTitle>


         </Awards>
        <History historyCards={historyData} >
          <SectionTitle subTitle='Our Progressive Journey'
          title="Our History"
          paragraph='Founded with a passion for early education in 2005, our kindergarten school boasts a rich history of empowering young learners to reach their potential through innovative teaching methods and a supportive learning environment'>

          </SectionTitle>

        </History>
        
        <Team TeamCards={teamData}>
           <SectionTitle subTitle='Our Teachers With Experties' title='Our Team Members'
            paragraph="At Little Learners Academy, our teaching team is the heart of our educational journey. We take great pride in employing highly qualified and passionate educators who possess a deep understanding of early childhood development. Our teachers create a warm and engaging atmosphere, encouraging curiosity, instilling confidence, and fostering a love for learning.">

          </SectionTitle>

        </Team>
      
    </div>
  )
}

export default About
