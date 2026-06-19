import React from 'react'
import RoomsGallery from '../Components/Academics Components/RoomsGallery/RoomsGallery'
import SectionTitle from '../Components/SharedComponents/SectionTitle/SectionTitle'
import Hero from '../Components/SharedComponents/Hero/Hero'
import { featuresData, filterBtnsData, roomsData, subjectsData } from '../Data/data'
import SpecialFeatures from '../Components/Academics Components/SpecialFeatures/SpecialFeatures'
import Subjects from '../Components/Academics Components/Subjects/Subjects'

const Academics = () => {
  return (
    <div>
        <Hero
        button='Academics'
        title='Nurturing Young Minds for Success'
        paragraph="Welcome to our Academics page, where we take pride in providing a comprehensive and stimulating educational experience for your child. Our kindergarten school's academic program is thoughtfully designed to foster a love for learning while building a strong foundation of essential skills and knowledge. From language arts and mathematics to science and social studies, our curriculum is carefully crafted to spark curiosity and encourage active exploration."
        ></Hero>
        <SpecialFeatures featuresCards={featuresData} >
           <SectionTitle subTitle='Our Features' title="Our Special Features"
        paragraph='Our kinder garden school provides a nurturing and stimulating environment, fostering a love for learning that lasts a lifetime. Join us as we embark on an exciting educational journey together!'  >
        </SectionTitle>
        </SpecialFeatures>
        <Subjects subjects={subjectsData}>
          <SectionTitle subTitle='Our Features' title='What Students Learn' 
          paragraph='At Little Learners Academy, we strive to cultivate a love for learning and equip children with essential skills for their future success. Our academic programs cover a wide range of subjects, allowing students to develop a strong foundation and discover their interests. Some key areas of learning include'>

          </SectionTitle>

        </Subjects>


       <RoomsGallery roomsCategories={roomsData} filterBtns={filterBtnsData}>
        <SectionTitle subTitle='Our Gallery' title="Our Rooms Gallery"
        paragraph='Step into our Gallery and immerse yourself in a visual journey of cherished moments and unforgettable experiences at our kindergarten school.' 
        >

        </SectionTitle>
        </RoomsGallery>
      
    </div>
  )
}

export default Academics
