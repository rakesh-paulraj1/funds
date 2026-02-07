import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.tsx'

import { createBrowserRouter,RouterProvider } from 'react-router-dom'
import Authprovider from './auth/Authprovider.tsx'
import Protectedpage from './pages/Protectedpage.tsx'


const router=createBrowserRouter([
  { 
    path:'/',
    element:<App/>
  },
  {
    path:'/protected',
    element:<Protectedpage allowedroles={['admin', 'user']}>
      <div>
        <h1>Protected Content</h1>
        <p>This page is only accessible to logged-in users</p>
      </div>
    </Protectedpage>
  },
  {
    path:'/admin',
    element:<Protectedpage allowedroles={['admin']}>
      <div>
        <h1>Admin Dashboard</h1>
        <p>Only admins can see this page</p>
      </div>
    </Protectedpage>
  }
])

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <Authprovider>
   <RouterProvider router={router}/>
   </Authprovider>
  </StrictMode>,
)
