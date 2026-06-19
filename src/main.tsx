import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import { createBrowserRouter, RouterProvider } from 'react-router-dom'
import Home from './Pages/Home.tsx'
import Root from './Pages/Root.tsx'
import About from './Pages/About.tsx'
import Academics from './Pages/Academics.tsx'
import Admissions from './Pages/Admissions.tsx'
import StudentLife from './Pages/StudentLife.tsx'
import Contact from './Pages/Contact.tsx'
const routes=createBrowserRouter([
  {
    path:"/",
    element:<Root/>,
    children:[
      {
        path:"",
        element:<Home/>
      },
      { path:"about",
        element:<About/>
      },
      { path:"academics",
        element:<Academics/>
      },
       { path:"admissions",
        element:<Admissions/>
      },
       { path:"studentLife",
        element:<StudentLife/>
      },
        { path:"contact",
        element:<Contact/>
      },


    ]

    
  }
])
createRoot(document.getElementById('root')!).render(
  <StrictMode>
   <RouterProvider router={routes}/>
  </StrictMode>,
)
