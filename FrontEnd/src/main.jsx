import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import Home from './pages/Home'
import Nota from './pages/Nota'
import Login from './pages/Login'
import{
  createBrowserRouter,
  RouterProvider
} from 'react-router-dom'
const router = createBrowserRouter([
  {
    path: "/login",
    element: <Login></Login>
  },
  {
    path: "/",          // Agora a página inicial também carrega a Home
    element: <Login />,
  },
  {
    path: "/notas",
    element: <Home />,
  },
  {
    // O ":id" é um espaço reservado que aceita qualquer valor
    path: "/nota/:id", 
    element: <Nota />,
  }
])
createRoot(document.getElementById('root')).render(
  <StrictMode>
    <RouterProvider router={router}/>
  </StrictMode>,
)