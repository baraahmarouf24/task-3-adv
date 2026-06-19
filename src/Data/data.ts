import type { ContactItem,  FooterSection, LegalLink, SocialLink } from "../Components/SharedComponents/Footer/Footer";
import type { faqItem } from "../Components/HomeComponents/FAQ/Faq";
import type { StatItem } from "../Components/HomeComponents/HomeHero/HomeHero";
import type { NavigateCard } from "../Components/HomeComponents/NavigateThroughPages/NavigateThroughPages";
import type { Testimonial } from "../Components/HomeComponents/Testimonials/Testimonials";
import type { NavItem } from "../Components/SharedComponents/Header/NavBar/NavBar";
import type { MainCardProps } from "../Components/SharedComponents/MainCard/MainCard";
import type { VisionCardProps } from "../Components/AboutComponents/Vision/VisionCard/VisionCard";
import type { TeamCardProps } from "../Components/AboutComponents/Team/TeamCard/TeamCard";
import type { HistoryCardProps } from "../Components/AboutComponents/History/HistoryCard/HistoryCard";
import type { RoomsCardProps } from "../Components/Academics Components/RoomsGallery/RoomsCard/RoomsCard";
import type { FilterBtn } from "../Components/Academics Components/RoomsGallery/RoomsGallery";
import type { SubjectCardProps } from "../Components/Academics Components/Subjects/SubjectCard/SubjectCard";

const benefitsIcon1="/assets/img/BenefitsIcon1.png" ;
const benefitsIcon2="/assets/img/BenefitsIcon2.png" ;
const benefitsIcon3="/assets/img/BenefitsIcon3.png" ;
const benefitsIcon4="/assets/img/BenefitsIcon4.png" ;
const benefitsIcon5="/assets/img/BenefitsIcon5.png" ;
const benefitsIcon6="/assets/img/BenefitsIcon6.png" ;
export const navItems:NavItem[]=[
        {path:"/",content:"Home"},
        {path:"/about",content:"About Us"},
        {path:"/academics",content:"Academics"},
        {path:"/admissions",content:"Admissions"},
        {path:"/studentLife",content:"Student Life"},
        {path:"/contact",content:"Contact"},
        


    ];

export const statsData:StatItem[]=
[
        { value: "+7000", label: "Students Passed Out" },
        { value: "+37", label: "Awards & Recognitions" },
        { value: "+15", label: "Experience Educators" }
         ]



    
