import React from 'react'
import { BenefitsContent, FaqData, navigatePagesData, statsData, testimonialsContent } from '../Data/data'
import Hero from '../Components/HomeComponents/HomeHero/HomeHero'
import Benefits from '../Components/HomeComponents/Benefits/Benefits'
import SectionTitle from '../Components/SharedComponents/SectionTitle/SectionTitle'
import Testimonials from '../Components/HomeComponents/Testimonials/Testimonials'
import Faq from '../Components/HomeComponents/FAQ/Faq'
import NavigateThroughPages from '../Components/HomeComponents/NavigateThroughPages/NavigateThroughPages'
import HomeHero from '../Components/HomeComponents/HomeHero/HomeHero'



const Home = () => {
  return (
    <div >
        <HomeHero title="Where Young Minds Blossom and  " highlightedTitle="Dreams Take Flight." description="Our kinder garden school provides a nurturing and stimulating environment, fostering a love for learning that lasts a lifetime. Join us as we embark on an exciting educational journey together!"
        stats={statsData}>
       </HomeHero>
        <Benefits BenefitsCards={BenefitsContent}>
            <SectionTitle subTitle="Children Deserve Bright Future"
          title="Our Benefits" paragraph="With a dedicated team of experienced educators, state-of-the-art facilities, and a comprehensive curriculum, we aim to lay a strong foundation for your child's future."
                />
         

        </Benefits>
        <Testimonials testimonialsItems={testimonialsContent} >
            <SectionTitle subTitle='Their Happy Words 🤗'
            title="Our Testimonials" paragraph='Our testimonials are heartfelt reflections of the nurturing environment we provide, where children flourish both academically and emotionally.'>

            </SectionTitle>
        </Testimonials>
        <Faq faqItems={FaqData}>
          <SectionTitle subTitle='Solutions For The Doubts' title='Frequently Asked Questions'
          paragraph="Find all the essential information you need in our FAQ section, designed to address the most frequently asked questions and help you make informed decisions for your child's education.">

          </SectionTitle>

        </Faq>
         <NavigateThroughPages cards={navigatePagesData}>
          <SectionTitle subTitle='Explore More' title="Navigate through our Pages"
          paragraph='Your gateway to discovering a wealth of valuable information about our kindergarten school, Feel free to explore and learn more about the enriching experiences that await your child at our kindergarten school'>
            </SectionTitle>
          </NavigateThroughPages>

      
      
    </div>
  )
}

export default Home