export const  BenefitsContent:MainCardProps[]= [
    {
        icon:"benefitsIcon1",
        cardTitle: "Holistic Learning Approach",
       cardDescription: "Our curriculum focuses on nurturing cognitive, social, emotional, and physical development, ensuring a well-rounded education."
    },
    {
        icon:benefitsIcon2,
        cardTitle: "Experienced Educators",
        cardDescription: "Our passionate and qualified teachers create a supportive and stimulating learning environment."
    },
    {
        icon: benefitsIcon3,
        cardTitle: "Nurturing Environment",
        cardDescription: "We prioritize safety and provide a warm and caring atmosphere for every child."
    },
    {
        icon: benefitsIcon4,
        cardTitle: "Play-Based Learning",
        cardDescription: "We believe in the power of play to foster creativity, problem-solving skills, and imagination."
    },
    {
        icon:benefitsIcon5,
        cardTitle: "Individualized Attention",
        cardDescription: "Our small class sizes enable personalized attention, catering to each child's unique needs."
    },
    {
        icon:benefitsIcon6,
        cardTitle: "Parent Involvement",
       cardDescription: "We foster a strong parent-school partnership to ensure seamless communication and collaboration."
    },
];
export const testimonialsContent:Testimonial[]=[
      {
    id: 1,
    name: "Jennifer B",
    avatar: "/public/assets/img/jennifer.png",
    rating: 5,
    feedback:
      "Little Learners Academy has been a second home for my child. The caring staff and engaging programs have made her excited to go to school every day!",
  },
  {
    id: 2,
    name: "David K",
    avatar:"/public/assets/img/david.png",
    rating: 5,
    feedback:
      "Choosing Little Learners Academy for my daughter was the best decision. She has thrived in their nurturing and stimulating environment.",
  },
  {
    id: 3,
    name: "Emily L",
    avatar: "/public/assets/img/Emily.png",
    rating: 5,
    feedback:
      "My son's social and academic growth has been remarkable since joining Little Learners Academy. I am grateful for the supportive and dedicated teachers.",
  },
   {
    id: 4,
    name: "Baraah M",
    avatar: "/public/assets/img/jennifer.png",
    rating: 5,
    feedback:
      "My son's social and academic growth has been remarkable since joining Little Learners Academy. I am grateful for the supportive and dedicated teachers.",
  },
   {
    id: 5,
    name: "Nour C",
    avatar: "/public/assets/img/Emily.png",
    rating: 4,
    feedback:
      "My son's social and academic growth has been remarkable since joining Little Learners Academy. I am grateful for the supportive and dedicated teachers.",
  },

];
export const FaqData:faqItem[]=[
    {id:1,
      question:"What are the school hours at Little Learners Academy?",
      answer:"Our school hours are from 8:00 AM to 3:00 PM, Monday to Friday. We also offer extended care options for parents who need early drop-off or late pick-up."
    },
    {
        id:2,
        question:"How do you handle food allergies and dietary restrictions?",
       answer:"Our school hours are from 8:00 AM to 3:00 PM, Monday to Friday. We also offer extended care options for parents who need early drop-off or late pick-up."

        
    },
    {
        id:3,
       question:"Is there a uniform policy for students?",
       answer:"Our school hours are from 8:00 AM to 3:00 PM, Monday to Friday. We also offer extended care options for parents who need early drop-off or late pick-up."

        
    },
    {
        id:4,
        question:"What is the teacher-to-student ratio at Little Learners Academy?",
       answer:"Our school hours are from 8:00 AM to 3:00 PM, Monday to Friday. We also offer extended care options for parents who need early drop-off or late pick-up."

        
    },
    {
        id:5,
        question:"What extracurricular activities are available for students?",
       answer:"Our school hours are from 8:00 AM to 3:00 PM, Monday to Friday. We also offer extended care options for parents who need early drop-off or late pick-up."

        
    },
    {
        id:6,
       question:"How do you handle discipline and behavior management?",
       answer:"Our school hours are from 8:00 AM to 3:00 PM, Monday to Friday. We also offer extended care options for parents who need early drop-off or late pick-up."

        
    },
    {
        id:7,
        question:"What extracurricular activities are available for students?",
       answer:"Our school hours are from 8:00 AM to 3:00 PM, Monday to Friday. We also offer extended care options for parents who need early drop-off or late pick-up."

        
    },
    {
        id:8,
       question:"How do I apply for admission to Little Learners Academy?",
       answer:"Our school hours are from 8:00 AM to 3:00 PM, Monday to Friday. We also offer extended care options for parents who need early drop-off or late pick-up."

        
    },


]
export const navigatePagesData:NavigateCard[]=
   [
    {
        id: 1,
        title: "About Us",
        description: "Discover our Mission, Values, and our unwavering commitment to providing the best learning experience for your child. Learn about our passionate educators and our engaging approach to early education.",
        link: "/about"
    },
    {
        id: 2,
        title: "Academics",
        description: "Delve into our comprehensive academic programs designed to stimulate young minds, foster creativity, and encourage a love for learning. Explore our well-rounded curriculum that nurtures both intellectual and social development.",
        link: "/academics"
    },
    {
        id: 3,
        title: "Student Life",
        description: "Peek into the vibrant and enriching world of Student Life at Little Learners Academy. Discover the array of extracurricular activities, arts and crafts, sports, and social events that make our school experience truly memorable.",
        link: "/student-life"
    },
    {
        id: 4,
        title: "Admissions",
        description: "Learn about our Enrollment Process and how to secure your child's place at Little Learners Academy. Find information about our admission requirements, application deadlines, and available spaces.",
        link: "/admissions"
    }
]; 

  export const contactData:ContactItem[]=
    [{content:"hello@littlelearners.com",icon:"/assets/img/Email.png",},
     {content:"+91 91813 23 2309", icon:"/assets/img/phone.png",},
     {content:"Somewhere in the World", icon:"/assets/img/Location.png",}

    ]
    export const footerSectionsData:FooterSection[]=[
        
            {sectionTitle:'Home',items:["Features","Our Testimonials","FAQ"]},
           { sectionTitle:'About Us',items:["Our Mission","Our Vission","Awards and Recognitions","History","Teachers"]},
            {sectionTitle:'Academics',items:["Special Features","Gallery"]},
             {sectionTitle:'Contact Us',items:["Information" ,"Map & Direction"]},

        
    ]
    export const legalLinksData:LegalLink[]=[{href:"",name:"Terms of Service"},
    {href:"",name:"Privacy Policy"},
    {href:"",name:"Cookie Policy"}]
    export const socialLinksData:SocialLink[]=[
        {href:"",icon:"/assets/img/facebook.png"},
        {href:"",icon:"/assets/img/twitter.png"},
        {href:"",icon:"/assets/img/linkedin.png"}]
   export const  visionData:VisionCardProps[]= [
    {
        icon:"/public/assets/img/Mission.png",
        cardTitle: "Mission",
       cardDescription: "At Little Learners Academy, our mission is to inspire a passion for learning and empower young minds to become confident, compassionate, and creative individuals. We strive to create a safe and inclusive space where children thrive academically, socially, and emotionally, setting the stage for a successful educational journey."
    },
    {
        icon:"/public/assets/img/Vision.png",
        cardTitle: "Vision",
        cardDescription:"Our vision is to be a beacon of educational excellence, where children are encouraged to explore, discover, and express their unique talents. We aim to foster a generation of lifelong learners equipped with critical thinking, empathy, and a deep appreciation for diversity."
    }]
    export const teamData:TeamCardProps[]=[
        {image:"/assets/img/Team1.png",
    name:"Ms. Sarah Anderson",
    qualification:"Bachelor's Degree in Early Childhood Education",
    description:"Ms. Sarah is a passionate educator with over 10 years of experience in guiding young minds. Her warm and nurturing approach creates a welcoming classroom environment where children feel comfortable to explore and learn."},

     {image:"/assets/img/Team2.png",
    name:"Mr. David Roberts",
    qualification:"Master's Degree in Elementary Education",
    description:"With a strong background in elementary education, Mr. David brings a creative and interactive teaching style to his classroom. His enthusiasm for learning inspires students to ask questions and think critically."},

     {image:"/assets/img/Team3.png",
    name:"Ms. Emily HernandezMs",
    qualification:"Diploma in Child Psychology",                                            
    description:"Ms. Emily's expertise in child psychology enables her to understand each child's unique needs and provide individualized support. Her caring nature fosters a strong sense of belonging and confidence in her students."},

     {image:"/assets/img/Team4.png",
    name:"Mr. Michael Turner",
    qualification:"Bachelor's Degree in Physical Education",
    description:"Mr. Michael's passion for physical fitness and sports shines through in his energetic classes. He encourages students to stay active, promoting teamwork and a healthy lifestyle."},
   
    {image:"/assets/img/Team5.png",
    name:"Ms. Jessica Lee",
    qualification:"Master's Degree in Special Education",
    description:"Ms. Jessica's specialization in special education allows her to create an inclusive and supportive learning environment for all students. She is dedicated to helping every child reach their full potential."},
    
    {image:"/assets/img/Team6.png",
    name:"Mr. William Parker",
    qualification:"Bachelor's Degree in Fine Arts",
    description:"Mr. William's background in fine arts brings creativity and imagination to his classroom. Through art projects and activities, he nurtures the artistic expression and self-confidence of his students."},
   
    ]
     export const historyData:HistoryCardProps[]=[
        {year:"2023",
         title:"Resilience and Future Horizons",
         description:"Adapting to new challenges, we remained committed to our mission of providing an exceptional early education. Looking ahead with optimism, we envision a future filled with boundless possibilities as we continue shaping the leaders and thinkers of tomorrow.",
        },
        {year:"2017",
         title:"Innovation and Technology",
         description:"Innovation became the driving force behind our kindergarten's progress from 2016 to 2020. Embracing the latest educational technologies, we crafted engaging and interactive learning experiences for our students.",
        },
        {year:"2012",
         title:"Expansion and Recognition",
         description:"These years marked as a period of expansion and recognition for our school. As we extended our facilities and enhanced our curriculum, we received accolades for our commitment to quality education and innovative teaching methodologies.",
        },
         {year:"2005",
         title:"Inception and Growth",
         description:"Established in 2005, our kindergarten school began its journey with a vision to provide a nurturing space for young minds to explore, learn, and grow. Over the next five years, we witnessed significant growth.",
        }
     ]
     export const  featuresData:MainCardProps[]= [
    {
        icon:"/assets/img/f-icon1.png",
        cardTitle: "Thematic Learning",
       cardDescription: "Our curriculum is centered around engaging themes that capture children's imaginations. Each theme integrates multiple subjects, making learning enjoyable and relevant."
    },
     {
        icon:"/assets/img/awards-icon2.png",
        cardTitle: "STEAM Education",
       cardDescription: "We offer innovative STEAM (Science, Technology, Engineering, Arts, and Mathematics) programs that promote hands-on exploration, critical thinking, and problem-solving skills."
    },
     {
        icon:"/assets/img/f-icon3.png",
        cardTitle: "Language Immersion",
       cardDescription: "Through language immersion programs, children have the opportunity to learn a second language, enhancing cognitive development and global awareness."
    },
     {
        icon:"/assets/img/f-icon4.png",
        cardTitle: "Art and Creativity",
       cardDescription: "Art is celebrated at Little Learners Academy. Our art-focused activities encourage self-expression, creativity, and the appreciation of various art forms."
    },
    {
        icon:"/public/assets/img/Union.png",
        cardTitle: "Outdoor Education",
       cardDescription: "Our expansive outdoor learning spaces provide a stimulating environment for children to explore nature, fostering a connection with the environment."
    },
     {
        icon:"/assets/img/star5.png",
        cardTitle: "Play-Based Learning",
       cardDescription: "Play is an integral part of early childhood education. Our play-based approach enhances social skills, emotional development, and imaginative thinking."
    },


]
    export const awardsData:MainCardProps[]=
    [
        {
            icon:"/assets/img/awards-icon1.png",
            cardTitle:"Outstanding Early Childhood Education Award",
            cardDescription:"Presented by the National Association for the Education of Young Children (NAEYC) in recognition of Little Learners Academy's commitment to delivering exceptional early childhood education and fostering a nurturing learning environment.",
        },
             {
            icon:"/assets/img/awards-icon2.png",
            cardTitle:"Innovative STEAM Education Award",
            cardDescription:"Awarded by the Education Excellence Association for our pioneering efforts in introducing innovative STEAM (Science, Technology, Engineering, Arts, and Mathematics) programs that ignite creativity and critical thinking in young learners.",
        },
             {
            icon:"/assets/img/awards-icon3.png",
            cardTitle:"Environmental Stewardship Award",
            cardDescription:"Received from the Green Earth Society for our dedication to environmental education, sustainable practices, and fostering a love for nature in our students.",
        },
        {
            icon:"/assets/img/BenefitsIcon1.png",
            cardTitle:"Outstanding Early Childhood Education Award",
            cardDescription:"Presented by the National Association for the Education of Young Children (NAEYC) in recognition of Little Learners Academy's commitment to delivering exceptional early childhood education and fostering a nurturing learning environment.",
        },
        {
            icon:"/assets/img/BenefitsIcon1.png",
            cardTitle:"Outstanding Early Childhood Education Award",
            cardDescription:"Presented by the National Association for the Education of Young Children (NAEYC) in recognition of Little Learners Academy's commitment to delivering exceptional early childhood education and fostering a nurturing learning environment.",
        },
    ]
     export const subjectsData:SubjectCardProps[]=[
        {cardImage:"/assets/img/subject-1.png",
         cardTitle:"Language Arts",
         cardDescription:"Reading, writing, storytelling, and communication skills."
        },
          {cardImage:"/assets/img/subject-2.png",
         cardTitle:"Mathematics",
         cardDescription:"Number sense, basic operations, problem-solving, and logic."
        },
          {cardImage:"/assets/img/subject-3.png",
         cardTitle:"Science",
         cardDescription:"Exploring the natural world through hands-on experiments and investigations."
        },
          {cardImage:"/assets/img/subject-4.png",
         cardTitle:"Social Studies",
         cardDescription:"Cultivating an understanding of diverse cultures and communities."
        },
         {cardImage:"/assets/img/subject-5.png",
         cardTitle:"Arts and Crafts",
         cardDescription:"Encouraging creativity through various art forms and crafts."
        },
        {cardImage:"/assets/img/subject-6.png",
         cardTitle:"Physical Education",
         cardDescription:"Promoting physical fitness, coordination, and teamwork."
        },

     ]


       export  const roomsData:RoomsCardProps[]=[
       { images:[
            "/assets/img/classrooms-1.png",
            "/assets/img/classrooms-2.png",
            "/assets/img/classrooms-3.png",
            "/assets/img/classrooms-4.png",
             "/assets/img/classrooms-2.png",
            "/assets/img/classrooms-1.png",
        ],
        category:"Classrooms",
        description:"Our well-equipped classrooms are designed to provide a nurturing and stimulating learning environment. Each classroom is thoughtfully arranged to inspire creativity, curiosity, and engagement."

       },
       { images:[
            "/assets/img/library-1.png",
            "/assets/img/library-2.png",
            "/assets/img/library-3.png",
            "/assets/img/library-4.png",
            "/assets/img/library-2.png",
            "/assets/img/library-1.png",
            "/assets/img/library-4.png",
            "/assets/img/library-3.png",
        ],
        category:"Library",
        description:"Our expansive library is a treasure trove of books, fostering a love for reading and supporting students' literacy development."

       },
       { images:[
            "/assets/img/science-lab1.png",
            "/assets/img/science-lab2.png",
            "/assets/img/science-lab3.png",
            "/assets/img/science-lab4.png",
            "/assets/img/science-lab2.png",
            "/assets/img/science-lab1.png",
            "/assets/img/science-lab4.png",
        ],
        category:"Science Lab",
        description:"Our hands-on science lab allows students to conduct experiments and explore scientific concepts in a fun and interactive way."

       },
          { images:[
            "/assets/img/computer-lab1.png",
            "/assets/img/computer-lab2.png",
            "/assets/img/computer-lab3.png",
            "/assets/img/computer-lab4.png",
            "/assets/img/computer-lab3.png",
            "/assets/img/computer-lab1.png",
            "/assets/img/computer-lab2.png",
            "/assets/img/computer-lab4.png",

        
        ],
        category:"Computer Lab",
        description:"Equipped with age-appropriate technology, the computer lab enhances students' digital literacy and computational skills"

       },
        { images:[
           "/assets/img/nature-1.png",
           "/assets/img/nature-2.png",
           "/assets/img/nature-3.png",
           "/assets/img/nature-4.png",
           "/assets/img/nature-2.png",
           "/assets/img/nature-3.png",
           "/assets/img/nature-1.png",
           "/assets/img/nature-4.png",

        
        ],
        category:"Garden and Nature Area",
        description:"Our garden and nature area offer an opportunity for children to connect with nature and learn about plants and the environment."
       },

       ]
       export const filterBtnsData:FilterBtn[]=[
        {id:1,
        label:"All"},
        { id:2,
        label:"Classrooms"},
        {id:3,
        label:"Library"},
        {id:4,
        label:"Science Lab"},
         {id:5,
        label:"Computer Lab"},
         {id:6,
        label:"Garden and Nature Area"},
    
    
    ]